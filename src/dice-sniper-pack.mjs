// Pack Elite Wolfbet DICE v7.0 — 50x OURO VALIDADA NO MOTOR REAL (U+O sep + Soro -25% + Pausa 150t→250r + Stop 40%!)
//   • Validada nos 2 simuladores (fast + prod) em 7 bancos reais disjuntos (2.02M rodadas):
//       PROD: +$18.68 (+12.6%), 7/7 positivas, 0 stops, MaxDD 15.9%!
//       FAST: +$20.06 (+13.5%), 7/7 positivas, 0 stops, MaxDD 15.9%!
//   • 50x Ouro: 50x+ -> Seca>=160r | Lote 30t | Gale +1.3% | Soro -25% | 3W <= 60e | Ov 8x | Pausa 150t→250r | Stop 40% | Bet 0.000225%
//   • Scout mínimo oficial do Dice: 0.00000001 USDT
// A 30x Direto e as 10 estratégias originais do Pack v1.0 continuam salvas abaixo como BACKUP/PAUSADAS (active: false).

export const DICE_PACK_VERSION = 'v7_0_50x_ouro_soro25_p150_250';

export const WOLFBET_DICE_PACK = [
  // ==========================================================================
  // 💎 ATIVA (SÓ 50x DIRETO • MAX DD 1.5% EM 189k / 4.2% EM 300k • L/DD 9.02!)
  // ==========================================================================
  {
    id: 'dc_c2a_30x_direto',
    name: '⏸️ [PAUSADA] 30x Direto (90r → 30t • Gale +2.0% • 3W<=35e • Ov 12x)',
    type: 'shadow_sniper',
    galeMode: 'shadow_sniper',
    useShadow: false,          // Entra direto na seca (sem Sombra virtual!)
    target: 30,
    triggerTarget: 30,
    betTarget: 30,
    threshold: 90,
    maxEntries: 30,            // Máx 30 tiros por lote
    realStartPct: 0.00053,     // 0.00053% da banca (~$0.000265 em $50)
    galePct: 2.0,              // Sub-Gale suave +2.0%
    realTargetWins: 3,         // Reseta com 3 wins próximos (<= 35 tiros) e ciclo > $0
    maxShotsBetweenWins: 35,
    realSoroPct: 0,            // Mantém a bet conquistada até fechar o cluster
    realOverrideMult: 12.0,    // Se bet >= 12x a bet inicial e ciclo > $0 -> reseta na hora!
    maxTotalShots: 0,
    maxCycleLossPct: 0,
    cooldownSpins: 0,
    baseBetFactor: 1.0,
    condition: 'always',
    active: false
  },
  {
    id: 'dc_c2a_50x_direto',
    name: '🥇 50x Ouro (U+O sep • 30t • +1.3% • Soro -25% • Ov 8x • P150→250r • Stop 40%)',
    type: 'shadow_sniper',
    galeMode: 'shadow_sniper',
    useShadow: false,          // Entra direto após 50x+ seguido de 160r limpas
    independentSides: true,    // ACIMA e ABAIXO totalmente separados
    clean160: true,            // Exige 50x+ antes de começar a contar as 160r em cada lado
    target: 50,
    triggerTarget: 50,
    betTarget: 50,
    threshold: 160,
    maxEntries: 30,            // Máx 30 tiros por lote
    realStartPct: 0.000225,    // 0.000225% da banca (~$0.000045 em $20)
    galePct: 1.3,              // Sub-Gale suave +1.3%
    realTargetWins: 3,         // Reseta com 3 wins próximos (<= 60 tiros) e ciclo > $0
    maxShotsBetweenWins: 60,
    realSoroPct: -25,          // Soro negativo -25% nos wins parciais (derruba DD para 15.9%!)
    realOverrideMult: 8.0,     // Se bet >= 8x a bet inicial e ciclo > $0 -> reseta na hora!
    pauseAfterShots: 150,      // Após 150 tiros no ciclo (5 lotes de 30), pausa o lado
    pauseRounds: 250,          // Espera 250r (se bater 50x na pausa, exige nova seca 160r; senão retoma gale!)
    maxTotalShots: 0,
    maxCycleLossPct: 40,       // Stop Reset: perdeu >= 40% da banca do ciclo -> reseta p/ bet inicial!
    cooldownSpins: 0,
    baseBetFactor: 1.0,
    condition: 'always',
    active: true
  },

  // ==========================================================================
  // 📦 BACKUP: PACK v1.0 (MANTIDAS SALVAS E DESATIVADAS)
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

function makeShadowObj(def) {
  const vb = Number(def.virtBase || 0.0008);
  const direct = def.useShadow === false;
  return {
    virtBet: vb,
    virtPnl: 0,
    virtCW: 0,
    virtSinceW: 0,
    inVirtBatch: false,
    vShots: 0,
    vRule: 'under',
    realOn: direct,
    realBet: 0,
    realBase: 0,
    realPnl: 0,
    realShots: 0,
    realWins: 0,
    shotsSinceWin: 0,
    cycleRefBal: 0,
    lockedSide: null,
    cooldownLeft: 0,
    trigs: 0,
    wons: 0,
    stops: 0
  };
}

function makeDiceState(def) {
  const isShadow = def.type === 'shadow_sniper' || def.galeMode === 'shadow_sniper';
  return {
    def: {
      ...def,
      type: def.type || 'dual_drought',
      galeMode: isShadow ? 'shadow_sniper' : (def.galeMode || 'continuous'),
      betTarget: Number(def.betTarget || def.target || 2),
      triggerTarget: Number(def.triggerTarget || def.target || 2),
      maxEntries: Number(def.maxEntries || 5),
      maxTotalShots: def.maxTotalShots !== undefined ? Number(def.maxTotalShots) : Number(def.maxEntries || 5),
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
    sh: makeShadowObj(def),
    dual: {
      under: { seen50: false, dry: 0, inBatch: false, batchShots: 0, sp: 0, paused: false, pauseLeft: 0, waitFresh: false, cPnl: 0, cShots: 0, cw: 0, sW: 0, base: 0, cur: 0, wons: 0, stops: 0 },
      over: { seen50: false, dry: 0, inBatch: false, batchShots: 0, sp: 0, paused: false, pauseLeft: 0, waitFresh: false, cPnl: 0, cShots: 0, cw: 0, sW: 0, base: 0, cur: 0, wons: 0, stops: 0 }
    }
  };
}

const MIN_DICE_BET = 0.00000001;

export function createDiceSniperEngine(initialBaseBet, initialStrategies, initialSniperBaseBet, onEvent, onMemoryChange) {
  let baseBet = Number(initialBaseBet) || MIN_DICE_BET;
  let sniperBaseBet = Number(initialSniperBaseBet) || 0.0005;
  let states = (Array.isArray(initialStrategies) && initialStrategies.length > 0 ? initialStrategies : WOLFBET_DICE_PACK).map(makeDiceState);

  let altCount = 0;
  let repCount = 0;
  let lastSide = null;
  let liveBalance = 0;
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

  function calcBaseForDef(def, bal) {
    const b = Number(bal || liveBalance || 0);
    if (Number(def.bankrollPct) > 0 && b > 0) {
      const raw = b * (Number(def.bankrollPct) / 100);
      return Math.max(MIN_DICE_BET, Number(raw.toFixed(6)));
    }
    return Math.max(MIN_DICE_BET, Number((sniperBaseBet * (def.baseBetFactor || 1)).toFixed(8)));
  }

  function calcShadowRealBase(def) {
    const b = Number(liveBalance || 0);
    const pct = Number(def.realStartPct || 0.005);
    if (b > 0) {
      return Math.max(MIN_DICE_BET, Number((b * (pct / 100)).toFixed(8)));
    }
    return Math.max(MIN_DICE_BET, Number((sniperBaseBet * (def.baseBetFactor || 1)).toFixed(8)));
  }

  function resetShadowCycle(st, isStopLoss = false) {
    const vb = Number(st.def.virtBase || 0.0008);
    const direct = st.def.useShadow === false;
    st.sh.virtBet = vb;
    st.sh.virtPnl = 0;
    st.sh.virtCW = 0;
    st.sh.virtSinceW = 0;
    st.sh.inVirtBatch = false;
    st.sh.vShots = 0;
    st.sh.realOn = direct;
    st.sh.realBet = 0;
    st.sh.realBase = 0;
    st.sh.realPnl = 0;
    st.sh.realShots = 0;
    st.sh.realWins = 0;
    st.sh.shotsSinceWin = 0;
    st.sh.cycleRefBal = 0;
    st.sh.lockedSide = null;
    // Deu perca (Stop Loss): deixa a estratégia de lado descansando por cooldownSpins giros!
    st.sh.cooldownLeft = isStopLoss ? Number(st.def.cooldownSpins || 60) : 0;
    if (st.dual) {
      for (const side of ['under', 'over']) {
        st.dual[side].inBatch = false;
        st.dual[side].batchShots = 0;
        st.dual[side].sp = 0;
        st.dual[side].paused = false;
        st.dual[side].pauseLeft = 0;
        st.dual[side].waitFresh = false;
        st.dual[side].cPnl = 0;
        st.dual[side].cShots = 0;
        st.dual[side].cw = 0;
        st.dual[side].sW = 0;
        st.dual[side].base = 0;
        st.dual[side].cur = 0;
        if (isStopLoss) {
          st.dual[side].seen50 = false;
          st.dual[side].dry = 0;
        }
      }
    }
  }

  function getProgressMetric(st) {
    const d = st.def;
    if (d.type === 'xadrez') return altCount;
    if (d.type === 'lagarta') return repCount;
    if (d.type === 'compression') return Math.min(st.dU, st.dO);
    if (d.type === 'confluence') return Math.max(st.tU, st.tO);
    if (d.type === 'shadow_sniper' && st.sh.lockedSide) {
      return st.sh.lockedSide === 'under' ? st.dU : st.dO;
    }
    return Math.max(st.dU, st.dO);
  }

  function getTotalContShots(st) {
    if (st.def.independentSides && st.dual) {
      return Math.max(st.dual.under.cShots, st.dual.over.cShots);
    }
    if (st.def.type === 'shadow_sniper') return st.sh.realShots;
    return Math.max(st.mem.under.shots, st.mem.over.shots, st.mem.shared.shots);
  }

  function getMaxContBet(st) {
    if (st.def.independentSides && st.dual) {
      return Math.max(st.dual.under.cur, st.dual.over.cur);
    }
    if (st.def.type === 'shadow_sniper') return st.sh.realOn ? st.sh.realBet : 0;
    return Math.max(st.mem.under.bet, st.mem.over.bet, st.mem.shared.bet);
  }

  function exportMemoryObj() {
    const out = { _global: { altCount, repCount, lastSide } };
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
        sh: { ...st.sh },
        dual: st.dual ? { under: { ...st.dual.under }, over: { ...st.dual.over } } : undefined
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
      if (Number(bal) > 0) liveBalance = Number(bal);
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
          if (def.independentSides && st.dual) {
            if (didWinDiceRoll(r, 'under', def.betTarget)) { st.dual.under.dry = 0; st.dual.under.seen50 = true; }
            else { st.dual.under.dry++; }
            if (didWinDiceRoll(r, 'over', def.betTarget)) { st.dual.over.dry = 0; st.dual.over.seen50 = true; }
            else { st.dual.over.dry++; }
          }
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
        if (m.sh && typeof m.sh === 'object') {
          Object.assign(st.sh, {
            virtBet: Number(m.sh.virtBet || st.def.virtBase || 0.0008),
            virtPnl: Number(m.sh.virtPnl || 0),
            virtCW: Number(m.sh.virtCW || 0),
            virtSinceW: Number(m.sh.virtSinceW || 0),
            inVirtBatch: Boolean(m.sh.inVirtBatch),
            vShots: Number(m.sh.vShots || 0),
            vRule: m.sh.vRule === 'over' ? 'over' : 'under',
            realOn: Boolean(m.sh.realOn),
            realBet: Number(m.sh.realBet || 0),
            realBase: Number(m.sh.realBase || 0),
            realPnl: Number(m.sh.realPnl || 0),
            realShots: Number(m.sh.realShots || 0),
            realWins: Number(m.sh.realWins || 0),
            shotsSinceWin: Number(m.sh.shotsSinceWin || 0),
            cycleRefBal: Number(m.sh.cycleRefBal || 0),
            lockedSide: (m.sh.lockedSide === 'under' || m.sh.lockedSide === 'over') ? m.sh.lockedSide : null,
            cooldownLeft: Number(m.sh.cooldownLeft || 0),
            trigs: Number(m.sh.trigs || 0),
            wons: Number(m.sh.wons || 0),
            stops: Number(m.sh.stops || 0)
          });
        }
        if (m.dual && typeof m.dual === 'object' && st.dual) {
          for (const side of ['under', 'over']) {
            if (m.dual[side] && typeof m.dual[side] === 'object') {
              Object.assign(st.dual[side], {
                seen50: Boolean(m.dual[side].seen50),
                dry: Number(m.dual[side].dry || 0),
                inBatch: Boolean(m.dual[side].inBatch),
                batchShots: Number(m.dual[side].batchShots || 0),
                sp: Number(m.dual[side].sp || 0),
                paused: Boolean(m.dual[side].paused),
                pauseLeft: Number(m.dual[side].pauseLeft || 0),
                waitFresh: Boolean(m.dual[side].waitFresh),
                cPnl: Number(m.dual[side].cPnl || 0),
                cShots: Number(m.dual[side].cShots || 0),
                cw: Number(m.dual[side].cw || 0),
                sW: Number(m.dual[side].sW || 0),
                base: Number(m.dual[side].base || 0),
                cur: Number(m.dual[side].cur || 0),
                wons: Number(m.dual[side].wons || 0),
                stops: Number(m.dual[side].stops || 0)
              });
            }
          }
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
          st.sh = prev.sh;
          if (prev.dual) st.dual = prev.dual;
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
              shot: activeSniper.st.def.type === 'shadow_sniper'
                ? activeSniper.st.sh.realShots + 1
                : activeSniper.st.def.galeMode === 'continuous'
                  ? activeSniper.st.mem[activeSniper.memKey].shots + 1
                  : activeSniper.batchShots + 1,
              maxEntries: activeSniper.st.def.type === 'shadow_sniper'
                ? activeSniper.st.def.maxTotalShots
                : activeSniper.st.def.galeMode === 'continuous'
                  ? activeSniper.st.def.maxTotalShots
                  : activeSniper.st.def.maxEntries,
              batchShot: activeSniper.batchShots + 1,
              batchMax: activeSniper.st.def.maxEntries,
              bet: activeSniper.bet
            }
          : null,
        states: states.map(s => {
          const isSh = s.def.type === 'shadow_sniper';
          const refB = s.sh.cycleRefBal > 0 ? s.sh.cycleRefBal : liveBalance;
          const lossPct = Number(s.def.maxCycleLossPct ?? 0);
          const stopUsd = isSh && refB > 0 && lossPct > 0 ? refB * (lossPct / 100) : 0;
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
            shVirtBet: isSh ? s.sh.virtBet : undefined,
            shTrigBet: isSh ? Number(s.def.triggerVirtBet || 0.05) : undefined,
            shRealOn: isSh ? s.sh.realOn : undefined,
            shRealPnl: isSh ? s.sh.realPnl : undefined,
            shStopUsd: isSh ? stopUsd : undefined,
            shWons: isSh ? s.sh.wons : undefined,
            shStops: isSh ? s.sh.stops : undefined,
            shCooldown: isSh ? s.sh.cooldownLeft : undefined,
            shLockedSide: isSh ? s.sh.lockedSide : undefined,
            dual: s.def.independentSides && s.dual
              ? {
                  under: { ...s.dual.under },
                  over: { ...s.dual.over }
                }
              : undefined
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
        resetShadowCycle(st, false);
      }
      activeSniper = null;
      notifyMemory();
    },
    enterRecovery() {
      // GARANTE RESET TOTAL de todas as apostas reais e internas ao entrar em Stop Loss Global!
      for (const st of states) {
        st.mem.under = { bet: 0, shots: 0 };
        st.mem.over = { bet: 0, shots: 0 };
        st.mem.shared = { bet: 0, shots: 0, lockedRule: null };
        resetShadowCycle(st, true);
      }
      recoveryMode = true;
      recoveryWins = 0;
      activeSniper = null;
      notifyMemory();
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
      if (Number(currentBalance) > 0) liveBalance = Number(currentBalance);
      const r = Number(roll);
      const side = r < 50 ? 'U' : 'O';
      let memoryDirty = false;
      let handledRealStratId = null;

      // 1. Avalia tiro REAL ativo no canal
      if (activeSniper) {
        const { st } = activeSniper;
        const def = st.def;
        memoryDirty = true;

        if (def.type === 'shadow_sniper' && def.independentSides && st.dual) {
          handledRealStratId = def.id;
          const activeRule = activeSniper.rule;
          const otherRule = activeRule === 'under' ? 'over' : 'under';
          const Q = exactDiceMultFor(def.betTarget);
          const mf = 1 + Number(def.galePct || 1.2) / 100;
          const sf = 1 + Number(def.realSoroPct ?? 0) / 100;
          const targetW = Number(def.realTargetWins || 3);
          const maxBetween = Number(def.maxShotsBetweenWins || 60);
          const ovMult = Number(def.realOverrideMult || 25.0);
          const pauseAfter = Number(def.pauseAfterShots || 0);
          const pauseR = Number(def.pauseRounds || 0);
          const maxShots = Number(def.maxTotalShots || 0);

          // 1a. Processa o lado REAL ativo
          const ds = st.dual[activeRule];
          const stake = activeSniper.bet;
          const won = didWinDiceRoll(r, activeRule, def.betTarget);
          const prof = Number.isFinite(Number(realProfit))
            ? Number(realProfit)
            : (won ? stake * (Q - 1) : -stake);

          ds.batchShots++;
          ds.sp = (ds.sp || 0) + 1;
          ds.cShots++;
          ds.cPnl += prof;
          activeSniper.batchShots = ds.batchShots;

          if (won) {
            if (maxBetween > 0) {
              if (ds.cw === 0 || ds.sW <= maxBetween) ds.cw++;
              else ds.cw = 1;
              ds.sW = 0;
            } else {
              ds.cw++;
            }
            ds.dry = 0;
            ds.seen50 = true;
            // Soro negativo (ex.: -20% reduz a bet após win parcial, nunca abaixo da base do ciclo)
            const nextWinBet = Number((stake * sf).toFixed(8));
            ds.cur = Math.max(ds.base > 0 ? ds.base : MIN_DICE_BET, nextWinBet);
          } else {
            ds.sW++;
            if (maxBetween > 0 && ds.sW > maxBetween) ds.cw = 0;
            ds.cur = Math.max(MIN_DICE_BET, Number((stake * mf).toFixed(8)));
            ds.dry++;
          }

          const hitCluster = ds.cw >= targetW && ds.cPnl > 0;
          const hitOverride = ovMult > 0 && ds.base > 0 && stake >= ds.base * ovMult && ds.cPnl > 0;
          const lossPct = Number(def.maxCycleLossPct ?? 0);
          const refBalStop = Math.max(1, liveBalance + Math.max(0, -ds.cPnl));
          const hitDollarStop = !won && lossPct > 0 && ds.cPnl <= -(refBalStop * (lossPct / 100));

          if (hitCluster || hitOverride) {
            const closedPnl = ds.cPnl;
            ds.wons++;
            pushEvent({
              type: 'WIN',
              strategyId: def.id,
              strategyName: `${def.name} [${activeRule.toUpperCase()} • +$${closedPnl.toFixed(4)}]`,
              target: def.betTarget,
              bet: stake,
              shot: ds.cShots,
              maxEntries: maxShots,
              mult: r
            });
            ds.inBatch = false;
            ds.batchShots = 0;
            ds.sp = 0;
            ds.paused = false;
            ds.pauseLeft = 0;
            ds.waitFresh = false;
            ds.cPnl = 0;
            ds.cShots = 0;
            ds.cw = 0;
            ds.sW = 0;
            ds.base = 0;
            ds.cur = 0;
            activeSniper = null;
          } else if (hitDollarStop) {
            const acceptedLoss = ds.cPnl;
            ds.stops = (ds.stops || 0) + 1;
            st.sh.stops = (st.sh.stops || 0) + 1;
            pushEvent({
              type: 'LOSS',
              strategyId: def.id,
              strategyName: `${def.name} [${activeRule.toUpperCase()} • STOP RESET 🛡️ -$${Math.abs(acceptedLoss).toFixed(4)}]`,
              target: def.betTarget,
              bet: stake,
              shot: ds.cShots,
              maxEntries: maxShots,
              mult: r
            });
            ds.inBatch = false;
            ds.batchShots = 0;
            ds.sp = 0;
            ds.paused = false;
            ds.pauseLeft = 0;
            ds.waitFresh = false;
            ds.cPnl = 0;
            ds.cShots = 0;
            ds.cw = 0;
            ds.sW = 0;
            ds.base = 0;
            ds.cur = 0;
            activeSniper = null;
          } else if (pauseAfter > 0 && ds.sp >= pauseAfter) {
            pushEvent({
              type: 'HOLD',
              strategyId: def.id,
              strategyName: `${def.name} [${activeRule.toUpperCase()} • PAUSA ${pauseR}r @ ${ds.cShots}t]`,
              target: def.betTarget,
              bet: ds.cur,
              shot: ds.cShots,
              maxEntries: maxShots,
              mult: r
            });
            ds.inBatch = false;
            ds.batchShots = 0;
            ds.sp = 0;
            ds.paused = true;
            ds.pauseLeft = pauseR;
            ds.waitFresh = false;
            activeSniper = null;
          } else if (ds.batchShots >= def.maxEntries) {
            pushEvent({
              type: 'HOLD',
              strategyId: def.id,
              strategyName: `${def.name} [${activeRule.toUpperCase()}]`,
              target: def.betTarget,
              bet: ds.cur,
              shot: ds.cShots,
              maxEntries: maxShots,
              mult: r
            });
            ds.inBatch = false;
            ds.batchShots = 0;
            activeSniper = null;
          } else {
            activeSniper.bet = ds.cur;
            pushEvent({
              type: won ? 'WIN' : 'GALE',
              strategyId: def.id,
              strategyName: `${def.name} [${activeRule.toUpperCase()}${won ? ` • ${ds.cw}/${targetW}W` : ''}]`,
              target: def.betTarget,
              bet: ds.cur,
              shot: ds.cShots + 1,
              maxEntries: maxShots,
              mult: r
            });
          }

          // 1b. Processa o OUTRO lado (totalmente separado — se em pausa, conta pausa; senão acompanha seca!)
          const os = st.dual[otherRule];
          const wonOther = didWinDiceRoll(r, otherRule, def.betTarget);
          if (wonOther) {
            os.dry = 0;
            os.seen50 = true;
            if (os.paused && !os.waitFresh) os.waitFresh = true;
          } else {
            os.dry++;
          }
          if (os.paused && !os.waitFresh) {
            os.pauseLeft = Math.max(0, (os.pauseLeft || 0) - 1);
            if (os.pauseLeft <= 0) {
              os.paused = false;
              os.inBatch = true;
              os.batchShots = 0;
              os.sp = 0;
            }
          } else if (os.paused && os.waitFresh) {
            const readyOther = def.clean160 ? (os.seen50 && os.dry >= def.threshold) : (os.dry >= def.threshold);
            if (readyOther) {
              os.paused = false;
              os.waitFresh = false;
              os.inBatch = true;
              os.batchShots = 0;
              os.sp = 0;
            }
          } else if (os.inBatch && !pauseAfter) {
            os.batchShots++;
            os.cShots++;
            if (wonOther) {
              os.cPnl += os.cur * (Q - 1);
              if (maxBetween > 0) {
                if (os.cw === 0 || os.sW <= maxBetween) os.cw++;
                else os.cw = 1;
                os.sW = 0;
              } else {
                os.cw++;
              }
              const oNext = Number((os.cur * sf).toFixed(8));
              os.cur = Math.max(os.base > 0 ? os.base : MIN_DICE_BET, oNext);
            } else {
              os.cPnl -= os.cur;
              os.sW++;
              if (maxBetween > 0 && os.sW > maxBetween) os.cw = 0;
              os.cur = Math.max(MIN_DICE_BET, Number((os.cur * mf).toFixed(8)));
            }
            const oClose = (os.cw >= targetW && os.cPnl > 0) || (ovMult > 0 && os.base > 0 && os.cur >= os.base * ovMult && os.cPnl > 0);
            if (oClose) {
              os.inBatch = false; os.batchShots = 0; os.cPnl = 0; os.cShots = 0; os.cw = 0; os.sW = 0; os.base = 0; os.cur = 0;
            } else if (os.batchShots >= def.maxEntries) {
              os.inBatch = false; os.batchShots = 0;
            }
          }

          st.sh.realShots = Math.max(st.dual.under.cShots, st.dual.over.cShots);
          st.sh.realBet = Math.max(st.dual.under.cur, st.dual.over.cur);
          st.sh.realPnl = st.dual.under.cPnl + st.dual.over.cPnl;
          st.sh.wons = st.dual.under.wons + st.dual.over.wons;
          st.sh.lockedSide = activeSniper ? activeSniper.rule : (st.dual.under.inBatch ? 'under' : (st.dual.over.inBatch ? 'over' : null));
        } else if (def.type === 'shadow_sniper') {
          handledRealStratId = def.id;
          const sh = st.sh;
          const stake = activeSniper.bet;
          const Q = exactDiceMultFor(def.betTarget);
          const won = didWinDiceRoll(r, activeSniper.rule, def.betTarget);
          const prof = Number.isFinite(Number(realProfit))
            ? Number(realProfit)
            : (won ? stake * (Q - 1) : -stake);

          activeSniper.batchShots++;
          sh.realShots++;
          sh.realPnl += prof;

          const refB = sh.cycleRefBal > 0 ? sh.cycleRefBal : Math.max(1, liveBalance);
          const lossPct = Number(def.maxCycleLossPct ?? 0);
          const maxLossUsd = lossPct > 0 ? refB * (lossPct / 100) : 0;
          const maxShots = Number(def.maxTotalShots ?? 0);

          if (won) {
            const maxBetween = Number(def.maxShotsBetweenWins || 0);
            if (maxBetween > 0) {
              if (sh.realWins === 0 || sh.shotsSinceWin <= maxBetween) sh.realWins++;
              else sh.realWins = 1;
              sh.shotsSinceWin = 0;
            } else {
              sh.realWins++;
            }
            const targetW = Number(def.realTargetWins || 1);
            const ovMult = Number(def.realOverrideMult || 2.5);
            const hitOverride = ovMult > 0 && stake >= sh.realBase * ovMult && sh.realPnl > 0;

            if ((sh.realWins >= targetW && sh.realPnl > 0) || hitOverride) {
              const closedPnl = sh.realPnl;
              sh.wons++;
              pushEvent({
                type: 'WIN',
                strategyId: def.id,
                strategyName: `${def.name} [${activeSniper.rule.toUpperCase()} • +$${closedPnl.toFixed(4)}]`,
                target: def.betTarget,
                bet: stake,
                shot: sh.realShots,
                maxEntries: maxShots,
                mult: r
              });
              resetShadowCycle(st, false);
              activeSniper = null;
            } else {
              const soroPct = Number(def.realSoroPct ?? -20);
              const nextBet = Math.max(sh.realBase, Number((stake * (1 + soroPct / 100)).toFixed(8)));
              sh.realBet = nextBet;
              pushEvent({
                type: 'WIN',
                strategyId: def.id,
                strategyName: `${def.name} [${activeSniper.rule.toUpperCase()} • SORO ${sh.realWins}/${targetW}W]`,
                target: def.betTarget,
                bet: stake,
                shot: sh.realShots,
                maxEntries: maxShots,
                mult: r
              });
              if (activeSniper.batchShots >= def.maxEntries) {
                activeSniper = null;
              } else {
                activeSniper.bet = nextBet;
              }
            }
          } else {
            // DERROTA NO MODO REAL -> CHECA STOP APENAS SE ESTIVER ATIVO (> 0)
            const maxBetween = Number(def.maxShotsBetweenWins || 0);
            if (maxBetween > 0) {
              sh.shotsSinceWin++;
              if (sh.shotsSinceWin > maxBetween) sh.realWins = 0;
            }
            const nextBet = Number((stake * (1 + Number(def.galePct || 10) / 100)).toFixed(8));
            const hitShotStop = maxShots > 0 && sh.realShots >= maxShots;
            const hitDollarStop = maxLossUsd > 0 && sh.realPnl <= -maxLossUsd;

            if (hitShotStop || hitDollarStop) {
              const acceptedLoss = sh.realPnl;
              sh.stops++;
              st.consecLoss++;
              pushEvent({
                type: 'LOSS',
                strategyId: def.id,
                strategyName: `${def.name} [STOP RESET 🛡️ ${acceptedLoss.toFixed(4)} • Descanso ${def.cooldownSpins || 60}r]`,
                target: def.betTarget,
                bet: stake,
                shot: sh.realShots,
                maxEntries: maxShots,
                mult: r
              });
              // Aceita a perda pequena, zera totalmente e deixa a estratégia de lado por cooldownSpins!
              resetShadowCycle(st, true);
              activeSniper = null;
            } else {
              sh.realBet = nextBet;
              sh.lockedSide = activeSniper.rule;
              if (activeSniper.batchShots >= def.maxEntries) {
                pushEvent({
                  type: 'HOLD',
                  strategyId: def.id,
                  strategyName: `${def.name} [${activeSniper.rule.toUpperCase()}]`,
                  target: def.betTarget,
                  bet: nextBet,
                  shot: sh.realShots,
                  maxEntries: maxShots,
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
                  shot: sh.realShots + 1,
                  maxEntries: maxShots,
                  mult: r
                });
              }
            }
          }
        } else {
          // MOTOR BACKUP LEGADO (Pack v1.0)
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

      // 2. Processa o MODO SOMBRA INTERNO (apenas estratégias com useShadow !== false!)
      for (const st of states) {
        const def = st.def;
        if (def.active === false || def.type !== 'shadow_sniper' || def.useShadow === false) continue;
        if (def.id === handledRealStratId || st.sh.realOn) continue;

        if (st.sh.cooldownLeft > 0) {
          st.sh.cooldownLeft--;
          continue;
        }

        if (st.sh.inVirtBatch) {
          memoryDirty = true;
          st.sh.vShots++;
          const Q = exactDiceMultFor(def.betTarget);
          const won = didWinDiceRoll(r, st.sh.vRule, def.betTarget);
          st.sh.virtPnl += won ? st.sh.virtBet * (Q - 1) : -st.sh.virtBet;

          const vWin = Number(def.virtWindow || 8);
          const vTargW = Number(def.virtTargetW || 3);
          const vBase = Number(def.virtBase || 0.0008);

          if (won) {
            if (st.sh.virtCW === 0 || st.sh.virtSinceW <= vWin) st.sh.virtCW++;
            else st.sh.virtCW = 1;
            st.sh.virtSinceW = 0;

            if ((st.sh.virtBet >= 0.12 && st.sh.virtPnl > 0) || (st.sh.virtCW >= vTargW && st.sh.virtPnl > 0)) {
              resetShadowCycle(st, false);
            } else {
              st.sh.virtBet = Math.max(vBase, st.sh.virtBet * 0.75);
              if (st.sh.vShots >= def.maxEntries) st.sh.inVirtBatch = false;
            }
          } else {
            st.sh.virtSinceW++;
            if (st.sh.virtSinceW > vWin) st.sh.virtCW = 0;
            st.sh.virtBet = st.sh.virtBet * (1 + Number(def.virtGalePct || 10) / 100);
            if (st.sh.virtPnl < 0) st.sh.lockedSide = st.sh.vRule;

            // ATINGIU O GATILHO INTERNO -> ATIVA ENTRADA EM VALOR REAL!
            if (st.sh.virtBet >= Number(def.triggerVirtBet || 0.05)) {
              st.sh.realOn = true;
              st.sh.trigs++;
              st.sh.cycleRefBal = Math.max(0.01, liveBalance);
              st.sh.realBase = calcShadowRealBase(def);
              st.sh.realBet = st.sh.realBase;
              st.sh.realPnl = 0;
              st.sh.realShots = 0;
              st.sh.realWins = 0;
              st.sh.inVirtBatch = false;
            } else if (st.sh.vShots >= def.maxEntries) {
              st.sh.inVirtBatch = false;
            }
          }
        }
      }

      // 3. Atualiza contadores de Xadrez e Lagarta (<50 vs >=50)
      if (lastSide !== null) {
        if (side !== lastSide) { altCount++; repCount = 1; }
        else { repCount++; altCount = 1; }
      } else {
        altCount = 1; repCount = 1;
      }
      lastSide = side;

      // 4. Atualiza secas UNDER e OVER de todas as estratégias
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

        // Estratégia independentSides: cada lado (UNDER e OVER) evolui separado (com suporte a pausa@150t→250r + soro negativo!)
        if (def.independentSides && st.dual && handledRealStratId !== def.id) {
          const Q = exactDiceMultFor(def.betTarget);
          const mf = 1 + Number(def.galePct || 1.2) / 100;
          const sf = 1 + Number(def.realSoroPct ?? 0) / 100;
          const targetW = Number(def.realTargetWins || 3);
          const maxBetween = Number(def.maxShotsBetweenWins || 60);
          const ovMult = Number(def.realOverrideMult || 25.0);
          const pauseAfter = Number(def.pauseAfterShots || 0);
          for (const side of ['under', 'over']) {
            const ds = st.dual[side];
            const wonSide = didWinDiceRoll(r, side, def.betTarget);
            if (wonSide) {
              ds.dry = 0;
              ds.seen50 = true;
              if (ds.paused && !ds.waitFresh) ds.waitFresh = true;
            } else {
              ds.dry++;
            }
            if (ds.paused) {
              if (!ds.waitFresh) {
                ds.pauseLeft = Math.max(0, (ds.pauseLeft || 0) - 1);
                if (ds.pauseLeft <= 0) {
                  ds.paused = false;
                  ds.inBatch = true;
                  ds.batchShots = 0;
                  ds.sp = 0;
                  memoryDirty = true;
                }
              } else {
                const readySide = def.clean160 ? (ds.seen50 && ds.dry >= def.threshold) : (ds.dry >= def.threshold);
                if (readySide) {
                  ds.paused = false;
                  ds.waitFresh = false;
                  ds.inBatch = true;
                  ds.batchShots = 0;
                  ds.sp = 0;
                  memoryDirty = true;
                }
              }
            } else if (ds.inBatch && !pauseAfter) {
              ds.batchShots++;
              ds.cShots++;
              if (wonSide) {
                ds.cPnl += ds.cur * (Q - 1);
                if (maxBetween > 0) {
                  if (ds.cw === 0 || ds.sW <= maxBetween) ds.cw++;
                  else ds.cw = 1;
                  ds.sW = 0;
                } else {
                  ds.cw++;
                }
                const sNext = Number((ds.cur * sf).toFixed(8));
                ds.cur = Math.max(ds.base > 0 ? ds.base : MIN_DICE_BET, sNext);
              } else {
                ds.cPnl -= ds.cur;
                ds.sW++;
                if (maxBetween > 0 && ds.sW > maxBetween) ds.cw = 0;
                ds.cur = Math.max(MIN_DICE_BET, Number((ds.cur * mf).toFixed(8)));
              }
              const sClose = (ds.cw >= targetW && ds.cPnl > 0) || (ovMult > 0 && ds.base > 0 && ds.cur >= ds.base * ovMult && ds.cPnl > 0);
              if (sClose) {
                ds.inBatch = false; ds.batchShots = 0; ds.cPnl = 0; ds.cShots = 0; ds.cw = 0; ds.sW = 0; ds.base = 0; ds.cur = 0;
              } else if (ds.batchShots >= def.maxEntries) {
                ds.inBatch = false; ds.batchShots = 0;
              }
            }
          }
          // Dispara novo lote limpo (exige 50x+ seguido de 160r < 50x naquele lado, se não estiver pausado!)
          for (const side of ['under', 'over']) {
            const ds = st.dual[side];
            const ready = def.clean160 ? (ds.seen50 && ds.dry >= def.threshold) : (ds.dry >= def.threshold);
            if (!ds.paused && !ds.inBatch && ready) {
              ds.inBatch = true;
              ds.batchShots = 0;
              if (ds.cShots === 0) {
                ds.base = calcShadowRealBase(def);
                ds.cur = ds.base;
                ds.sp = 0;
              }
              memoryDirty = true;
            }
          }
          st.sh.realShots = Math.max(st.dual.under.cShots, st.dual.over.cShots);
          st.sh.realBet = Math.max(st.dual.under.cur, st.dual.over.cur);
          st.sh.realPnl = st.dual.under.cPnl + st.dual.over.cPnl;
          st.sh.lockedSide = st.dual.under.inBatch ? 'under' : (st.dual.over.inBatch ? 'over' : null);
        } else if (def.independentSides && st.dual) {
          for (const side of ['under', 'over']) {
            const ds = st.dual[side];
            const ready = def.clean160 ? (ds.seen50 && ds.dry >= def.threshold) : (ds.dry >= def.threshold);
            if (!ds.paused && !ds.inBatch && ready) {
              ds.inBatch = true;
              ds.batchShots = 0;
              if (ds.cShots === 0) {
                ds.base = calcShadowRealBase(def);
                ds.cur = ds.base;
                ds.sp = 0;
              }
              memoryDirty = true;
            }
          }
        }
      }

      // 5. Arma próximos lotes virtuais (apenas estratégias com useShadow !== false!)
      for (const st of states) {
        const def = st.def;
        if (def.active === false || def.type !== 'shadow_sniper' || def.useShadow === false) continue;
        if (st.sh.realOn || st.sh.inVirtBatch || st.sh.cooldownLeft > 0) continue;

        let rule = null;
        if (st.sh.lockedSide) {
          if (st.sh.lockedSide === 'under' && st.dU >= def.threshold) rule = 'under';
          else if (st.sh.lockedSide === 'over' && st.dO >= def.threshold) rule = 'over';
        } else if (st.dU >= def.threshold || st.dO >= def.threshold) {
          rule = st.dU >= st.dO ? 'under' : 'over';
        }
        if (rule) {
          st.sh.inVirtBatch = true;
          st.sh.vShots = 0;
          st.sh.vRule = rule;
          memoryDirty = true;
        }
      }

      // 6. Arma próxima estratégia REAL no canal caso esteja livre
      if (!activeSniper && !recoveryMode) {
        const candidates = [];
        for (const st of states) {
          const def = st.def;
          if (def.active === false) continue;

          if (def.type === 'shadow_sniper' && def.independentSides && st.dual) {
            const uReady = st.dual.under.inBatch;
            const oReady = st.dual.over.inBatch;
            if (uReady || oReady) {
              let trigRule = null;
              if (uReady && !oReady) trigRule = 'under';
              else if (oReady && !uReady) trigRule = 'over';
              else trigRule = st.dual.under.cShots >= st.dual.over.cShots ? 'under' : 'over';
              const ds = st.dual[trigRule];
              if (ds.base <= 0) ds.base = calcShadowRealBase(def);
              if (ds.cur <= 0) ds.cur = ds.base;
              const startBet = ds.cur;
              const expProf = startBet * (def.betTarget - 1);
              candidates.push({ st, trigRule, memKey: 'shared', startBet, expProf });
            }
            continue;
          }

          if (def.type === 'shadow_sniper') {
            if (!st.sh.realOn) continue;
            let trigRule = null;
            if (st.sh.lockedSide) {
              if (st.sh.lockedSide === 'under' && st.dU >= def.threshold) trigRule = 'under';
              else if (st.sh.lockedSide === 'over' && st.dO >= def.threshold) trigRule = 'over';
            } else if (st.dU >= def.threshold || st.dO >= def.threshold) {
              trigRule = st.dU >= st.dO ? 'under' : 'over';
            }
            if (trigRule) {
              if (st.sh.realBase <= 0) st.sh.realBase = calcShadowRealBase(def);
              const startBet = st.sh.realBet > 0 ? st.sh.realBet : st.sh.realBase;
              st.sh.realBet = startBet;
              const expProf = startBet * (def.betTarget - 1);
              candidates.push({ st, trigRule, memKey: 'shared', startBet, expProf });
            }
            continue;
          }

          let trigRule = null;
          let memKey = 'shared';

          if (def.type === 'xadrez' && altCount >= def.threshold) {
            trigRule = side === 'U' ? 'under' : 'over';
          } else if (def.type === 'lagarta' && repCount >= def.threshold) {
            trigRule = side === 'U' ? 'over' : 'under';
          } else if (def.type === 'compression' && st.dU >= def.threshold && st.dO >= def.threshold) {
            trigRule = st.mem.shared.lockedRule || (st.dU >= st.dO ? 'under' : 'over');
          } else if (def.type === 'pendulum') {
            const margin = Number(def.extremeMargin || 2.0);
            if (st.dU >= def.threshold && r >= (99.99 - margin)) { trigRule = 'under'; memKey = 'under'; }
            else if (st.dO >= def.threshold && r <= margin) { trigRule = 'over'; memKey = 'over'; }
          } else if (def.type === 'confluence') {
            const minTD = Number(def.minTargetDrought || 0);
            if (st.dU >= minTD && st.tU === def.threshold) { trigRule = 'under'; memKey = 'under'; }
            else if (st.dO >= minTD && st.tO === def.threshold) { trigRule = 'over'; memKey = 'over'; }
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
            const startBet = (isCont && mObj.bet > 0) ? mObj.bet : calcBaseForDef(def, liveBalance);
            const expProf = startBet * (def.betTarget - 1);
            candidates.push({ st, trigRule, memKey, startBet, expProf });
          }
        }

        if (candidates.length > 0) {
          candidates.sort((a, b) => b.expProf - a.expProf);
          const pick = candidates[0];
          const isSh = pick.st.def.type === 'shadow_sniper';
          const mObj = pick.st.mem[pick.memKey];
          if (!isSh) {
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
          const cap = isSh ? pick.st.def.maxTotalShots : (isCont ? pick.st.def.maxTotalShots : pick.st.def.maxEntries);
          pushEvent({
            type: 'ARM',
            strategyId: pick.st.def.id,
            strategyName: `${pick.st.def.name} [${pick.trigRule.toUpperCase()}]`,
            target: pick.st.def.betTarget,
            bet: pick.startBet,
            shot: isSh ? pick.st.sh.realShots + 1 : (isCont ? mObj.shots + 1 : 1),
            maxEntries: cap
          });
        }
      }

      if (memoryDirty) notifyMemory();
    }
  };
}
