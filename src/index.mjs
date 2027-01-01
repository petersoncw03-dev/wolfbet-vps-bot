import path from 'node:path';
import { config } from './config.mjs';
import { openDatabase } from './db.mjs';
import { getCurrencyBalance, placeLimboBet, placeDiceBet, refreshServerSeed, rateState } from './api.mjs';
import { createSniperEngine, WOLFBET_PACK } from './sniper-pack.mjs';
import { createDiceSniperEngine, WOLFBET_DICE_PACK, DICE_PACK_VERSION } from './dice-sniper-pack.mjs';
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

function loadGameConfig(store, defaults) {
  const out = { ...defaults };
  const saved = store.getSetting('runtime_config');
  if (saved && typeof saved === 'object') {
    if (saved.mode === 'collect' || saved.mode === 'sniper') out.mode = saved.mode;
    if (saved.currency) out.currency = String(saved.currency).toLowerCase();
    if (Number(saved.baseBet) > 0) out.baseBet = Number(saved.baseBet);
    if (Number(saved.sniperBaseBet) > 0) out.sniperBaseBet = Number(saved.sniperBaseBet);
    if (Number(saved.scoutTarget) >= 1.0102) out.scoutTarget = Number(saved.scoutTarget);
    if (Number(saved.requestDelayMs) >= 50) out.requestDelayMs = Number(saved.requestDelayMs);
    if (Number(saved.minBalanceStop) >= 0) out.minBalanceStop = Number(saved.minBalanceStop);
    if (Number(saved.stopWinAmount) >= 0) out.stopWinAmount = Number(saved.stopWinAmount);
    if (Number(saved.stopLossAmount) >= 0) out.stopLossAmount = Number(saved.stopLossAmount);
    if (typeof saved.running === 'boolean') out.running = saved.running;
  }
  return out;
}

async function main() {
  // 1. Dois bancos SQLite 100% isolados:
  //    - limboStore: /app/data/wolfbet.db (mantém todas as 2.7M+ rodadas, 15 estratégias e memória de gales do Limbo intactas)
  //    - diceStore : /app/data/wolfbet_dice.db (banco exclusivo do Dice 0.00-99.99, iniciando limpo em modo Coleta sem estratégias)
  const limboStore = openDatabase(config.dbPath);
  const diceDbPath = path.join(path.dirname(config.dbPath), 'wolfbet_dice.db');
  const diceStore = openDatabase(diceDbPath);

  let activeGame = limboStore.getSetting('active_game') === 'dice' ? 'dice' : 'limbo';

  const limboCfg = loadGameConfig(limboStore, {
    mode: config.mode,
    currency: config.currency,
    baseBet: config.baseBet,
    sniperBaseBet: config.sniperBaseBet,
    scoutTarget: Math.max(1.0102, config.scoutTarget),
    requestDelayMs: config.requestDelayMs,
    minBalanceStop: config.minBalanceStop,
    stopWinAmount: config.stopWinAmount,
    stopLossAmount: config.stopLossAmount,
    running: config.autoStart
  });

  const diceCfg = loadGameConfig(diceStore, {
    mode: 'collect', // Dice começa sem estratégias (apenas coleta 1.0102x na bet mínima)
    currency: limboCfg.currency || config.currency,
    baseBet: limboCfg.baseBet || 0.00000256,
    sniperBaseBet: limboCfg.sniperBaseBet || 0.0005,
    scoutTarget: 1.0102,
    requestDelayMs: limboCfg.requestDelayMs || 140,
    minBalanceStop: 0,
    stopWinAmount: 0,
    stopLossAmount: 0,
    running: false
  });

  // Inicializa estratégias do Limbo (preservando tudo que já existe)
  let limboStrategies = limboStore.getStrategies();
  if (!limboStrategies || limboStrategies.length === 0) {
    limboStrategies = WOLFBET_PACK;
    limboStore.saveStrategies(limboStrategies);
  } else {
    const existingIds = new Set(limboStrategies.map(s => s.id));
    let addedNew = false;
    for (const def of WOLFBET_PACK) {
      if (!existingIds.has(def.id)) {
        limboStrategies.push({ ...def });
        addedNew = true;
      } else if (def.id === 'wb_100x_600r_250t' || def.id === 'wb_8x_3x_22r_8t_all' || def.id === 'wb_30x_210r_90t' || def.id === 'wb_2x_11r_8t') {
        limboStrategies = limboStrategies.map(s => s.id === def.id ? { ...def, active: s.active !== false } : s);
        addedNew = true;
      }
    }
    if (addedNew) limboStore.saveStrategies(limboStrategies);
  }

  // Inicializa estratégias do Dice (v3: Opção 3 com 6 Sombras Internas + Stop Loss Reset ATIVAS + 10 backups OFF)
  let diceStrategies = diceStore.getStrategies();
  const savedDiceVersion = diceStore.getSetting('dice_pack_version');
  if (!diceStrategies || diceStrategies.length === 0 || savedDiceVersion !== DICE_PACK_VERSION) {
    // Substitui a Opção A anterior (dc_5x_hibrido_pd1) pelas 6 Sombras da Opção 3 e preserva todas as backups (OFF)
    const canonicalIds = new Set(WOLFBET_DICE_PACK.map(s => s.id));
    const oldDroppedIds = new Set(['dc_5x_hibrido_pd1', 'dc_sh_3x_010', 'dc_sh_4x_010', 'dc_sh_8x_002', 'dc_sh_15x_003', 'dc_sh_30x_005', 'dc_sh_50x_012']);
    const customExtras = Array.isArray(diceStrategies)
      ? diceStrategies.filter(s => !canonicalIds.has(s.id) && !oldDroppedIds.has(s.id)).map(s => ({ ...s, active: false }))
      : [];
    diceStrategies = [
      ...WOLFBET_DICE_PACK.map(s => ({ ...s })),
      ...customExtras
    ];
    diceStore.saveStrategies(diceStrategies);
    // Zera qualquer memória antiga travada (ex.: $29.72 da 3x) para começar 100% limpo no COMBO 2A!
    diceStore.setSetting('sniper_memory', null);
    diceStore.setSetting('dice_pack_version', DICE_PACK_VERSION);
    diceCfg.mode = 'sniper';
    diceCfg.stopLossAmount = 0;
    // Aposta mínima oficial do Dice na Wolfbet: 0.00000001 USDT (reduz custo do scout em 256x!)
    if (!diceCfg.baseBet || Number(diceCfg.baseBet) > 0.00000001 && Number(diceCfg.baseBet) <= 0.00001) {
      diceCfg.baseBet = 0.00000001;
    }
    diceStore.setSetting('runtime_config', { ...diceCfg });
    console.log(`[Dice Pack] 🚀 Migrado para ${DICE_PACK_VERSION}: 50x OURO (0.000225% • +1.3% • Soro -25% • Ov 8x • Pausa 150t→250r • Stop 40% • Scout ${diceCfg.baseBet}) ATIVO + ${diceStrategies.length - 1} PAUSADAS/BACKUP (OFF).`);
  } else {
    const existingDiceIds = new Set(diceStrategies.map(s => s.id));
    let addedDice = false;
    for (const def of WOLFBET_DICE_PACK) {
      if (!existingDiceIds.has(def.id)) {
        diceStrategies.push({ ...def });
        addedDice = true;
      }
    }
    if (addedDice) diceStore.saveStrategies(diceStrategies);
  }

  function makeMemSaver(store) {
    let timer = null;
    let pending = null;
    const flush = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      if (pending) {
        store.setSetting('sniper_memory', pending);
        pending = null;
      }
    };
    const schedule = (mem) => {
      pending = mem;
      if (!timer) timer = setTimeout(flush, 800);
    };
    return { flush, schedule };
  }

  const limboMemSaver = makeMemSaver(limboStore);
  const diceMemSaver = makeMemSaver(diceStore);

  const flushAllState = () => {
    limboMemSaver.flush();
    diceMemSaver.flush();
    limboStore.flushSummary();
    diceStore.flushSummary();
  };
  process.on('SIGINT', flushAllState);
  process.on('SIGTERM', flushAllState);

  const makeLimboSniper = () => {
    const saved = limboStore.getSetting('sniper_memory');
    const eng = createSniperEngine(
      limboCfg.baseBet,
      limboStrategies,
      limboCfg.sniperBaseBet,
      (evt) => limboStore.insertSniperEvent(evt),
      (mem) => limboMemSaver.schedule(mem)
    );
    if (saved) eng.importMemory(saved);
    return eng;
  };

  const makeDiceSniper = () => {
    if (!diceStrategies || diceStrategies.length === 0) return null;
    const saved = diceStore.getSetting('sniper_memory');
    const eng = createDiceSniperEngine(
      diceCfg.baseBet,
      diceStrategies,
      diceCfg.sniperBaseBet,
      (evt) => diceStore.insertSniperEvent(evt),
      (mem) => diceMemSaver.schedule(mem)
    );
    if (saved) {
      eng.importMemory(saved);
    } else {
      // Aquece os contadores de seca com as últimas 1.000 rodadas reais do Dice sem armar gales antigos
      const recDesc = diceStore.getRecentRounds(1000);
      if (Array.isArray(recDesc) && recDesc.length > 0) {
        eng.warmupFromHistory([...recDesc].reverse());
      }
    }
    return eng;
  };

  let limboSniper = limboCfg.mode === 'sniper' ? makeLimboSniper() : null;
  let diceSniper = (diceCfg.mode === 'sniper' && diceStrategies.length > 0) ? makeDiceSniper() : null;

  const getActiveCfg = () => (activeGame === 'dice' ? diceCfg : limboCfg);
  const getActiveStore = () => (activeGame === 'dice' ? diceStore : limboStore);
  const getActiveStrategies = () => (activeGame === 'dice' ? diceStrategies : limboStrategies);
  const getActiveSniper = () => (activeGame === 'dice' ? diceSniper : limboSniper);

  let running = Boolean(getActiveCfg().running);
  let balance = await getCurrencyBalance(getActiveCfg().currency);
  if (diceSniper && typeof diceSniper.setLiveBalance === 'function') {
    diceSniper.setLiveBalance(balance);
  }
  let sessionStartBal = balance;
  let sessionPeakBal = balance;
  let sessionRounds = 0;
  let sessionPnl = 0;
  let lastMult = null;
  let lastOrderMode = getActiveCfg().mode.toUpperCase();
  let lastError = null;
  let lastErrorAt = null;
  let lastRoundAt = null;
  const startedAt = Date.now();

  function persistGameConfig(game = activeGame) {
    const c = game === 'dice' ? diceCfg : limboCfg;
    const s = game === 'dice' ? diceStore : limboStore;
    if (game === activeGame) c.running = running;
    s.setSetting('runtime_config', { ...c });
    limboStore.setSetting('active_game', activeGame);
  }

  console.log('==============================================================');
  console.log(`🐺 WOLFBET VPS BOT v1.2.0 (Dual Engine: LIMBO + DICE)`);
  console.log(`Jogo Ativo: ${activeGame.toUpperCase()} | Modo: ${getActiveCfg().mode.toUpperCase()} | Moeda: ${getActiveCfg().currency.toUpperCase()} | Saldo: ${balance}`);
  console.log(`Limbo DB: ${config.dbPath} (${limboStore.getCount()} rodadas)`);
  console.log(`Dice  DB: ${diceDbPath} (${diceStore.getCount()} rodadas)`);
  console.log('==============================================================');

  startControlServer({
    store: limboStore,
    getStore: (gameParam) => (gameParam === 'dice' ? diceStore : gameParam === 'limbo' ? limboStore : getActiveStore()),
    getActiveGame: () => activeGame,
    getStatus: () => {
      const cfg = getActiveCfg();
      const snp = getActiveSniper();
      const stStore = getActiveStore();
      return {
        activeGame,
        limboTotalDb: limboStore.getCount(),
        diceTotalDb: diceStore.getCount(),
        running,
        mode: cfg.mode,
        currency: cfg.currency,
        balance,
        sessionStartBal,
        sessionPeakBal,
        sessionRounds,
        sessionPnl,
        lastMult,
        lastOrderMode,
        inRecovery: snp ? snp.isInRecovery() : false,
        strategies: getActiveStrategies(),
        sniperSnapshot: snp ? snp.getLiveSnapshot() : null,
        sniperEvents: stStore.getSniperEvents(50),
        rateLimit: { remaining: rateState.remaining, limit: rateState.limit, lastStatus: rateState.lastStatus },
        lastError,
        lastErrorAt,
        lastRoundAt,
        uptimeSec: Math.floor((Date.now() - startedAt) / 1000),
        config: {
          baseBet: cfg.baseBet,
          sniperBaseBet: cfg.sniperBaseBet,
          scoutTarget: cfg.scoutTarget,
          requestDelayMs: cfg.requestDelayMs,
          minBalanceStop: cfg.minBalanceStop,
          stopWinAmount: cfg.stopWinAmount,
          stopLossAmount: cfg.stopLossAmount
        }
      };
    },
    onControl: async (payload) => {
      const { action, updates } = payload;

      if (action === 'switch-game') {
        const nextGame = (payload.game || updates?.game) === 'dice' ? 'dice' : 'limbo';
        if (nextGame !== activeGame) {
          // Congela com segurança o jogo atual antes de trocar
          persistGameConfig(activeGame);
          flushAllState();
          activeGame = nextGame;
          limboStore.setSetting('active_game', activeGame);
          const nextCfg = getActiveCfg();
          balance = await getCurrencyBalance(nextCfg.currency);
          if (diceSniper && typeof diceSniper.setLiveBalance === 'function') diceSniper.setLiveBalance(balance);
          sessionStartBal = balance;
          sessionPeakBal = balance;
          sessionRounds = 0;
          sessionPnl = 0;
          lastMult = null;
          lastError = null;
          lastOrderMode = nextCfg.mode.toUpperCase();
          persistGameConfig(activeGame);
          console.log(`[Control API] 🔀 Jogo alternado para ${activeGame.toUpperCase()} (Modo: ${nextCfg.mode.toUpperCase()} | Rodadas salvas: ${getActiveStore().getCount()})`);
        }
        return { activeGame, running, mode: getActiveCfg().mode, balance, strategies: getActiveStrategies() };
      }

      if (action === 'refresh-seed') {
        const seedRes = await refreshServerSeed();
        lastError = null;
        console.log('[Control API] 🌱 Rotação de Server/Client Seed solicitada via painel:', seedRes);
        return { activeGame, running, seedRes };
      }

      const cfg = getActiveCfg();
      const stStore = getActiveStore();

      if (action === 'start') {
        balance = await getCurrencyBalance(cfg.currency);
        if (diceSniper && typeof diceSniper.setLiveBalance === 'function') diceSniper.setLiveBalance(balance);
        sessionStartBal = balance;
        sessionPeakBal = balance;
        running = true;
        lastError = null;
        persistGameConfig();
        console.log(`[Control API] ▶️ Bot INICIADO em ${activeGame.toUpperCase()} via painel.`);
      } else if (action === 'stop') {
        running = false;
        persistGameConfig();
        console.log(`[Control API] ⏹️ Bot PAUSADO em ${activeGame.toUpperCase()} via painel.`);
      } else if (action === 'reset-gales') {
        const snp = getActiveSniper();
        if (snp) snp.resetGales();
        console.log(`[Control API] 🔄 Gales resetados em ${activeGame.toUpperCase()} via painel.`);
      } else if (action === 'update-config' && updates && typeof updates === 'object') {
        if (updates.mode === 'collect' || updates.mode === 'sniper') {
          cfg.mode = updates.mode;
          if (activeGame === 'limbo') limboSniper = cfg.mode === 'sniper' ? makeLimboSniper() : null;
          else {
            diceSniper = (cfg.mode === 'sniper' && diceStrategies.length > 0) ? makeDiceSniper() : null;
            if (diceSniper && balance > 0) diceSniper.setLiveBalance(balance);
          }
        }
        if (updates.currency) {
          cfg.currency = String(updates.currency).toLowerCase();
          balance = await getCurrencyBalance(cfg.currency);
          sessionStartBal = balance;
          sessionPeakBal = balance;
        }
        if (updates.baseBet !== undefined) {
          cfg.baseBet = Math.max(0.00000001, Number(updates.baseBet));
          const snp = getActiveSniper();
          if (snp) snp.setBaseBet(cfg.baseBet);
        }
        if (updates.sniperBaseBet !== undefined) {
          cfg.sniperBaseBet = Math.max(0.00000001, Number(updates.sniperBaseBet));
          const snp = getActiveSniper();
          if (snp) snp.setSniperBaseBet(cfg.sniperBaseBet);
        }
        if (updates.scoutTarget !== undefined) cfg.scoutTarget = Math.max(1.0102, Number(updates.scoutTarget));
        if (updates.requestDelayMs !== undefined) cfg.requestDelayMs = Math.max(50, Number(updates.requestDelayMs));
        if (updates.minBalanceStop !== undefined) cfg.minBalanceStop = Math.max(0, Number(updates.minBalanceStop));
        if (updates.stopWinAmount !== undefined) cfg.stopWinAmount = Math.max(0, Number(updates.stopWinAmount));
        if (updates.stopLossAmount !== undefined) cfg.stopLossAmount = Math.max(0, Number(updates.stopLossAmount));
        persistGameConfig();
        console.log(`[Control API] ⚙️ Configurações de ${activeGame.toUpperCase()} atualizadas:`, cfg);
      } else if (action === 'save-strategies') {
        const list = Array.isArray(payload.strategies) ? payload.strategies : (Array.isArray(updates?.strategies) ? updates.strategies : null);
        if (list) {
          if (activeGame === 'limbo') {
            limboStrategies = list;
            stStore.saveStrategies(limboStrategies);
            if (limboSniper) limboSniper.setStrategies(limboStrategies);
          } else {
            diceStrategies = list;
            stStore.saveStrategies(diceStrategies);
            if (diceSniper) diceSniper.setStrategies(diceStrategies);
          }
          console.log(`[Control API] 📋 Estratégias de ${activeGame.toUpperCase()} atualizadas (${list.length}).`);
        }
      } else if (action === 'add-strategy') {
        const s = payload.strategy || updates?.strategy;
        if (s && typeof s === 'object') {
          const id = s.id || `wb_${activeGame}_${Date.now()}`;
          const next = { ...s, id, active: s.active !== false };
          if (activeGame === 'limbo') {
            limboStrategies = [...limboStrategies.filter(x => x.id !== id), next];
            stStore.saveStrategies(limboStrategies);
            if (limboSniper) limboSniper.setStrategies(limboStrategies);
          } else {
            diceStrategies = [...diceStrategies.filter(x => x.id !== id), next];
            stStore.saveStrategies(diceStrategies);
            if (diceCfg.mode === 'sniper' && !diceSniper) diceSniper = makeDiceSniper();
            else if (diceSniper) diceSniper.setStrategies(diceStrategies);
          }
          console.log(`[Control API] ➕ Estratégia adicionada em ${activeGame.toUpperCase()}: ${next.name} (${id})`);
        }
      } else if (action === 'delete-strategy') {
        const stratId = payload.id || updates?.id;
        if (stratId) {
          if (activeGame === 'limbo') {
            limboStrategies = limboStrategies.filter(x => x.id !== stratId);
            stStore.saveStrategies(limboStrategies);
            if (limboSniper) limboSniper.setStrategies(limboStrategies);
          } else {
            diceStrategies = diceStrategies.filter(x => x.id !== stratId);
            stStore.saveStrategies(diceStrategies);
            if (diceSniper) diceSniper.setStrategies(diceStrategies);
          }
          console.log(`[Control API] 🗑️ Estratégia removida de ${activeGame.toUpperCase()}: ${stratId}`);
        }
      } else if (action === 'toggle-strategy') {
        const stratId = payload.id || updates?.id;
        if (stratId) {
          if (activeGame === 'limbo') {
            limboStrategies = limboStrategies.map(x => (x.id === stratId ? { ...x, active: !(x.active !== false) } : x));
            stStore.saveStrategies(limboStrategies);
            if (limboSniper) limboSniper.setStrategies(limboStrategies);
          } else {
            diceStrategies = diceStrategies.map(x => (x.id === stratId ? { ...x, active: !(x.active !== false) } : x));
            stStore.saveStrategies(diceStrategies);
            if (diceSniper) diceSniper.setStrategies(diceStrategies);
          }
          console.log(`[Control API] 🔀 Estratégia alternada em ${activeGame.toUpperCase()}: ${stratId}`);
        }
      }

      return { activeGame, running, mode: getActiveCfg().mode, balance, strategies: getActiveStrategies() };
    }
  });

  while (!stopping) {
    if (!running) {
      await sleep(500);
      continue;
    }

    // Captura o jogo e o store desta rodada para que nunca haja mistura caso o usuário troque no meio da requisição
    const roundGame = activeGame;
    const roundCfg = roundGame === 'dice' ? diceCfg : limboCfg;
    const roundStore = roundGame === 'dice' ? diceStore : limboStore;
    const roundSniper = (roundCfg.mode === 'sniper')
      ? (roundGame === 'dice' ? diceSniper : limboSniper)
      : null;

    try {
      const order = roundSniper
        ? roundSniper.getNextOrder(roundCfg.scoutTarget)
        : { mode: 'COLLECT', target: roundCfg.scoutTarget, amount: roundCfg.baseBet, rule: 'under' };

      lastOrderMode = order.mode;

      if (balance < order.amount || (roundCfg.minBalanceStop > 0 && balance < roundCfg.minBalanceStop)) {
        console.warn(`[Bot] 🛑 Saldo (${balance}) atingiu limite mínimo (${roundCfg.minBalanceStop}). Pausando automaticamente.`);
        running = false;
        persistGameConfig(roundGame);
        continue;
      }

      let betTimer;
      const betCall = roundGame === 'dice'
        ? placeDiceBet(order.amount, order.target, order.rule || 'under', roundCfg.currency)
        : placeLimboBet(order.amount, order.target, roundCfg.currency);

      const res = await Promise.race([
        betCall,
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

      // No Limbo salva o multiplicador (1.00..1000000x) em wolfbet.db;
      // No Dice salva o número exato sorteado (0.00..99.99) em wolfbet_dice.db para análise completa (Under/Over/Xadrez)!
      const rawVal = Number(bet.result_value);
      const profit = Number(bet.profit || 0);
      const ts = bet.created_at
        ? new Date(bet.created_at).getTime()
        : (bet.published_at ? Number(bet.published_at) * 1000 : Date.now());

      if (roundGame === activeGame) {
        lastMult = rawVal;
      }
      lastRoundAt = Date.now();
      lastError = null;

      roundStore.insertRound({
        id: bet.id || bet.hash || `wb_${roundGame}_${ts}_${sessionRounds}`,
        hash: bet.hash || null,
        game: roundGame,
        currency: bet.currency || roundCfg.currency,
        amount: Number(bet.amount || order.amount),
        target: Number(bet.multiplier || order.target),
        result_value: rawVal,
        state: bet.state || (profit > 0 ? 'win' : 'loss'),
        profit,
        created_at: bet.created_at || new Date(ts).toISOString(),
        ts
      });

      if (roundGame === activeGame) {
        sessionRounds++;
        sessionPnl += profit;
      }

      const newBal = res.userBalance?.amount ?? res.user_balance?.amount;
      if (newBal !== undefined) {
        balance = Number(newBal);
      } else {
        balance += profit;
      }

      if (balance > sessionPeakBal) {
        sessionPeakBal = balance;
      }

      if (roundSniper) {
        const wasRecovery = roundSniper.isInRecovery();
        roundSniper.onRoundResult(rawVal, balance, profit);
        if (wasRecovery && !roundSniper.isInRecovery()) {
          sessionStartBal = balance;
          sessionPeakBal = balance;
          console.log(`[Sniper ✅][${roundGame.toUpperCase()}] Sistema melhorou (2 Greens)! Retomando Snipers do zero a partir de ${balance}`);
        }

        const diff = balance - sessionStartBal;
        const dropFromPeak = sessionPeakBal - balance;
        if (roundCfg.stopWinAmount > 0 && diff >= roundCfg.stopWinAmount) {
          console.log(`[Stop Win 🏆][${roundGame.toUpperCase()}] Meta +${diff.toFixed(8)} atingida! Resetando Gales e reiniciando ciclo.`);
          roundSniper.resetGales();
          sessionStartBal = balance;
          sessionPeakBal = balance;
        } else if (!roundSniper.isInRecovery() && roundCfg.stopLossAmount > 0 && dropFromPeak >= roundCfg.stopLossAmount) {
          console.warn(`[Trailing Stop Loss 🛡️][${roundGame.toUpperCase()}] Queda -$${dropFromPeak.toFixed(4)} desde o topo ($${sessionPeakBal.toFixed(4)} -> $${balance.toFixed(4)})! Resetando TODAS as estratégias e aguardando 2 Greens.`);
          roundSniper.resetGales();
          roundSniper.enterRecovery();
          sessionStartBal = balance;
          sessionPeakBal = balance;
        }
      }

      if (sessionRounds > 0 && sessionRounds % 100 === 0) {
        const totalDb = roundStore.getCount();
        const valFmt = roundGame === 'dice' ? rawVal.toFixed(2) : `${rawVal.toFixed(2)}x`;
        console.log(
          `[${new Date().toISOString()}] [${roundGame.toUpperCase()}] Sessão: ${sessionRounds}r | DB Total: ${totalDb} | Último: ${valFmt} | Saldo: ${balance.toFixed(8)} | RL: ${rateState.remaining}/${rateState.limit}`
        );
      }

      await sleep(roundCfg.requestDelayMs);
    } catch (err) {
      lastError = String(err?.message || err);
      lastErrorAt = Date.now();
      console.error(`[Bot][${roundGame.toUpperCase()}] Erro no loop: ${lastError}`);
      await sleep(3000);
    }
  }

  flushAllState();
  console.log(`[Bot] Encerrado com segurança. Limbo DB: ${limboStore.getCount()} | Dice DB: ${diceStore.getCount()}`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
