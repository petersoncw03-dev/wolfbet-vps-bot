import crypto from 'node:crypto';
import { config } from './config.mjs';

const BASE_URL = 'https://wolfbet.com/api/v1';

const defaultHeaders = {
  'Authorization': `Bearer ${config.token}`,
  'X-Requested-With': 'XMLHttpRequest',
  'Content-Type': 'application/json',
  'Accept': 'application/json'
};

export const rateState = {
  limit: 500,
  remaining: 500,
  lastStatus: 200
};

let proxyDispatcher = null;
let proxyChecked = false;

async function getProxyDispatcher() {
  if (proxyChecked) return proxyDispatcher;
  proxyChecked = true;
  if (!config.proxyUrl) {
    console.log('[API 🌐] PROXY_URL vazio — conectando direto pelo IP da VPS.');
    return null;
  }
  try {
    const { ProxyAgent } = await import('undici');
    proxyDispatcher = new ProxyAgent(config.proxyUrl);
    const masked = config.proxyUrl.replace(/\/\/([^:@/]+):([^@/]+)@/, '//$1:***@');
    console.log(`[API 🛡️] Proxy ativo: ${masked}`);
  } catch (err) {
    console.error('[API ❌] Falha ao iniciar ProxyAgent:', err?.message || err);
    throw err;
  }
  return proxyDispatcher;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function request(method, path, body = null, attempt = 1) {
  const url = `${BASE_URL}${path}`;
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(new Error('HTTP timeout (15s)')), 15000);
  try {
    const dispatcher = await getProxyDispatcher();
    const fetchOpts = {
      method,
      headers: defaultHeaders,
      body: body ? JSON.stringify(body) : undefined,
      signal: ac.signal
    };
    if (dispatcher) fetchOpts.dispatcher = dispatcher;
    const res = await fetch(url, fetchOpts);

    const lim = res.headers.get('x-ratelimit-limit');
    const rem = res.headers.get('x-ratelimit-remaining');
    if (lim !== null) rateState.limit = Number(lim);
    if (rem !== null) rateState.remaining = Number(rem);
    rateState.lastStatus = res.status;

    if (res.status === 429) {
      clearTimeout(timer);
      try { await res.body?.cancel(); } catch {}
      const retryAfter = Number(res.headers.get('retry-after') || '0');
      const waitMs = Math.max(retryAfter * 1000, Math.min(60000, 5000 * attempt));
      console.warn(`[API] 429 Rate Limit! Pausando ${Math.round(waitMs / 1000)}s (tentativa ${attempt})...`);
      await sleep(waitMs);
      return request(method, path, body, attempt + 1);
    }

    if (res.status >= 500 && attempt <= 5) {
      clearTimeout(timer);
      try { await res.body?.cancel(); } catch {}
      const waitMs = 2000 * attempt;
      console.warn(`[API] Erro ${res.status}. Tentando novamente em ${waitMs}ms...`);
      await sleep(waitMs);
      return request(method, path, body, attempt + 1);
    }

    const data = await res.json();
    clearTimeout(timer);
    if (!res.ok) {
      const errStr = JSON.stringify(data);
      if (res.status === 400 && errStr.toLowerCase().includes('max nonce') && path === '/bet/place' && attempt <= 2) {
        console.warn('[API 🌱] Max nonce atingido na Wolfbet! Rotacionando Server/Client Seed automaticamente...');
        await refreshServerSeed();
        return request(method, path, body, attempt + 1);
      }
      throw new Error(`HTTP ${res.status}: ${errStr}`);
    }

    // Proteção preventiva quando faltar muito pouco do rate limit por minuto
    if (rateState.remaining <= 3) {
      console.log(`[API] Rate limit quase no limite (remaining=${rateState.remaining}). Aguardando 5s...`);
      await sleep(5000);
    }

    return data;
  } catch (err) {
    clearTimeout(timer);
    const msg = String(err?.message || err);
    const isTransient = err?.name === 'TypeError' || err?.name === 'AbortError' || msg.includes('fetch') || msg.includes('timeout');
    if (method === 'GET' && attempt <= 5 && isTransient) {
      const waitMs = 2000 * attempt;
      console.warn(`[API] Falha de rede (${msg}). Retry em ${waitMs}ms...`);
      await sleep(waitMs);
      return request(method, path, body, attempt + 1);
    }
    throw err;
  }
}

export async function getBalances() {
  const data = await request('GET', '/user/balances');
  return data.balances || [];
}

export async function getCurrencyBalance(currency = config.currency) {
  const balances = await getBalances();
  const found = balances.find(b => String(b.currency).toLowerCase() === currency.toLowerCase());
  return found ? Number(found.amount) : 0;
}

export async function refreshServerSeed() {
  const newClientSeed = `apex_${crypto.randomBytes(8).toString('hex')}`;
  let rotated = false;
  // 1. Tenta rotacionar Server Seed (GET /game/seed/refresh ou POST /game/seed/refresh)
  for (const [m, p] of [['GET', '/game/seed/refresh'], ['POST', '/game/seed/refresh'], ['GET', '/game/server-seed']]) {
    try {
      await request(m, p);
      rotated = true;
      console.log(`[API 🌱] Server Seed rotacionada com sucesso via ${m} ${p}!`);
      break;
    } catch (e) {
      // continua tentando próximo endpoint conhecido da Wolfbet
    }
  }
  // 2. Tenta rotacionar Client Seed (POST /user/seed/refresh) que também zera o nonce na Wolfbet
  try {
    await request('POST', '/user/seed/refresh', { client_seed: newClientSeed });
    rotated = true;
    console.log(`[API 🌱] Client Seed atualizada (${newClientSeed}) e nonce zerado!`);
  } catch (e) {}

  if (!rotated) {
    console.warn('[API 🌱] Não foi possível rotacionar a seed via API automaticamente. Troque em https://wolfbet.com/provably-fair?tab=session');
  }
  return { rotated, clientSeed: newClientSeed };
}

export async function placeLimboBet(amount, multiplier, currency = config.currency) {
  const reqMult = Math.max(1.0102, Number(multiplier));
  const winChance = Math.min(98, Math.max(0.01, Number((99 / reqMult).toFixed(2))));
  const exactMult = Number((99 / winChance).toFixed(4));
  const payload = {
    game: 'limbo',
    currency: currency.toLowerCase(),
    amount: Number(amount).toFixed(8),
    rule: 'under',
    multiplier: String(exactMult),
    bet_value: String(winChance)
  };
  return request('POST', '/bet/place', payload);
}

export async function placeDiceBet(amount, multiplier = 1.0102, rule = 'under', currency = config.currency) {
  const reqMult = Math.max(1.0102, Number(multiplier));
  const winChance = Math.min(98, Math.max(0.01, Number((99 / reqMult).toFixed(2))));
  const exactMult = Number((99 / winChance).toFixed(4));
  const cleanRule = String(rule || 'under').toLowerCase() === 'over' ? 'over' : 'under';
  const betValue = cleanRule === 'under'
    ? winChance
    : Number((99.99 - winChance).toFixed(2));

  const payload = {
    game: 'dice',
    currency: currency.toLowerCase(),
    amount: Number(amount).toFixed(8),
    rule: cleanRule,
    multiplier: String(exactMult),
    bet_value: String(betValue)
  };
  return request('POST', '/bet/place', payload);
}

export async function getBetHistory(page = 1) {
  return request('GET', `/user/bets?page=${page}`);
}

