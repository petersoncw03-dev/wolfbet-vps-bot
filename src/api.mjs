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

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function request(method, path, body = null, attempt = 1) {
  const url = `${BASE_URL}${path}`;
  const ac = new AbortController();
  const timer = setTimeout(() => ac.abort(new Error('HTTP timeout (15s)')), 15000);
  try {
    const res = await fetch(url, {
      method,
      headers: defaultHeaders,
      body: body ? JSON.stringify(body) : undefined,
      signal: ac.signal
    });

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
      throw new Error(`HTTP ${res.status}: ${JSON.stringify(data)}`);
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

export async function placeLimboBet(amount, multiplier, currency = config.currency) {
  const reqMult = Math.max(1.0102, Number(multiplier));
  const winChance = Math.min(98, Math.max(0.0001, Number((99 / reqMult).toFixed(4))));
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

export async function getBetHistory(page = 1) {
  return request('GET', `/user/bets?page=${page}`);
}

