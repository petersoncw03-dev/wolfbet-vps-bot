import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

const MAX_COMPACT_CACHE = 300000;
const MAX_ACTIVE_DB_ROUNDS = 350000;
const TRIM_BATCH_SIZE = 8000;
const MAX_EXPORT_ROUNDS = 300000;
const MAX_RECENT_CACHE = 1000;
const MAX_EVENTS_CACHE = 500;
const MAX_DB_EVENTS = 5000;

export function openDatabase(dbPath) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;
    PRAGMA cache_size = -64000;
    PRAGMA temp_store = MEMORY;
    CREATE TABLE IF NOT EXISTS rounds (
      id TEXT PRIMARY KEY,
      hash TEXT,
      game TEXT NOT NULL,
      currency TEXT NOT NULL,
      amount REAL NOT NULL,
      target REAL NOT NULL,
      result_value REAL NOT NULL,
      state TEXT NOT NULL,
      profit REAL NOT NULL,
      created_at TEXT,
      ts INTEGER NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_rounds_ts ON rounds(ts);
    CREATE TABLE IF NOT EXISTS strategies (
      id TEXT PRIMARY KEY,
      json TEXT NOT NULL,
      updated_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS sniper_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ts INTEGER NOT NULL,
      type TEXT NOT NULL,
      strategy_id TEXT,
      strategy_name TEXT,
      target REAL,
      bet REAL,
      shot INTEGER,
      max_entries INTEGER,
      mult REAL
    );
    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
  `);

  const insertStmt = db.prepare(`
    INSERT OR IGNORE INTO rounds (id, hash, game, currency, amount, target, result_value, state, profit, created_at, ts)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  const summaryInitStmt = db.prepare(`
    SELECT
      MAX(rowid) AS max_rowid,
      COUNT(*) AS total,
      MIN(ts) AS min_ts,
      MAX(ts) AS max_ts,
      SUM(CASE WHEN result_value < 1.01 THEN 1 ELSE 0 END) AS lt_101,
      SUM(CASE WHEN result_value >= 2 THEN 1 ELSE 0 END) AS gte_2,
      SUM(CASE WHEN result_value >= 5 THEN 1 ELSE 0 END) AS gte_5,
      SUM(CASE WHEN result_value >= 10 THEN 1 ELSE 0 END) AS gte_10,
      SUM(CASE WHEN result_value >= 20 THEN 1 ELSE 0 END) AS gte_20,
      SUM(CASE WHEN result_value >= 50 THEN 1 ELSE 0 END) AS gte_50,
      SUM(CASE WHEN result_value >= 100 THEN 1 ELSE 0 END) AS gte_100,
      SUM(profit) AS net_profit
    FROM rounds
  `);

  const summaryDeltaStmt = db.prepare(`
    SELECT
      MAX(rowid) AS max_rowid,
      COUNT(*) AS total,
      MIN(ts) AS min_ts,
      MAX(ts) AS max_ts,
      SUM(CASE WHEN result_value < 1.01 THEN 1 ELSE 0 END) AS lt_101,
      SUM(CASE WHEN result_value >= 2 THEN 1 ELSE 0 END) AS gte_2,
      SUM(CASE WHEN result_value >= 5 THEN 1 ELSE 0 END) AS gte_5,
      SUM(CASE WHEN result_value >= 10 THEN 1 ELSE 0 END) AS gte_10,
      SUM(CASE WHEN result_value >= 20 THEN 1 ELSE 0 END) AS gte_20,
      SUM(CASE WHEN result_value >= 50 THEN 1 ELSE 0 END) AS gte_50,
      SUM(CASE WHEN result_value >= 100 THEN 1 ELSE 0 END) AS gte_100,
      SUM(profit) AS net_profit
    FROM rounds
    WHERE rowid > ?
  `);

  const activeCountStmt = db.prepare(`SELECT COUNT(*) AS c FROM rounds`);
  const trimOldRoundsStmt = db.prepare(`
    DELETE FROM rounds
    WHERE rowid IN (
      SELECT rowid FROM rounds ORDER BY ts ASC LIMIT ?
    )
  `);
  const trimOldEventsStmt = db.prepare(`
    DELETE FROM sniper_events
    WHERE id <= (
      SELECT COALESCE(MAX(id), 0) - ? FROM sniper_events
    )
  `);

  const recentQueryStmt = db.prepare(
    `SELECT id, result_value AS multiplier, target, amount, profit, state, ts, created_at FROM rounds ORDER BY ts DESC LIMIT ?`
  );
  const compactQueryStmt = db.prepare(
    `SELECT result_value AS m, profit AS p FROM rounds ORDER BY ts DESC LIMIT ?`
  );
  const exportQueryStmt = db.prepare(
    `SELECT id, result_value AS multiplier, target, amount, profit, state, ts AS timestamp, created_at FROM rounds ORDER BY ts DESC LIMIT ?`
  );
  const insertEventStmt = db.prepare(`
    INSERT INTO sniper_events (ts, type, strategy_id, strategy_name, target, bet, shot, max_entries, mult)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const getEventsStmt = db.prepare(`
    SELECT ts, type, strategy_id AS strategyId, strategy_name AS strategyName, target, bet, shot, max_entries AS maxEntries, mult
    FROM sniper_events
    ORDER BY id DESC
    LIMIT ?
  `);
  const getSettingStmt = db.prepare(`SELECT value FROM settings WHERE key = ?`);
  const setSettingStmt = db.prepare(`INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)`);

  // 1. Boot O(1): carrega cached_summary salvo em settings e soma apenas o delta (rowid > last_rowid)
  let savedSummary = null;
  try {
    const row = getSettingStmt.get('cached_summary');
    if (row && row.value) savedSummary = JSON.parse(row.value);
  } catch {}

  let cachedSummary;
  let lastSummaryRowid = 0;

  if (savedSummary && typeof savedSummary.total === 'number' && typeof savedSummary.last_rowid === 'number') {
    const delta = summaryDeltaStmt.get(savedSummary.last_rowid) || {};
    const dTotal = Number(delta.total || 0);
    lastSummaryRowid = delta.max_rowid ? Number(delta.max_rowid) : Number(savedSummary.last_rowid);
    cachedSummary = {
      total: Number(savedSummary.total) + dTotal,
      min_ts: savedSummary.min_ts ?? (delta.min_ts !== null && delta.min_ts !== undefined ? Number(delta.min_ts) : null),
      max_ts: delta.max_ts !== null && delta.max_ts !== undefined ? Number(delta.max_ts) : (savedSummary.max_ts ?? null),
      lt_101: Number(savedSummary.lt_101 || 0) + Number(delta.lt_101 || 0),
      gte_2: Number(savedSummary.gte_2 || 0) + Number(delta.gte_2 || 0),
      gte_5: Number(savedSummary.gte_5 || 0) + Number(delta.gte_5 || 0),
      gte_10: Number(savedSummary.gte_10 || 0) + Number(delta.gte_10 || 0),
      gte_20: Number(savedSummary.gte_20 || 0) + Number(delta.gte_20 || 0),
      gte_50: Number(savedSummary.gte_50 || 0) + Number(delta.gte_50 || 0),
      gte_100: Number(savedSummary.gte_100 || 0) + Number(delta.gte_100 || 0),
      net_profit: Number(savedSummary.net_profit || 0) + Number(delta.net_profit || 0)
    };
  } else {
    const initSum = summaryInitStmt.get() || {};
    lastSummaryRowid = Number(initSum.max_rowid || 0);
    cachedSummary = {
      total: Number(initSum.total || 0),
      min_ts: initSum.min_ts !== null && initSum.min_ts !== undefined ? Number(initSum.min_ts) : null,
      max_ts: initSum.max_ts !== null && initSum.max_ts !== undefined ? Number(initSum.max_ts) : null,
      lt_101: Number(initSum.lt_101 || 0),
      gte_2: Number(initSum.gte_2 || 0),
      gte_5: Number(initSum.gte_5 || 0),
      gte_10: Number(initSum.gte_10 || 0),
      gte_20: Number(initSum.gte_20 || 0),
      gte_50: Number(initSum.gte_50 || 0),
      gte_100: Number(initSum.gte_100 || 0),
      net_profit: Number(initSum.net_profit || 0)
    };
  }

  function flushSummary() {
    try {
      setSettingStmt.run('cached_summary', JSON.stringify({ ...cachedSummary, last_rowid: lastSummaryRowid }));
    } catch {}
  }
  flushSummary();

  let activeDbRows = Number((activeCountStmt.get() || {}).c || 0);
  let insertsSinceFlush = 0;
  let trimCycles = 0;

  // Retenção incremental não-bloqueante: drena tabelas gigantes em lotes curtos (~20ms) até estabilizar em 350k linhas
  const trimTimer = setInterval(() => {
    try {
      if (activeDbRows > MAX_ACTIVE_DB_ROUNDS + 5000) {
        const toDelete = Math.min(TRIM_BATCH_SIZE, activeDbRows - MAX_ACTIVE_DB_ROUNDS);
        const info = trimOldRoundsStmt.run(toDelete);
        const removed = Number(info?.changes || 0);
        activeDbRows = Math.max(0, activeDbRows - removed);
        trimCycles++;
        if (trimCycles % 10 === 0) {
          db.exec('PRAGMA wal_checkpoint(PASSIVE);');
        }
      }
    } catch (err) {
      console.error('[SQLite Trim] Aviso:', err?.message || err);
    }
  }, 4000);
  if (typeof trimTimer.unref === 'function') trimTimer.unref();

  // 2. Initialize in-memory recent rounds (DESC order, index 0 = newest)
  let recentCache = recentQueryStmt.all(MAX_RECENT_CACHE);

  // 3. Initialize in-memory compact arrays (ASC order, oldest -> newest, up to 300k)
  const initCompactDesc = compactQueryStmt.all(MAX_COMPACT_CACHE);
  const initLen = initCompactDesc.length;
  let compactMults = new Array(initLen);
  let compactProfits = new Array(initLen);
  for (let i = 0; i < initLen; i++) {
    const row = initCompactDesc[initLen - 1 - i];
    compactMults[i] = row.m;
    compactProfits[i] = row.p;
  }

  // 4. Initialize in-memory sniper events cache (DESC order)
  let eventsCache = getEventsStmt.all(MAX_EVENTS_CACHE);

  let compactVersion = 1;

  function applyRoundToRam(r) {
    const val = Number(r.result_value);
    const prof = Number(r.profit || 0);
    const ts = Number(r.ts);
    const createdAt = r.created_at || new Date(ts).toISOString();

    cachedSummary.total += 1;
    if (cachedSummary.min_ts === null || ts < cachedSummary.min_ts) cachedSummary.min_ts = ts;
    if (cachedSummary.max_ts === null || ts > cachedSummary.max_ts) cachedSummary.max_ts = ts;
    if (val < 1.01) cachedSummary.lt_101 += 1;
    if (val >= 2) cachedSummary.gte_2 += 1;
    if (val >= 5) cachedSummary.gte_5 += 1;
    if (val >= 10) cachedSummary.gte_10 += 1;
    if (val >= 20) cachedSummary.gte_20 += 1;
    if (val >= 50) cachedSummary.gte_50 += 1;
    if (val >= 100) cachedSummary.gte_100 += 1;
    cachedSummary.net_profit += prof;

    recentCache.unshift({
      id: String(r.id),
      multiplier: val,
      target: Number(r.target || 1.01),
      amount: Number(r.amount || 0),
      profit: prof,
      state: String(r.state || 'loss'),
      ts,
      created_at: createdAt
    });
    if (recentCache.length > MAX_RECENT_CACHE) recentCache.length = MAX_RECENT_CACHE;

    compactMults.push(val);
    compactProfits.push(prof);
    if (compactMults.length > MAX_COMPACT_CACHE + 20000) {
      compactMults = compactMults.slice(-MAX_COMPACT_CACHE);
      compactProfits = compactProfits.slice(-MAX_COMPACT_CACHE);
    }
    compactVersion++;
  }

  return {
    db,
    getCompactVersion() {
      return compactVersion;
    },
    insertRound(r) {
      const createdAt = r.created_at || new Date(r.ts).toISOString();
      const info = insertStmt.run(
        String(r.id),
        r.hash ? String(r.hash) : null,
        String(r.game || 'limbo'),
        String(r.currency || 'usdt'),
        Number(r.amount || 0),
        Number(r.target || 1.01),
        Number(r.result_value),
        String(r.state || 'loss'),
        Number(r.profit || 0),
        createdAt,
        Number(r.ts)
      );
      if (info && info.changes > 0) {
        if (info.lastInsertRowid !== undefined) {
          lastSummaryRowid = Number(info.lastInsertRowid);
        }
        activeDbRows += 1;
        applyRoundToRam({ ...r, created_at: createdAt });
        insertsSinceFlush += 1;
        if (insertsSinceFlush >= 200) {
          insertsSinceFlush = 0;
          flushSummary();
        }
      }
    },
    flushSummary,
    insertMany(list) {
      db.exec('BEGIN');
      try {
        for (const r of list) {
          this.insertRound(r);
        }
        db.exec('COMMIT');
      } catch (err) {
        db.exec('ROLLBACK');
        throw err;
      }
    },
    getCount() {
      return cachedSummary.total;
    },
    getSummary() {
      return { ...cachedSummary };
    },
    getRecentRounds(limit = 25) {
      if (limit <= recentCache.length) {
        return recentCache.slice(0, limit);
      }
      return recentQueryStmt.all(limit);
    },
    getCompactRounds(limit = 10000) {
      const len = compactMults.length;
      if (limit <= MAX_COMPACT_CACHE) {
        if (limit >= len) {
          return { mults: compactMults, profits: compactProfits };
        }
        return {
          mults: compactMults.slice(len - limit),
          profits: compactProfits.slice(len - limit)
        };
      }
      const rows = compactQueryStmt.all(limit);
      const rLen = rows.length;
      const mults = new Array(rLen);
      const profits = new Array(rLen);
      for (let i = 0; i < rLen; i++) {
        const r = rows[rLen - 1 - i];
        mults[i] = r.m;
        profits[i] = r.p;
      }
      return { mults, profits };
    },
    getAllRoundsForExport(limit = MAX_EXPORT_ROUNDS) {
      const safeLimit = Math.min(MAX_EXPORT_ROUNDS, Math.max(1, Number(limit) || MAX_EXPORT_ROUNDS));
      const rowsDesc = exportQueryStmt.all(safeLimit);
      return rowsDesc.reverse();
    },
    exportJson(outPath) {
      const rows = this.getAllRoundsForExport();
      fs.mkdirSync(path.dirname(outPath), { recursive: true });
      fs.writeFileSync(outPath, JSON.stringify(rows));
      return rows.length;
    },
    getStrategies() {
      const rows = db.prepare(`SELECT json FROM strategies ORDER BY rowid ASC`).all();
      const out = [];
      for (const row of rows) {
        try {
          out.push(JSON.parse(row.json));
        } catch {}
      }
      return out;
    },
    saveStrategies(list) {
      const now = Date.now();
      const insertStrat = db.prepare(`INSERT INTO strategies (id, json, updated_at) VALUES (?, ?, ?)`);
      db.exec('BEGIN');
      try {
        db.exec('DELETE FROM strategies');
        for (const s of list) {
          if (!s || !s.id) continue;
          insertStrat.run(String(s.id), JSON.stringify(s), now);
        }
        db.exec('COMMIT');
      } catch (err) {
        db.exec('ROLLBACK');
        throw err;
      }
    },
    insertSniperEvent(ev) {
      const item = {
        ts: Number(ev.ts || Date.now()),
        type: String(ev.type || 'EVENT'),
        strategyId: ev.strategyId ? String(ev.strategyId) : null,
        strategyName: ev.strategyName ? String(ev.strategyName) : null,
        target: ev.target !== undefined ? Number(ev.target) : null,
        bet: ev.bet !== undefined ? Number(ev.bet) : null,
        shot: ev.shot !== undefined ? Number(ev.shot) : null,
        maxEntries: ev.maxEntries !== undefined ? Number(ev.maxEntries) : null,
        mult: ev.mult !== undefined ? Number(ev.mult) : null
      };
      insertEventStmt.run(
        item.ts,
        item.type,
        item.strategyId,
        item.strategyName,
        item.target,
        item.bet,
        item.shot,
        item.maxEntries,
        item.mult
      );
      eventsCache.unshift(item);
      if (eventsCache.length > MAX_EVENTS_CACHE) eventsCache.length = MAX_EVENTS_CACHE;
      if (Math.random() < 0.02) {
        try { trimOldEventsStmt.run(MAX_DB_EVENTS); } catch {}
      }
    },
    getSniperEvents(limit = 50) {
      if (limit <= eventsCache.length) {
        return eventsCache.slice(0, limit);
      }
      return getEventsStmt.all(limit);
    },
    getSetting(key) {
      const row = getSettingStmt.get(String(key));
      if (!row) return null;
      try { return JSON.parse(row.value); } catch { return row.value; }
    },
    setSetting(key, value) {
      setSettingStmt.run(String(key), JSON.stringify(value));
    }
  };
}
