import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';

export function openDatabase(dbPath) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA synchronous = NORMAL;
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

  const countStmt = db.prepare(`SELECT COUNT(*) AS cnt FROM rounds`);

  const summaryStmt = db.prepare(`
    SELECT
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

  return {
    db,
    insertRound(r) {
      insertStmt.run(
        String(r.id),
        r.hash ? String(r.hash) : null,
        String(r.game || 'limbo'),
        String(r.currency || 'usdt'),
        Number(r.amount || 0),
        Number(r.target || 1.01),
        Number(r.result_value),
        String(r.state || 'loss'),
        Number(r.profit || 0),
        r.created_at || new Date(r.ts).toISOString(),
        Number(r.ts)
      );
    },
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
      return Number(countStmt.get().cnt || 0);
    },
    getSummary() {
      return summaryStmt.get();
    },
    getRecentRounds(limit = 25) {
      return db.prepare(`SELECT id, result_value AS multiplier, target, amount, profit, state, ts, created_at FROM rounds ORDER BY ts DESC LIMIT ?`).all(limit);
    },
    getCompactRounds(limit = 10000) {
      const rows = db.prepare(`SELECT result_value AS m, profit AS p FROM rounds ORDER BY ts DESC LIMIT ?`).all(limit);
      const len = rows.length;
      const mults = new Array(len);
      const profits = new Array(len);
      for (let i = 0; i < len; i++) {
        const r = rows[len - 1 - i];
        mults[i] = r.m;
        profits[i] = r.p;
      }
      return { mults, profits };
    },
    getAllRoundsForExport() {
      return db.prepare(`SELECT id, result_value AS multiplier, target, amount, profit, state, ts AS timestamp, created_at FROM rounds ORDER BY ts ASC`).all();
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
      db.prepare(`
        INSERT INTO sniper_events (ts, type, strategy_id, strategy_name, target, bet, shot, max_entries, mult)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
      `).run(
        Number(ev.ts || Date.now()),
        String(ev.type || 'EVENT'),
        ev.strategyId ? String(ev.strategyId) : null,
        ev.strategyName ? String(ev.strategyName) : null,
        ev.target !== undefined ? Number(ev.target) : null,
        ev.bet !== undefined ? Number(ev.bet) : null,
        ev.shot !== undefined ? Number(ev.shot) : null,
        ev.maxEntries !== undefined ? Number(ev.maxEntries) : null,
        ev.mult !== undefined ? Number(ev.mult) : null
      );
    },
    getSniperEvents(limit = 50) {
      return db.prepare(`
        SELECT ts, type, strategy_id AS strategyId, strategy_name AS strategyName, target, bet, shot, max_entries AS maxEntries, mult
        FROM sniper_events
        ORDER BY id DESC
        LIMIT ?
      `).all(limit);
    },
    getSetting(key) {
      const row = db.prepare(`SELECT value FROM settings WHERE key = ?`).get(String(key));
      if (!row) return null;
      try { return JSON.parse(row.value); } catch { return row.value; }
    },
    setSetting(key, value) {
      db.prepare(`INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)`).run(String(key), JSON.stringify(value));
    }
  };
}

