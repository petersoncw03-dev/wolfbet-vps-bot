// Pack Elite Wolfbet DICE v2.0
// Estratégia Principal ATIVA: Opção A — SOLO 5x Sub-Gale 15% + Soro Híbrido Suave (-10% / -25%) + Proteção Override Ponto Doce 1 (0.15% da banca)
// As 10 estratégias anteriores do Pack v1.0 permanecem salvas abaixo como BACKUP (active: false).

export const DICE_PACK_VERSION = 'v2_optA_hibrido_pd1';

export const WOLFBET_DICE_PACK = [
  // ==========================================================================
  // 🏆 ESTRATÉGIA PRINCIPAL ATIVA (OPÇÃO A — VALIDADA EM 138.973 GIROS REAIS)
  // ==========================================================================
  {
    id: 'dc_5x_hibrido_pd1',
    name: '🏆 5x Sub-Gale 15% + Soro Híbrido (-10%/-25%) • Ponto Doce 1',
    type: 'subgale_soros',
    galeMode: 'subgale_soros',
    target: 5,
    triggerTarget: 5,
    betTarget: 5,
    threshold: 14,
    maxEntries: 6,
    bankrollPct: 0.00085,      // 0.00085% da banca (~$0.00070 em $82.40)
    galePct: 15.0,             // Sub-Gale +15% na derrota (abaixo dos +25% do gale cheio)
    lowBetZonePct: 0.012,      // Zona baixa < 0.012% da banca (~$0.010): Soro suave -10%
    lowBetSorosPct: -10.0,
    sorosPct: -25.0,           // Zona média >= 0.012% da banca: Soro defensivo -25%
    targetCloseWins: 4,        // Reseta com 4 wins próximos (<= 8 entradas entre wins) e ciclo > $0
    maxShotsBetweenWins: 8,
    overrideBetPct: 0.15,      // Ponto Doce 1: Bet >= 0.15% da banca (~$0.124) e ciclo > $0 -> RESETA NA HORA!
    maxBetCapPct: 1.50,        // Teto máximo de segurança: 1.50% da banca
    lockSideInRecovery: true,
    baseBetFactor: 1.0,
    condition: 'always',
    active: true
  },

  // ==========================================================================
  // 📦 BACKUP: PACK v1.0 (MANTIDAS SALVAS E DESATIVADAS POR PADRÃO)
  // ==========================================================================
  {
    id: 'dc_100x_dual_480',
    name: '💎 [BACKUP] 100x Dual-Side U+O (480r → 80t/420t g1.05%)',
    type: 'dual_drought',
    galeMode: 'continuous',
    reentryGap: 150,
    target: 100,
    triggerTarget: 100,
    betTarget: 100,
    threshold: 480,
    maxEntries: 80,
    maxTotalShots: 420,
    galePct: 1.05,
    bankrollPct: 0.0060,
    baseBetFactor: 1.0,
    condition: 'always',
    active: false
  },
  {
    id: 'dc_30x_dual_170',
    name: '🔥 [BACKUP] 30x Dual-Side U+O (170r → 25t/140t g3.5%)',
    type: 'dual_drought',
    galeMode: 'continuous',
    reentryGap: 60,
    target: 30,
    triggerTarget: 30,
    betTarget: 30,
    threshold: 170,
    maxEntries: 25,
    maxTotalShots: 140,
    galePct: 3.50,
    bankrollPct: 0.0100,
    baseBetFactor: 1.0,
    condition: 'always',
    active: false
  },
  {
    id: 'dc_20x_via5x_18',
    name: '🔥 [BACKUP] 20x Confluência via 5x Dual (Atr≥65 + 18r<5x → 15t/90t g5.5%)',
    type: 'confluence',
    galeMode: 'continuous',
    target: 20,
    triggerTarget: 5,
    betTarget: 20,
    minTargetDrought: 65,
    threshold: 18,
    maxEntries: 15,
    maxTotalShots: 90,
    galePct: 5.50,
    bankrollPct: 0.0080,
    baseBetFactor: 1.0,
    condition: 'always',
    active: false
  },
  {
    id: 'dc_20x_comp_50',
    name: '🧲 [BACKUP] 20x Compressão Central (U≥50 e O≥50 → 10t/90t g5.5%)',
    type: 'compression',
    galeMode: 'continuous',
    target: 20,
    triggerTarget: 20,
    betTarget: 20,
    threshold: 50,
    maxEntries: 10,
    maxTotalShots: 90,
    galePct: 5.50,
    bankrollPct: 0.0060,
    baseBetFactor: 1.0,
    condition: 'always',
    active: false
  },
  {
    id: 'dc_10x_comp_25',
    name: '🧲 [BACKUP] 10x Compressão Central (U≥25 e O≥25 → 5t/50t g11.2%)',
    type: 'compression',
    galeMode: 'continuous',
    target: 10,
    triggerTarget: 10,
    betTarget: 10,
    threshold: 25,
    maxEntries: 5,
    maxTotalShots: 50,
    galePct: 11.20,
    bankrollPct: 0.0050,
    baseBetFactor: 1.0,
    condition: 'always',
    active: false
  },
  {
    id: 'dc_10x_via5x_18',
    name: '💎 [BACKUP] 10x Confluência via 5x Dual (Atr≥35 + 18r<5x → 8t/60t g11.2%)',
    type: 'confluence',
    galeMode: 'continuous',
    target: 10,
    triggerTarget: 5,
    betTarget: 10,
    minTargetDrought: 35,
    threshold: 18,
    maxEntries: 8,
    maxTotalShots: 60,
    galePct: 11.20,
    bankrollPct: 0.0050,
    baseBetFactor: 1.0,
    condition: 'always',
    active: false
  },
  {
    id: 'dc_5x_pend_20',
    name: '🎯 [BACKUP] 5x Pêndulo Dual (20r + Extremo 2% → 5t/25t g25.5%)',
    type: 'pendulum',
    galeMode: 'continuous',
    extremeMargin: 2.0,
    target: 5,
    triggerTarget: 5,
    betTarget: 5,
    threshold: 20,
    maxEntries: 5,
    maxTotalShots: 25,
    galePct: 25.50,
    bankrollPct: 0.0050,
    baseBetFactor: 1.0,
    condition: 'always',
    active: false
  },
  {
    id: 'dc_5x_comp_14',
    name: '🧲 [BACKUP] 5x Compressão Central (U≥14 e O≥14 → 4t/24t g25.5%)',
    type: 'compression',
    galeMode: 'continuous',
    target: 5,
    triggerTarget: 5,
    betTarget: 5,
    threshold: 14,
    maxEntries: 4,
    maxTotalShots: 24,
    galePct: 25.50,
    bankrollPct: 0.0050,
    baseBetFactor: 1.0,
    condition: 'always',
    active: false
  },
  {
    id: 'dc_2x_lagarta_10',
    name: '🐛 [BACKUP] 2x Lagarta Quebra (10 mesmo lado → 3t/9t g105%)',
    type: 'lagarta',
    galeMode: 'continuous',
    target: 2,
    triggerTarget: 2,
    betTarget: 2,
    threshold: 10,
    maxEntries: 3,
    maxTotalShots: 9,
    galePct: 105.0,
    bankrollPct: 0.0070,
    baseBetFactor: 1.0,
    condition: 'always',
    active: false
  },
  {
    id: 'dc_2x_xadrez_10',
    name: '♟️ [BACKUP] 2x Xadrez Quebra (10 alternadas → 3t/9t g105%)',
    type: 'xadrez',
    galeMode: 'continuous',
    target: 2,
    triggerTarget: 2,
    betTarget: 2,
    threshold: 10,
    maxEntries: 3,
    maxTotalShots: 9,
    galePct: 105.0,
    bankrollPct: 0.0070,
    baseBetFactor: 1.0,
    condition: 'always',
    active: false
  }
];

export function exactDiceMultFor(target) {
  const winChance = Math.min(98, Math.max(0.01, Number((99 / Number(target)).toFixed(2))));
  return Number((99 / winChance).toFixed(4));
}

export function didWinDiceRoll(roll, rule, target) {
  const winChance = Math.min(98, Math.max(0.01, Number((99 / Number(target)).toFixed(2))));
  if (rule === 'under') return roll < winChance;
  return roll > Number((99.99 - winChance).toFixed(2));
}

function makeDiceState(def) {
  const isSG = def.type === 'subgale_soros' || def.galeMode === 'subgale_soros';
  return {
    def: {
      ...def,
      type: def.type || 'dual_drought',
      galeMode: isSG ? 'subgale_soros' : (def.galeMode || 'continuous'),
      betTarget: Number(def.betTarget || def.target || 2),
      triggerTarget: Number(def.triggerTarget || def.target || 2),
      maxEntries: Number(def.maxEntries || 5),
      maxTotalShots: Number(def.maxTotalShots || def.maxEntries || 5),
      active: def.active !== false
    },
    dU: 0,
    dO: 0,
    tU: 0,
    tO: 0,
    waitNextU: false,
    waitNextO: false,
    consecLoss: 0,
    mem: {
      under: { bet: 0, shots: 0 },
      over: { bet: 0, shots: 0 },
      shared: { bet: 0, shots: 0, lockedRule: null }
    },
    sg: {
      bet: 0,
      baseBet: 0,
      cyclePnl: 0,
      closeWins: 0,
      shotsSinceWin: 0,
      totalShots: 0,
      lockedSide: null,
      clusterResets: 0,
      overrideResets: 0
    }
  };
}

export function createDiceSniperEngine(initialBaseBet, initialStrategies, initialSniperBaseBet, onEvent, onMemoryChange) {
  let baseBet = Number(initialBaseBet) || 0.00000256;
  let sniperBaseBet = Number(initialSniperBaseBet) || 0.0005;
  let states = (Array.isArray(initialStrategies) && initialStrategies.length > 0 ? initialStrategies : WOLFBET_DICE_PACK).map(makeDiceState);

  let altCount = 0;
  let repCount = 0;
  let lastSide = null;
  let liveBalance = 0;
  let refFloorBalance = 0;
  let activeSniper = null; // { st, rule, memKey, batchShots, bet }
  let recoveryMode = false;
  let recoveryWins = 0;
  const recentEvents = [];

  function pushEvent(evt) {
    const fullEvt = { ts: Date.now(), ...evt };
    recentEvents.unshift(fullEvt);
    if (recentEvents.length > 40) recentEvents.length = 40;
    if (typeof onEvent === 'function') {
      try { onEvent(fullEvt); } catch {}
    }
  }

  function getRefBalance() {
    if (liveBalance <= 0) return 0;
    if (refFloorBalance <= 0) refFloorBalance = liveBalance * 0.5;
    return Math.max(refFloorBalance, liveBalance);
  }

  function calcBaseForDef(def, bal) {
    const b = Number(bal || getRefBalance() || 0);
    if (Number(def.bankrollPct) > 0 && b > 0) {
      const raw = b * (Number(def.bankrollPct) / 100);
      return Math.max(0.00000256, Number(raw.toFixed(6)));
    }
    return Math.max(0.00000256, Number((sniperBaseBet * (def.baseBetFactor || 1)).toFixed(8)));
  }

  function getSgThresholds(def, sgBaseBet) {
    const refB = getRefBalance();
    const capUsd = (Number(def.maxBetCapPct) > 0 && refB > 0)
      ? refB * (Number(def.maxBetCapPct) / 100)
      : sgBaseBet * 1500;
    const ovUsd = (Number(def.overrideBetPct) > 0 && refB > 0)
      ? refB * (Number(def.overrideBetPct) / 100)
      : sgBaseBet * 175;
    const zoneUsd = (Number(def.lowBetZonePct) > 0 && refB > 0)
      ? refB * (Number(def.lowBetZonePct) / 100)
      : sgBaseBet * 14;
    return { capUsd, ovUsd, zoneUsd };
  }

  function getProgressMetric(st) {
    const d = st.def;
    if (d.type === 'xadrez') return altCount;
    if (d.type === 'lagarta') return repCount;
    if (d.type === 'compression') return Math.min(st.dU, st.dO);
    if (d.type === 'confluence') return Math.max(st.tU, st.tO);
    if (d.type === 'subgale_soros' && st.sg.lockedSide) {
      return st.sg.lockedSide === 'under' ? st.dU : st.dO;
    }
    return Math.max(st.dU, st.dO);
  }

  function getTotalContShots(st) {
    if (st.def.type === 'subgale_soros') return st.sg.totalShots;
    return Math.max(st.mem.under.shots, st.mem.over.shots, st.mem.shared.shots);
  }

  function getMaxContBet(st) {
    if (st.def.type === 'subgale_soros') {
      return st.sg.bet > 0 ? st.sg.bet : calcBaseForDef(st.def, getRefBalance());
    }
    return Math.max(st.mem.under.bet, st.mem.over.bet, st.mem.shared.bet);
  }

  function exportMemoryObj() {
    const out = { _global: { altCount, repCount, lastSide, refFloorBalance } };
    for (const st of states) {
      out[st.def.id] = {
        dU: st.dU,
        dO: st.dO,
        tU: st.tU,
        tO: st.tO,
        waitNextU: st.waitNextU,
        waitNextO: st.waitNextO,
        consecLoss: st.consecLoss,
        mem: {
          under: { ...st.mem.under },
          over: { ...st.mem.over },
          shared: { ...st.mem.shared }
        },
        sg: { ...st.sg }
      };
    }
    return out;
  }

  function notifyMemory() {
    if (typeof onMemoryChange === 'function') {
      try { onMemoryChange(exportMemoryObj()); } catch {}
    }
  }

  return {
    setLiveBalance(bal) {
      if (Number(bal) > 0) {
        liveBalance = Number(bal);
        if (refFloorBalance <= 0) refFloorBalance = liveBalance * 0.5;
      }
    },
    warmupFromHistory(rollsAsc) {
      if (!Array.isArray(rollsAsc) || rollsAsc.length === 0) return;
      for (const raw of rollsAsc) {
        const r = Number(typeof raw === 'object' ? (raw.multiplier ?? raw.result_value) : raw);
        if (!Number.isFinite(r)) continue;
        const side = r < 50 ? 'U' : 'O';
        if (lastSide !== null) {
          if (side !== lastSide) { altCount++; repCount = 1; }
          else { repCount++; altCount = 1; }
        } else {
          altCount = 1; repCount = 1;
        }
        lastSide = side;
        for (const st of states) {
          const def = st.def;
          if (didWinDiceRoll(r, 'under', def.betTarget)) st.dU = 0; else st.dU++;
          if (didWinDiceRoll(r, 'over', def.betTarget)) st.dO = 0; else st.dO++;
          if (didWinDiceRoll(r, 'under', def.triggerTarget)) st.tU = 0; else st.tU++;
          if (didWinDiceRoll(r, 'over', def.triggerTarget)) st.tO = 0; else st.tO++;
        }
      }
      notifyMemory();
    },
    exportMemory() {
      return exportMemoryObj();
    },
    importMemory(mem) {
      if (!mem || typeof mem !== 'object') return;
      if (mem._global && typeof mem._global === 'object') {
        if (Number(mem._global.altCount) >= 0) altCount = Number(mem._global.altCount);
        if (Number(mem._global.repCount) >= 0) repCount = Number(mem._global.repCount);
        if (mem._global.lastSide === 'U' || mem._global.lastSide === 'O') lastSide = mem._global.lastSide;
        if (Number(mem._global.refFloorBalance) > 0) refFloorBalance = Number(mem._global.refFloorBalance);
      }
      for (const st of states) {
        const m = mem[st.def.id];
        if (!m || typeof m !== 'object') continue;
        if (Number(m.dU) >= 0) st.dU = Number(m.dU);
        if (Number(m.dO) >= 0) st.dO = Number(m.dO);
        if (Number(m.tU) >= 0) st.tU = Number(m.tU);
        if (Number(m.tO) >= 0) st.tO = Number(m.tO);
        if (typeof m.waitNextU === 'boolean') st.waitNextU = m.waitNextU;
        if (typeof m.waitNextO === 'boolean') st.waitNextO = m.waitNextO;
        if (Number(m.consecLoss) >= 0) st.consecLoss = Number(m.consecLoss);
        if (m.mem && typeof m.mem === 'object') {
          for (const k of ['under', 'over', 'shared']) {
            if (m.mem[k]) {
              st.mem[k].bet = Number(m.mem[k].bet || 0);
              st.mem[k].shots = Number(m.mem[k].shots || 0);
              if (k === 'shared' && m.mem[k].lockedRule) st.mem.shared.lockedRule = m.mem[k].lockedRule;
            }
          }
        }
        if (m.sg && typeof m.sg === 'object') {
          st.sg.bet = Number(m.sg.bet || 0);
          st.sg.baseBet = Number(m.sg.baseBet || 0);
          st.sg.cyclePnl = Number(m.sg.cyclePnl || 0);
          st.sg.closeWins = Number(m.sg.closeWins || 0);
          st.sg.shotsSinceWin = Number(m.sg.shotsSinceWin || 0);
          st.sg.totalShots = Number(m.sg.totalShots || 0);
          st.sg.lockedSide = (m.sg.lockedSide === 'under' || m.sg.lockedSide === 'over') ? m.sg.lockedSide : null;
          st.sg.clusterResets = Number(m.sg.clusterResets || 0);
          st.sg.overrideResets = Number(m.sg.overrideResets || 0);
        }
      }
    },
    setBaseBet(b) {
      if (Number(b) > 0) baseBet = Number(b);
    },
    setSniperBaseBet(b) {
      if (Number(b) > 0) sniperBaseBet = Number(b);
    },
    getStrategies() {
      return states.map(s => s.def);
    },
    setStrategies(list) {
      const prevMap = new Map(states.map(s => [s.def.id, s]));
      states = (Array.isArray(list) ? list : []).map(def => {
        const prev = prevMap.get(def.id);
        const st = makeDiceState(def);
        if (prev) {
          st.dU = prev.dU;
          st.dO = prev.dO;
          st.tU = prev.tU;
          st.tO = prev.tO;
          st.waitNextU = prev.waitNextU;
          st.waitNextO = prev.waitNextO;
          st.consecLoss = prev.consecLoss;
          st.mem = prev.mem;
          st.sg = prev.sg;
        }
        return st;
      });
      if (activeSniper) {
        const found = states.find(s => s.def.id === activeSniper.st.def.id && s.def.active !== false);
        if (!found) activeSniper = null;
        else activeSniper.st = found;
      }
      notifyMemory();
    },
    getLiveSnapshot() {
      return {
        recoveryMode,
        recoveryWins,
        activeSniper: activeSniper
          ? {
              strategyId: activeSniper.st.def.id,
              strategyName: `${activeSniper.st.def.name} [${activeSniper.rule.toUpperCase()}]`,
              rule: activeSniper.rule,
              target: activeSniper.st.def.betTarget,
              shot: activeSniper.st.def.type === 'subgale_soros'
                ? activeSniper.batchShots + 1
                : activeSniper.st.def.galeMode === 'continuous'
                  ? activeSniper.st.mem[activeSniper.memKey].shots + 1
                  : activeSniper.batchShots + 1,
              maxEntries: activeSniper.st.def.type === 'subgale_soros'
                ? activeSniper.st.def.maxEntries
                : activeSniper.st.def.galeMode === 'continuous'
                  ? activeSniper.st.def.maxTotalShots
                  : activeSniper.st.def.maxEntries,
              batchShot: activeSniper.batchShots + 1,
              batchMax: activeSniper.st.def.maxEntries,
              bet: activeSniper.bet
            }
          : null,
        states: states.map(s => {
          const isSG = s.def.type === 'subgale_soros';
          const baseB = s.sg.baseBet > 0 ? s.sg.baseBet : calcBaseForDef(s.def, getRefBalance());
          const th = isSG ? getSgThresholds(s.def, baseB) : null;
          return {
            id: s.def.id,
            name: s.def.name,
            active: s.def.active !== false,
            trigDrought: getProgressMetric(s),
            dU: s.dU,
            dO: s.dO,
            threshold: s.def.threshold,
            consecLoss: s.consecLoss,
            ladder: 0,
            galeMode: s.def.galeMode,
            contShots: getTotalContShots(s),
            contBet: getMaxContBet(s),
            maxTotalShots: s.def.maxTotalShots,
            sgCyclePnl: isSG ? s.sg.cyclePnl : undefined,
            sgCloseWins: isSG ? s.sg.closeWins : undefined,
            sgTargetWins: isSG ? Number(s.def.targetCloseWins || 4) : undefined,
            sgOverrideUsd: isSG ? th.ovUsd : undefined,
            sgLockedSide: isSG ? s.sg.lockedSide : undefined,
            sgResets: isSG ? (s.sg.clusterResets + s.sg.overrideResets) : undefined
          };
        }),
        recentEvents: recentEvents.slice(0, 25)
      };
    },
    resetGales() {
      for (const st of states) {
        st.mem.under = { bet: 0, shots: 0 };
        st.mem.over = { bet: 0, shots: 0 };
        st.mem.shared = { bet: 0, shots: 0, lockedRule: null };
        st.sg.bet = 0;
        st.sg.baseBet = 0;
        st.sg.cyclePnl = 0;
        st.sg.closeWins = 0;
        st.sg.shotsSinceWin = 0;
        st.sg.totalShots = 0;
        st.sg.lockedSide = null;
      }
      activeSniper = null;
      notifyMemory();
    },
    enterRecovery() {
      recoveryMode = true;
      recoveryWins = 0;
      activeSniper = null;
    },
    isInRecovery() {
      return recoveryMode;
    },
    getNextOrder(scoutTarget) {
      if (activeSniper && !recoveryMode) {
        return {
          mode: 'SNIPER',
          ruleName: `${activeSniper.st.def.name} [${activeSniper.rule.toUpperCase()}]`,
          rule: activeSniper.rule,
          target: activeSniper.st.def.betTarget,
          amount: activeSniper.bet,
          shot: activeSniper.batchShots + 1
        };
      }
      return {
        mode: recoveryMode ? 'RECOVERY' : 'SCOUT',
        ruleName: recoveryMode ? `Espera (${recoveryWins}/2)` : 'Sentinela Dice',
        rule: 'under',
        target: scoutTarget,
        amount: baseBet,
        shot: 0
      };
    },
    onRoundResult(roll, currentBalance, realProfit) {
      if (Number(currentBalance) > 0) {
        liveBalance = Number(currentBalance);
        if (refFloorBalance <= 0) refFloorBalance = liveBalance * 0.5;
      }
      const r = Number(roll);
      const side = r < 50 ? 'U' : 'O';
      let memoryDirty = false;

      // 1. Avalia tiro ativo do Sniper no Dice
      if (activeSniper) {
        const { st } = activeSniper;
        const def = st.def;
        memoryDirty = true;

        if (def.type === 'subgale_soros') {
          // ==================================================================
          // MOTOR OPÇÃO A: SUB-GALE + SORO HÍBRIDO POR ZONA + OVERRIDE POR BET
          // ==================================================================
          const sg = st.sg;
          if (sg.baseBet <= 0) sg.baseBet = calcBaseForDef(def, getRefBalance());
          const { capUsd, ovUsd, zoneUsd } = getSgThresholds(def, sg.baseBet);
          const stake = activeSniper.bet;
          const Q = exactDiceMultFor(def.betTarget);
          const won = didWinDiceRoll(r, activeSniper.rule, def.betTarget);
          const prof = Number.isFinite(Number(realProfit))
            ? Number(realProfit)
            : (won ? stake * (Q - 1) : -stake);

          activeSniper.batchShots++;
          sg.totalShots++;
          sg.cyclePnl += prof;

          const targetCW = Number(def.targetCloseWins || 4);
          const maxBetween = Number(def.maxShotsBetweenWins || 8);
          const subGalePct = Number(def.galePct || 15);
          const lowSoro = def.lowBetSorosPct !== undefined && def.lowBetSorosPct !== null
            ? Number(def.lowBetSorosPct)
            : Number(def.sorosPct ?? -25);
          const highSoro = Number(def.sorosPct ?? -25);

          if (won) {
            if (sg.closeWins === 0 || sg.shotsSinceWin <= maxBetween) sg.closeWins++;
            else sg.closeWins = 1;
            sg.shotsSinceWin = 0;

            // 1) PROTEÇÃO OVERRIDE PELA BET ($) + CICLO NO LUCRO -> RESETA NA HORA!
            if (stake >= ovUsd && sg.cyclePnl > 0) {
              const closedPnl = sg.cyclePnl;
              sg.overrideResets++;
              sg.baseBet = calcBaseForDef(def, getRefBalance());
              sg.bet = sg.baseBet;
              sg.cyclePnl = 0;
              sg.closeWins = 0;
              sg.totalShots = 0;
              sg.lockedSide = null;
              pushEvent({
                type: 'WIN',
                strategyId: def.id,
                strategyName: `${def.name} [${activeSniper.rule.toUpperCase()} • OVERRIDE ✅ +$${closedPnl.toFixed(4)}]`,
                target: def.betTarget,
                bet: stake,
                shot: activeSniper.batchShots,
                maxEntries: def.maxEntries,
                mult: r
              });
              activeSniper = null;
            }
            // 2) RESET NORMAL POR CLUSTER DE WINS PRÓXIMOS + CICLO NO LUCRO!
            else if (sg.closeWins >= targetCW && sg.cyclePnl > 0) {
              const closedPnl = sg.cyclePnl;
              sg.clusterResets++;
              sg.baseBet = calcBaseForDef(def, getRefBalance());
              sg.bet = sg.baseBet;
              sg.cyclePnl = 0;
              sg.closeWins = 0;
              sg.totalShots = 0;
              sg.lockedSide = null;
              pushEvent({
                type: 'WIN',
                strategyId: def.id,
                strategyName: `${def.name} [${activeSniper.rule.toUpperCase()} • CLUSTER ${targetCW}/${targetCW} ✅ +$${closedPnl.toFixed(4)}]`,
                target: def.betTarget,
                bet: stake,
                shot: activeSniper.batchShots,
                maxEntries: def.maxEntries,
                mult: r
              });
              activeSniper = null;
            }
            // 3) CONTINUA SURFANDO COM SORO HÍBRIDO (-10% na zona baixa / -25% acima)!
            else {
              const effSoro = stake < zoneUsd ? lowSoro : highSoro;
              const nextBet = Math.min(capUsd, Math.max(sg.baseBet, Number((stake * (1 + effSoro / 100)).toFixed(8))));
              sg.bet = nextBet;
              pushEvent({
                type: 'WIN',
                strategyId: def.id,
                strategyName: `${def.name} [${activeSniper.rule.toUpperCase()} • SORO ${effSoro}% (${sg.closeWins}/${targetCW}W)]`,
                target: def.betTarget,
                bet: stake,
                shot: activeSniper.batchShots,
                maxEntries: def.maxEntries,
                mult: r
              });
              if (activeSniper.batchShots >= def.maxEntries) {
                activeSniper = null;
              } else {
                activeSniper.bet = nextBet;
              }
            }
          } else {
            // DERROTA -> SUB-GALE SUAVE (+15%) + TRAVA DE LADO EM RECUPERAÇÃO
            sg.shotsSinceWin++;
            if (sg.shotsSinceWin > maxBetween) sg.closeWins = 0;
            const nextBet = Math.min(capUsd, Math.max(0.00000256, Number((stake * (1 + subGalePct / 100)).toFixed(8))));
            sg.bet = nextBet;
            if (def.lockSideInRecovery !== false && sg.cyclePnl < 0) {
              sg.lockedSide = activeSniper.rule;
            }

            if (activeSniper.batchShots >= def.maxEntries) {
              pushEvent({
                type: 'HOLD',
                strategyId: def.id,
                strategyName: `${def.name} [${activeSniper.rule.toUpperCase()}]`,
                target: def.betTarget,
                bet: nextBet,
                shot: activeSniper.batchShots,
                maxEntries: def.maxEntries,
                mult: r
              });
              activeSniper = null;
            } else {
              activeSniper.bet = nextBet;
              pushEvent({
                type: 'GALE',
                strategyId: def.id,
                strategyName: `${def.name} [${activeSniper.rule.toUpperCase()}]`,
                target: def.betTarget,
                bet: nextBet,
                shot: activeSniper.batchShots + 1,
                maxEntries: def.maxEntries,
                mult: r
              });
            }
          }
        } else {
          // ==================================================================
          // MOTOR BACKUP PACK v1.0 (CONTINUOUS / BATCH LEGADO COM TRAVA DE LADO)
          // ==================================================================
          const isCont = def.galeMode === 'continuous';
          const cap = isCont ? def.maxTotalShots : def.maxEntries;
          const mObj = st.mem[activeSniper.memKey];

          activeSniper.batchShots++;
          mObj.shots++;

          const displayShot = isCont ? mObj.shots : activeSniper.batchShots;
          const won = didWinDiceRoll(r, activeSniper.rule, def.betTarget);

          if (won) {
            pushEvent({
              type: 'WIN',
              strategyId: def.id,
              strategyName: `${def.name} [${activeSniper.rule.toUpperCase()}]`,
              target: def.betTarget,
              bet: activeSniper.bet,
              shot: displayShot,
              maxEntries: cap,
              mult: r
            });
            st.consecLoss = 0;
            mObj.bet = 0;
            mObj.shots = 0;
            if (activeSniper.memKey === 'shared') mObj.lockedRule = null;
            if (activeSniper.memKey === 'under') st.waitNextU = false;
            if (activeSniper.memKey === 'over') st.waitNextO = false;
            activeSniper = null;
          } else if (isCont ? mObj.shots >= cap : activeSniper.batchShots >= def.maxEntries) {
            pushEvent({
              type: 'LOSS',
              strategyId: def.id,
              strategyName: `${def.name} [${activeSniper.rule.toUpperCase()}]`,
              target: def.betTarget,
              bet: activeSniper.bet,
              shot: displayShot,
              maxEntries: cap,
              mult: r
            });
            st.consecLoss++;
            mObj.bet = 0;
            mObj.shots = 0;
            if (activeSniper.memKey === 'shared') mObj.lockedRule = null;
            if (activeSniper.memKey === 'under') st.waitNextU = true;
            if (activeSniper.memKey === 'over') st.waitNextO = true;
            activeSniper = null;
          } else {
            const nextBet = Number((activeSniper.bet * (1 + def.galePct / 100)).toFixed(8));
            if (isCont && activeSniper.batchShots >= def.maxEntries) {
              mObj.bet = nextBet;
              if (def.type === 'dual_drought') {
                if (activeSniper.memKey === 'under') st.waitNextU = true;
                if (activeSniper.memKey === 'over') st.waitNextO = true;
              }
              pushEvent({
                type: 'HOLD',
                strategyId: def.id,
                strategyName: `${def.name} [${activeSniper.rule.toUpperCase()}]`,
                target: def.betTarget,
                bet: nextBet,
                shot: mObj.shots,
                maxEntries: cap,
                mult: r
              });
              activeSniper = null;
            } else {
              activeSniper.bet = nextBet;
              if (def.type === 'xadrez') activeSniper.rule = side === 'U' ? 'under' : 'over';
              if (def.type === 'lagarta') activeSniper.rule = side === 'U' ? 'over' : 'under';
              pushEvent({
                type: 'GALE',
                strategyId: def.id,
                strategyName: `${def.name} [${activeSniper.rule.toUpperCase()}]`,
                target: def.betTarget,
                bet: activeSniper.bet,
                shot: displayShot + 1,
                maxEntries: cap,
                mult: r
              });
            }
          }
        }
      }

      // 2. Atualiza contadores de Xadrez e Lagarta (<50 vs >=50)
      if (lastSide !== null) {
        if (side !== lastSide) {
          altCount++;
          repCount = 1;
        } else {
          repCount++;
          altCount = 1;
        }
      } else {
        altCount = 1;
        repCount = 1;
      }
      lastSide = side;

      // 3. Atualiza secas UNDER e OVER de todas as estratégias
      for (const st of states) {
        const def = st.def;
        if (didWinDiceRoll(r, 'under', def.betTarget)) {
          st.dU = 0;
          st.waitNextU = false;
          if (recoveryMode) {
            recoveryWins++;
            if (recoveryWins >= 2) { recoveryMode = false; recoveryWins = 0; }
          }
        } else {
          st.dU++;
        }

        if (didWinDiceRoll(r, 'over', def.betTarget)) {
          st.dO = 0;
          st.waitNextO = false;
        } else {
          st.dO++;
        }

        if (didWinDiceRoll(r, 'under', def.triggerTarget)) st.tU = 0; else st.tU++;
        if (didWinDiceRoll(r, 'over', def.triggerTarget)) st.tO = 0; else st.tO++;
      }

      // 4. Arma próxima estratégia qualificada caso canal Sniper esteja livre
      if (!activeSniper && !recoveryMode) {
        const candidates = [];
        for (const st of states) {
          const def = st.def;
          if (def.active === false) continue;

          if (def.type === 'subgale_soros') {
            const sg = st.sg;
            let trigRule = null;
            if (sg.lockedSide) {
              if (sg.lockedSide === 'under' && st.dU >= def.threshold) trigRule = 'under';
              else if (sg.lockedSide === 'over' && st.dO >= def.threshold) trigRule = 'over';
            } else if (st.dU >= def.threshold || st.dO >= def.threshold) {
              trigRule = st.dU >= st.dO ? 'under' : 'over';
            }

            if (trigRule) {
              if (sg.baseBet <= 0) sg.baseBet = calcBaseForDef(def, getRefBalance());
              const { capUsd } = getSgThresholds(def, sg.baseBet);
              const rawBet = sg.bet > 0 ? sg.bet : sg.baseBet;
              const startBet = Math.min(capUsd, Math.max(0.00000256, Number(rawBet.toFixed(8))));
              sg.bet = startBet;
              const expProf = startBet * (def.betTarget - 1);
              candidates.push({ st, trigRule, memKey: 'shared', startBet, expProf });
            }
            continue;
          }

          let trigRule = null;
          let memKey = 'shared';

          if (def.type === 'xadrez' && altCount >= def.threshold) {
            trigRule = side === 'U' ? 'under' : 'over';
            memKey = 'shared';
          } else if (def.type === 'lagarta' && repCount >= def.threshold) {
            trigRule = side === 'U' ? 'over' : 'under';
            memKey = 'shared';
          } else if (def.type === 'compression' && st.dU >= def.threshold && st.dO >= def.threshold) {
            trigRule = st.mem.shared.lockedRule || (st.dU >= st.dO ? 'under' : 'over');
            memKey = 'shared';
          } else if (def.type === 'pendulum') {
            const margin = Number(def.extremeMargin || 2.0);
            if (st.dU >= def.threshold && r >= (99.99 - margin)) {
              trigRule = 'under';
              memKey = 'under';
            } else if (st.dO >= def.threshold && r <= margin) {
              trigRule = 'over';
              memKey = 'over';
            }
          } else if (def.type === 'confluence') {
            const minTD = Number(def.minTargetDrought || 0);
            if (st.dU >= minTD && st.tU === def.threshold) {
              trigRule = 'under';
              memKey = 'under';
            } else if (st.dO >= minTD && st.tO === def.threshold) {
              trigRule = 'over';
              memKey = 'over';
            }
          } else if (def.type === 'dual_drought') {
            const gap = Number(def.reentryGap || def.threshold);
            const uReady = (!st.waitNextU && st.dU === def.threshold) || (st.waitNextU && st.dU > def.threshold && (st.dU - def.threshold) % gap === 0);
            const oReady = (!st.waitNextO && st.dO === def.threshold) || (st.waitNextO && st.dO > def.threshold && (st.dO - def.threshold) % gap === 0);
            if (uReady && oReady) {
              if (st.mem.under.bet >= st.mem.over.bet) { trigRule = 'under'; memKey = 'under'; }
              else { trigRule = 'over'; memKey = 'over'; }
            } else if (uReady) {
              trigRule = 'under'; memKey = 'under';
            } else if (oReady) {
              trigRule = 'over'; memKey = 'over';
            }
          }

          if (trigRule) {
            // Trava de lado único nas estratégias backup dual-side
            if (memKey === 'under' && st.mem.over.shots > 0) continue;
            if (memKey === 'over' && st.mem.under.shots > 0) continue;

            const reqL =
              def.condition === 'post_1_loss' ? 1 :
              def.condition === 'post_2_loss' ? 2 :
              def.condition === 'post_3_loss' ? 3 :
              def.condition === 'post_4_loss' ? 4 : 0;
            if (st.consecLoss < reqL) continue;

            const mObj = st.mem[memKey];
            const isCont = def.galeMode === 'continuous';
            const startBet = (isCont && mObj.bet > 0) ? mObj.bet : calcBaseForDef(def, getRefBalance());
            const expProf = startBet * (def.betTarget - 1);
            candidates.push({ st, trigRule, memKey, startBet, expProf });
          }
        }

        if (candidates.length > 0) {
          candidates.sort((a, b) => b.expProf - a.expProf);
          const pick = candidates[0];
          const isSG = pick.st.def.type === 'subgale_soros';
          const mObj = pick.st.mem[pick.memKey];
          if (!isSG) {
            if (mObj.bet === 0) mObj.shots = 0;
            if (pick.st.def.type === 'compression') mObj.lockedRule = pick.trigRule;
          }

          activeSniper = {
            st: pick.st,
            rule: pick.trigRule,
            memKey: pick.memKey,
            batchShots: 0,
            bet: pick.startBet
          };
          memoryDirty = true;

          const isCont = pick.st.def.galeMode === 'continuous';
          const cap = isSG ? pick.st.def.maxEntries : (isCont ? pick.st.def.maxTotalShots : pick.st.def.maxEntries);
          pushEvent({
            type: 'ARM',
            strategyId: pick.st.def.id,
            strategyName: `${pick.st.def.name} [${pick.trigRule.toUpperCase()}]`,
            target: pick.st.def.betTarget,
            bet: pick.startBet,
            shot: isSG ? 1 : (isCont ? mObj.shots + 1 : 1),
            maxEntries: cap
          });
        }
      }

      if (memoryDirty) notifyMemory();
    }
  };
}
