import http from 'node:http';
import { config } from './config.mjs';

export function startControlServer({ store, getStatus, onControl }) {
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
      res.end(JSON.stringify({ ok: true }));
      return;
    }

    const secret = req.headers['x-control-secret'] || url.searchParams.get('secret') || '';
    if (config.controlSecret && secret !== config.controlSecret) {
      res.writeHead(401, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'Unauthorized' }));
      return;
    }

    if (req.method === 'GET' && url.pathname === '/status') {
      const limit = Math.min(1000, Math.max(1, Number(url.searchParams.get('limit') || '50')));
      const status = getStatus();
      const summary = store.getSummary();
      const recent = store.getRecentRounds(limit);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ...status, summary, recent }));
      return;
    }

    if (req.method === 'GET' && url.pathname === '/rounds') {
      const limit = Math.min(10000, Math.max(1, Number(url.searchParams.get('limit') || '2000')));
      const rows = store.getRecentRounds(limit);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ rounds: rows }));
      return;
    }

    if (req.method === 'GET' && url.pathname === '/export') {
      const rows = store.getAllRoundsForExport();
      res.writeHead(200, {
        'Content-Type': 'application/json',
        'Content-Disposition': 'attachment; filename="wolfbet_rounds.json"'
      });
      res.end(JSON.stringify(rows));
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
    res.end(JSON.stringify({ error: 'Not found' }));
  });

  server.listen(config.controlPort, '0.0.0.0', () => {
    console.log(`[Control API] 🌐 Painel HTTP ativo na porta ${config.controlPort}`);
  });

  return server;
}

