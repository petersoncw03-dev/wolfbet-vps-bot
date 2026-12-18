import { config } from './config.mjs';
import { openDatabase } from './db.mjs';
import { getCurrencyBalance, placeLimboBet, rateState } from './api.mjs';
import { createSniperEngine, WOLFBET_PACK } from './sniper-pack.mjs';
import { startControlServer } from './control-server.mjs';

const sleep = ms => new Promise(r => setTimeout(r, ms));

let stopping = false;
process.on('SIGINT', () => {
  console.log('\n[Bot] Recebido SIGINT. Finalizando...');
  stopping = true;
});
process.on('SIGTERM', () => {
  console.log('\n[Bot] Recebido SIGTERM. Finalizando...');
  stopping = true;
});

async function main() {
  const store = openDatabase(config.dbPath);
  const initialDbCount = store.getCount();
  const savedCfg = store.getSetting('runtime_config');
  if (savedCfg && typeof savedCfg === 'object') {
    if (savedCfg.mode === 'collect' || savedCfg.mode === 'sniper') config.mode = savedCfg.mode;
    if (savedCfg.currency) config.currency = String(savedCfg.currency).toLowerCase();
    if (Number(savedCfg.baseBet) > 0) config.baseBet = Number(savedCfg.baseBet);
    if (Number(savedCfg.sniperBaseBet) > 0) config.sniperBaseBet = Number(savedCfg.sniperBaseBet);
    if (Number(savedCfg.scoutTarget) >= 1.0102) config.scoutTarget = Number(savedCfg.scoutTarget);
    if (Number(savedCfg.requestDelayMs) >= 50) config.requestDelayMs = Number(savedCfg.requestDelayMs);
    if (Number(savedCfg.minBalanceStop) >= 0) config.minBalanceStop = Number(savedCfg.minBalanceStop);
    if (Number(savedCfg.stopWinAmount) >= 0) config.stopWinAmount = Number(savedCfg.stopWinAmount);
    if (Number(savedCfg.stopLossAmount) >= 0) config.stopLossAmount = Number(savedCfg.stopLossAmount);
    if (typeof savedCfg.running === 'boolean') config.autoStart = savedCfg.running;
  }

  let balance = await getCurrencyBalance(config.currency);
  let sessionStartBal = balance;
  let sessionRounds = 0;
  let sessionPnl = 0;
  let lastMult = null;
  let lastOrderMode = config.mode.toUpperCase();
  let running = config.autoStart;
  let lastError = null;
  let lastErrorAt = null;
  let lastRoundAt = null;
  const startedAt = Date.now();

  function persistConfig() {
    store.setSetting('runtime_config', {
      mode: config.mode,
      currency: config.currency,
      baseBet: config.baseBet,
      sniperBaseBet: config.sniperBaseBet,
      scoutTarget: config.scoutTarget,
      requestDelayMs: config.requestDelayMs,
      minBalanceStop: config.minBalanceStop,
      stopWinAmount: config.stopWinAmount,
      stopLossAmount: config.stopLossAmount,
      running
    });
  }

  let storedStrategies = store.getStrategies();
  if (!storedStrategies || storedStrategies.length === 0) {
    storedStrategies = WOLFBET_PACK;
    store.saveStrategies(storedStrategies);
  } else {
    // Auto-merge any newly added default strategies from WOLFBET_PACK without overwriting existing user configs
    const existingIds = new Set(storedStrategies.map(s => s.id));
    let addedNew = false;
    for (const def of WOLFBET_PACK) {
      if (!existingIds.has(def.id)) {
        storedStrategies.push({ ...def });
        addedNew = true;
      } else if (def.id === 'wb_100x_600r_250t' || def.id === 'wb_8x_3x_22r_8t_all' || def.id === 'wb_30x_210r_90t' || def.id === 'wb_2x_11r_8t') {
        // Auto-sync calibrated strategy parameters while preserving active toggle
        storedStrategies = storedStrategies.map(s => s.id === def.id ? { ...def, active: s.active !== false } : s);
        addedNew = true;
      }
    }
    if (addedNew) store.saveStrategies(storedStrategies);
  }

  const savedSniperMem = store.getSetting('sniper_memory');
  let memSaveTimer = null;
  let pendingSniperMem = null;
  const flushSniperMem = () => {
    if (memSaveTimer) {
      clearTimeout(memSaveTimer);
      memSaveTimer = null;
    }
    if (pendingSniperMem) {
      store.setSetting('sniper_memory', pendingSniperMem);
      pendingSniperMem = null;
    }
  };
  const scheduleSniperMemSave = (mem) => {
    pendingSniperMem = mem;
    if (!memSaveTimer) {
      memSaveTimer = setTimeout(flushSniperMem, 800);
    }
  };
  const flushAllState = () => {
    flushSniperMem();
    store.flushSummary();
  };
  process.on('SIGINT', flushAllState);
  process.on('SIGTERM', flushAllState);

  const makeSniper = () => {
    const eng = createSniperEngine(
      config.baseBet,
      storedStrategies,
      config.sniperBaseBet,
      (evt) => store.insertSniperEvent(evt),
      (mem) => scheduleSniperMemSave(mem)
    );
    if (savedSniperMem) eng.importMemory(savedSniperMem);
    return eng;
  };

  let sniper = config.mode === 'sniper' ? makeSniper() : null;

  console.log('==============================================================');
  console.log(`🐺 WOLFBET VPS BOT v1.1.0`);
  console.log(`Modo: ${config.mode.toUpperCase()} | Moeda: ${config.currency.toUpperCase()} | Saldo: ${balance}`);
  console.log(`Bet Scout: ${config.baseBet} | Bet Sniper: ${config.sniperBaseBet} | Alvo Scout: ${config.scoutTarget}x | Delay: ${config.requestDelayMs}ms`);
  console.log(`Banco SQLite: ${config.dbPath} (${initialDbCount} rodadas já salvas)`);
  console.log('==============================================================');

  startControlServer({
    store,
    getStatus: () => ({
      running,
      mode: config.mode,
      currency: config.currency,
      balance,
      sessionStartBal,
      sessionRounds,
      sessionPnl,
      lastMult,
      lastOrderMode,
      inRecovery: sniper ? sniper.isInRecovery() : false,
      strategies: storedStrategies,
      sniperSnapshot: sniper ? sniper.getLiveSnapshot() : null,
      sniperEvents: store.getSniperEvents(50),
      rateLimit: { remaining: rateState.remaining, limit: rateState.limit, lastStatus: rateState.lastStatus },
      lastError,
      lastErrorAt,
      lastRoundAt,
      uptimeSec: Math.floor((Date.now() - startedAt) / 1000),
      config: {
        baseBet: config.baseBet,
        sniperBaseBet: config.sniperBaseBet,
        scoutTarget: config.scoutTarget,
        requestDelayMs: config.requestDelayMs,
        minBalanceStop: config.minBalanceStop,
        stopWinAmount: config.stopWinAmount,
        stopLossAmount: config.stopLossAmount
      }
    }),
    onControl: async (payload) => {
      const { action, updates } = payload;
      if (action === 'start') {
        balance = await getCurrencyBalance(config.currency);
        sessionStartBal = balance;
        running = true;
        lastError = null;
        persistConfig();
        console.log('[Control API] ▶️ Bot INICIADO via painel.');
      } else if (action === 'stop') {
        running = false;
        persistConfig();
        console.log('[Control API] ⏹️ Bot PAUSADO via painel.');
      } else if (action === 'reset-gales') {
        if (sniper) sniper.resetGales();
        console.log('[Control API] 🔄 Gales resetados via painel.');
      } else if (action === 'update-config' && updates && typeof updates === 'object') {
        if (updates.mode === 'collect' || updates.mode === 'sniper') {
          config.mode = updates.mode;
          sniper = config.mode === 'sniper' ? makeSniper() : null;
        }
        if (updates.currency) {
          config.currency = String(updates.currency).toLowerCase();
          balance = await getCurrencyBalance(config.currency);
          sessionStartBal = balance;
        }
        if (updates.baseBet !== undefined) {
          config.baseBet = Math.max(0.00000001, Number(updates.baseBet));
          if (sniper) sniper.setBaseBet(config.baseBet);
        }
        if (updates.sniperBaseBet !== undefined) {
          config.sniperBaseBet = Math.max(0.00000001, Number(updates.sniperBaseBet));
          if (sniper) sniper.setSniperBaseBet(config.sniperBaseBet);
        }
        if (updates.scoutTarget !== undefined) config.scoutTarget = Math.max(1.0102, Number(updates.scoutTarget));
        if (updates.requestDelayMs !== undefined) config.requestDelayMs = Math.max(50, Number(updates.requestDelayMs));
        if (updates.minBalanceStop !== undefined) config.minBalanceStop = Math.max(0, Number(updates.minBalanceStop));
        if (updates.stopWinAmount !== undefined) config.stopWinAmount = Math.max(0, Number(updates.stopWinAmount));
        if (updates.stopLossAmount !== undefined) config.stopLossAmount = Math.max(0, Number(updates.stopLossAmount));
        persistConfig();
        console.log('[Control API] ⚙️ Configurações atualizadas:', config);
      } else if (action === 'save-strategies' && Array.isArray(payload.strategies)) {
        storedStrategies = payload.strategies;
        store.saveStrategies(storedStrategies);
        if (sniper) sniper.setStrategies(storedStrategies);
        console.log(`[Control API] 📋 Estratégias atualizadas (${storedStrategies.length}).`);
      } else if (action === 'add-strategy' && payload.strategy && typeof payload.strategy === 'object') {
        const s = payload.strategy;
        const id = s.id || `wb_custom_${Date.now()}`;
        const next = { ...s, id, active: s.active !== false };
        storedStrategies = [...storedStrategies.filter(x => x.id !== id), next];
        store.saveStrategies(storedStrategies);
        if (sniper) sniper.setStrategies(storedStrategies);
        console.log(`[Control API] ➕ Estratégia adicionada: ${next.name} (${id})`);
      } else if (action === 'delete-strategy' && payload.id) {
        storedStrategies = storedStrategies.filter(x => x.id !== payload.id);
        store.saveStrategies(storedStrategies);
        if (sniper) sniper.setStrategies(storedStrategies);
        console.log(`[Control API] 🗑️ Estratégia removida: ${payload.id}`);
      } else if (action === 'toggle-strategy' && payload.id) {
        storedStrategies = storedStrategies.map(x => (x.id === payload.id ? { ...x, active: !(x.active !== false) } : x));
        store.saveStrategies(storedStrategies);
        if (sniper) sniper.setStrategies(storedStrategies);
        console.log(`[Control API] 🔀 Estratégia alternada: ${payload.id}`);
      }
      return { running, mode: config.mode, balance, strategies: storedStrategies };
    }
  });

  while (!stopping) {
    if (!running) {
      await sleep(500);
      continue;
    }

    try {
      const order = sniper
        ? sniper.getNextOrder(config.scoutTarget)
        : { mode: 'COLLECT', target: config.scoutTarget, amount: config.baseBet };

      lastOrderMode = order.mode;

      if (balance < order.amount || balance < config.minBalanceStop) {
        console.warn(`[Bot] 🛑 Saldo (${balance}) atingiu limite mínimo (${config.minBalanceStop}). Pausando automaticamente.`);
        running = false;
        continue;
      }

      let betTimer;
      const res = await Promise.race([
        placeLimboBet(order.amount, order.target, config.currency),
        new Promise((_, reject) => {
          betTimer = setTimeout(() => reject(new Error('Watchdog timeout (18s) aguardando Wolfbet API')), 18000);
        })
      ]).finally(() => clearTimeout(betTimer));
      const bet = res.bet || res.data?.bet || res;
      if (!bet || bet.result_value === undefined) {
        console.warn('[Bot] Resposta inesperada da API:', JSON.stringify(res));
        await sleep(1000);
        continue;
      }

      const rawResult = Number(bet.result_value);
      const gameName = String(bet.game?.name || bet.game || 'limbo').toLowerCase();
      const mult = (gameName === 'dice' && String(bet.rule || '').toLowerCase() === 'under')
        ? Number((99 / Math.max(0.01, rawResult)).toFixed(2))
        : rawResult;
      const profit = Number(bet.profit || 0);
      const ts = bet.created_at ? new Date(bet.created_at).getTime() : Date.now();
      lastMult = mult;
      lastRoundAt = Date.now();
      lastError = null;

      store.insertRound({
        id: bet.id || bet.hash || `wb_${ts}_${sessionRounds}`,
        hash: bet.hash || null,
        game: gameName,
        currency: bet.currency || config.currency,
        amount: Number(bet.amount || order.amount),
        target: Number(bet.multiplier || order.target),
        result_value: mult,
        state: bet.state || (mult >= order.target ? 'win' : 'loss'),
        profit,
        created_at: bet.created_at || new Date(ts).toISOString(),
        ts
      });

      sessionRounds++;
      sessionPnl += profit;
      if (res.userBalance?.amount !== undefined) {
        balance = Number(res.userBalance.amount);
      } else {
        balance += profit;
      }

      if (sniper) {
        const wasRecovery = sniper.isInRecovery();
        sniper.onRoundResult(mult, balance);
        if (wasRecovery && !sniper.isInRecovery()) {
          sessionStartBal = balance;
          console.log(`[Sniper ✅] Sistema melhorou (2 Greens virtuais)! Retomando Snipers a partir de ${balance}`);
        }

        const diff = balance - sessionStartBal;
        if (config.stopWinAmount > 0 && diff >= config.stopWinAmount) {
          console.log(`[Stop Win 🏆] Meta +${diff.toFixed(8)} atingida! Resetando Gales e reiniciando ciclo.`);
          sniper.resetGales();
          sessionStartBal = balance;
        } else if (!sniper.isInRecovery() && config.stopLossAmount > 0 && diff <= -config.stopLossAmount) {
          console.warn(`[Stop Loss 🛡️] Queda ${diff.toFixed(8)}! Entrando em modo espera (${config.baseBet}) até 2 Greens virtuais.`);
          sniper.enterRecovery();
        }
      }

      if (sessionRounds % 100 === 0) {
        const totalDb = store.getCount();
        console.log(
          `[${new Date().toISOString()}] Sessão: ${sessionRounds}r | DB Total: ${totalDb} | Última: ${mult.toFixed(2)}x | Saldo: ${balance.toFixed(8)} | RL: ${rateState.remaining}/${rateState.limit}`
        );
      }

      await sleep(config.requestDelayMs);
    } catch (err) {
      lastError = String(err?.message || err);
      lastErrorAt = Date.now();
      console.error(`[Bot] Erro no loop: ${lastError}`);
      await sleep(3000);
    }
  }

  store.flushSummary();
  console.log(`[Bot] Encerrado com segurança. Total salvo no SQLite: ${store.getCount()} rodadas.`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
