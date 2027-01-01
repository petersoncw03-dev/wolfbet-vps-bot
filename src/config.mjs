import fs from 'node:fs';
import path from 'node:path';

function loadEnvFile(envPath) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.resolve(process.cwd(), '.env'));

function normalizeProxyUrl(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s) || /^socks/i.test(s)) return s;
  return `http://${s}`;
}

export const config = {
  token: process.env.WOLFBET_TOKEN || '',
  proxyUrl: normalizeProxyUrl(process.env.PROXY_URL || ''),
  currency: (process.env.CURRENCY || 'usdt').toLowerCase(),
  baseBet: Number(process.env.BASE_BET || '0.00000001'),
  sniperBaseBet: Number(process.env.SNIPER_BASE_BET || '0.0005'),
  scoutTarget: Number(process.env.SCOUT_TARGET || '1.0102'),
  mode: (process.env.MODE || 'collect').toLowerCase(), // 'collect' | 'sniper'
  autoStart: String(process.env.AUTO_START || 'false').toLowerCase() === 'true',
  requestDelayMs: Math.max(50, Number(process.env.REQUEST_DELAY_MS || '80')),
  minBalanceStop: Number(process.env.MIN_BALANCE_STOP || '0.01'),
  stopWinAmount: Number(process.env.STOP_WIN_AMOUNT || '0'),
  stopLossAmount: Number(process.env.STOP_LOSS_AMOUNT || '0'),
  dbPath: path.resolve(process.cwd(), process.env.DB_PATH || './data/wolfbet.db'),
  controlPort: Number(process.env.CONTROL_PORT || process.env.PORT || '3001'),
  controlSecret: process.env.CONTROL_SECRET || 'wolf-apex-2026'
};

if (!config.token) {
  console.error('[Config] ERRO: WOLFBET_TOKEN não definido no .env');
  process.exit(1);
}

