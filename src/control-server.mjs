import http from 'node:http';
import { Worker } from 'node:worker_threads';
import { config } from './config.mjs';

export function startControlServer({ store, getStore, getActiveGame, getStatus, onControl }) {
  function resolveStore(gameParam) {
    if (typeof getStore === 'function') return getStore(gameParam);
    return store;
  }
  function resolveGameKey(gameParam) {
    if (gameParam === 'dice' || gameParam === 'limbo') return gameParam;
    if (typeof getActiveGame === 'function') return getActiveGame();
    return 'limbo';
  }
  // Pool de 2 Workers dedicados em núcleos separados (multi-vCPU) para JSON.stringify + Gzip pesados
  const POOL_SIZE = 2;
  const workers = [];
  const pending = new Map();
  let nextJobId = 1;
  let rrIdx = 0;

  function spawnWorker(idx) {
    const w = new Worker(new URL('./serialize-worker.mjs', import.meta.url), { execArgv: [] });
    w.on('message', (msg) => {
      const job = pending.get(msg.id);
      if (!job) return;
      pending.delete(msg.id);
      if (msg.ok) job.resolve(msg);
      else job.reject(new Error(msg.error || 'Worker serialization error'));
    });
    w.on('error', (err) => {
      console.error(`[Worker #${idx}] Erro:`, err.message);
    });
    workers[idx] = w;
  }

  for (let i = 0; i < POOL_SIZE; i++) spawnWorker(i);

  function serializeOffThread(data, useGzip) {
    return new Promise((resolve, reject) => {
      const id = nextJobId++;
      const w = workers[rrIdx % POOL_SIZE];
      rrIdx++;
      pending.set(id, { resolve, reject });
      w.postMessage({ id, data, useGzip });
    });
  }

  function serializeCompactOffThread(mults, profits, useGzip) {
    return new Promise((resolve, reject) => {
      const id = nextJobId++;
      const w = workers[rrIdx % POOL_SIZE];
      rrIdx++;
      pending.set(id, { resolve, reject });
      const mArr = Float64Array.from(mults);
      const pArr = Float64Array.from(profits);
      w.postMessage(
        { id, compactBuffers: { multsAb: mArr.buffer, profitsAb: pArr.buffer }, useGzip },
        [mArr.buffer, pArr.buffer]
      );
    });
  }

  // Cache curto (3s) de respostas compactas por (limit, useGzip) para não recomprimir chamadas simultâneas
  const compactRespCache = new Map();

  const server = http.createServer(async (req, res) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-control-secret');

    if (req.method === 'OPTIONS') {
      res.writeHead(204);
      res.end();
      return;
    }

    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

    if (url.pathname === '/health') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end('{"ok":true}');
      return;
    }

    const secret = req.headers['x-control-secret'] || url.searchParams.get('secret') || '';
    if (config.controlSecret && secret !== config.controlSecret) {
      res.writeHead(401, { 'Content-Type': 'application/json' });
      res.end('{"error":"Unauthorized"}');
      return;
    }

    try {
      const gameParam = url.searchParams.get('game');
      const activeStore = resolveStore(gameParam);
      const gameKey = resolveGameKey(gameParam);

      if (req.method === 'GET' && url.pathname === '/status') {
        const limit = Math.min(1000, Math.max(1, Number(url.searchParams.get('limit') || '50')));
        const status = getStatus();
        const summary = activeStore.getSummary();
        const recent = activeStore.getRecentRounds(limit);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ...status, summary, recent }));
        return;
      }

      if (req.method === 'GET' && url.pathname === '/rounds') {
        const isCompact = url.searchParams.get('compact') === '1';
        const maxCap = isCompact ? 300000 : 10000;
        const limit = Math.min(maxCap, Math.max(1, Number(url.searchParams.get('limit') || '2000')));

        if (isCompact) {
          const useGzip = String(req.headers['accept-encoding'] || '').includes('gzip');
          const cacheKey = `${gameKey}:${limit}:${useGzip ? 1 : 0}`;
          const now = Date.now();
          const cached = compactRespCache.get(cacheKey);
          if (cached && now - cached.ts < 5000) {
            const headers = { 'Content-Type': 'application/json' };
            if (cached.gzipped) headers['Content-Encoding'] = 'gzip';
            res.writeHead(200, headers);
            res.end(cached.buf);
            return;
          }

          const compactData = activeStore.getCompactRounds(limit);
          const { ab, gzipped } = await serializeCompactOffThread(compactData.mults, compactData.profits, useGzip);
          const safeBuf = Buffer.from(ab);
          compactRespCache.set(cacheKey, { ts: Date.now(), buf: safeBuf, gzipped });
          if (compactRespCache.size > 16) {
            const firstKey = compactRespCache.keys().next().value;
            compactRespCache.delete(firstKey);
          }

          const headers = { 'Content-Type': 'application/json' };
          if (gzipped) headers['Content-Encoding'] = 'gzip';
          res.writeHead(200, headers);
          res.end(safeBuf);
          return;
        }

        const rows = activeStore.getRecentRounds(limit);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ rounds: rows }));
        return;
      }

      if (req.method === 'GET' && url.pathname === '/export') {
        const rows = activeStore.getAllRoundsForExport();
        const useGzip = String(req.headers['accept-encoding'] || '').includes('gzip');
        const { ab, gzipped } = await serializeOffThread(rows, useGzip);
        const headers = {
          'Content-Type': 'application/json',
          'Content-Disposition': `attachment; filename="wolfbet_${gameKey}_rounds.json"`
        };
        if (gzipped) headers['Content-Encoding'] = 'gzip';
        res.writeHead(200, headers);
        res.end(Buffer.from(ab));
        return;
      }

      if (req.method === 'POST' && url.pathname === '/control') {
        let body = '';
        for await (const chunk of req) body += chunk;
        try {
          const payload = body ? JSON.parse(body) : {};
          const result = await onControl(payload);
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ ok: true, ...result }));
        } catch (err) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: err.message }));
        }
        return;
      }

      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end('{"error":"Not found"}');
    } catch (err) {
      console.error('[Control API] Erro interno:', err.message);
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: err.message }));
      }
    }
  });

  server.listen(config.controlPort, '0.0.0.0', () => {
    console.log(`[Control API] 🌐 Painel HTTP multi-thread (${POOL_SIZE} workers) ativo na porta ${config.controlPort}`);
  });

  return server;
}
