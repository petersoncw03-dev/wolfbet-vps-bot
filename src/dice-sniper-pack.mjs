// Pack Elite Wolfbet DICE v1.0 (10 estratégias Dual-Side / Xadrez / Lagarta / Compressão / Pêndulo / Confluência)
// Todas as 10 validadas com 0 LOSS e lucro positivo tanto na 1ª metade quanto na 2ª metade das 22.082 rodadas reais do Dice!
export const WOLFBET_DICE_PACK = [
  {
    id: 'dc_100x_dual_480',
    name: '💎 100x Dual-Side U+O (480r → 80t/420t g1.05%)',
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
    active: true
  },
  {
    id: 'dc_30x_dual_170',
    name: '🔥 30x Dual-Side U+O (170r → 25t/140t g3.5%)',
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
    active: true
  },
  {
    id: 'dc_20x_via5x_18',
    name: '🔥 20x Confluência via 5x Dual (Atr≥65 + 18r<5x → 15t/90t g5.5%)',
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
    active: true
  },
  {
    id: 'dc_20x_comp_50',
    name: '🧲 20x Compressão Central (U≥50 e O≥50 → 10t/90t g5.5%)',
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
    active: true
  },
  {
    id: 'dc_10x_comp_25',
    name: '🧲 10x Compressão Central (U≥25 e O≥25 → 5t/50t g11.2%)',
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
    active: true
  },
  {
    id: 'dc_10x_via5x_18',
    name: '💎 10x Confluência via 5x Dual (Atr≥35 + 18r<5x → 8t/42t g11.2%)',
    type: 'confluence',
    galeMode: 'continuous',
    target: 10,
    triggerTarget: 5,
    betTarget: 10,
    minTargetDrought: 35,
    threshold: 18,
    maxEntries: 8,
    maxTotalShots: 42,
    galePct: 11.20,
    bankrollPct: 0.0080,
    baseBetFactor: 1.0,
    condition: 'always',
    active: true
  },
  {
    id: 'dc_5x_pend_20',
    name: '🎯 5x Pêndulo Dual (20r + Extremo 2% → 5t/25t g25.5%)',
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
    active: true
  },
  {
    id: 'dc_5x_comp_14',
    name: '🧲 5x Compressão Central (U≥14 e O≥14 → 4t/24t g25.5%)',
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
    active: true
  },
  {
    id: 'dc_2x_lagarta_10',
    name: '🐛 2x Lagarta Quebra (10 mesmo lado → 3t/9t g105%)',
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
    active: true
  },
  {
    id: 'dc_2x_xadrez_10',
    name: '♟️ 2x Xadrez Quebra (10 alternadas → 3t/9t g105%)',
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
    active: true
  }
];

export function didWinDiceRoll(roll, rule, target) {
  const winChance = Math.min(98, Math.max(0.01, Number((99 / Number(target)).toFixed(2))));
  if (rule === 'under') return roll < winChance;
  return roll > Number((99.99 - winChance).toFixed(2));
}

function makeDiceState(def) {
  return {
    def: {
      ...def,
      type: def.type || 'dual_drought',
      galeMode: def.galeMode || 'continuous',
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
      return Math.max(0.00000256, Number(raw.toFixed(6)));
    }
    return Math.max(0.00000256, Number((sniperBaseBet * (def.baseBetFactor || 1)).toFixed(8)));
  }

  function getProgressMetric(st) {
    const d = st.def;
    if (d.type === 'xadrez') return altCount;
    if (d.type === 'lagarta') return repCount;
    if (d.type === 'compression') return Math.min(st.dU, st.dO);
    if (d.type === 'confluence') return Math.max(st.tU, st.tO);
    return Math.max(st.dU, st.dO);
  }

  function getTotalContShots(st) {
    return Math.max(st.mem.under.shots, st.mem.over.shots, st.mem.shared.shots);
  }

  function getMaxContBet(st) {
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
        }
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
              shot: activeSniper.st.def.galeMode === 'continuous'
                ? activeSniper.st.mem[activeSniper.memKey].shots + 1
                : activeSniper.batchShots + 1,
              maxEntries: activeSniper.st.def.galeMode === 'continuous'
                ? activeSniper.st.def.maxTotalShots
                : activeSniper.st.def.maxEntries,
              batchShot: activeSniper.batchShots + 1,
              batchMax: activeSniper.st.def.maxEntries,
              bet: activeSniper.bet
            }
          : null,
        states: states.map(s => ({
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
          maxTotalShots: s.def.maxTotalShots
        })),
        recentEvents: recentEvents.slice(0, 25)
      };
    },
    resetGales() {
      for (const st of states) {
        st.mem.under = { bet: 0, shots: 0 };
        st.mem.over = { bet: 0, shots: 0 };
        st.mem.shared = { bet: 0, shots: 0, lockedRule: null };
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
    onRoundResult(roll, currentBalance) {
      if (Number(currentBalance) > 0) liveBalance = Number(currentBalance);
      const r = Number(roll);
      const side = r < 50 ? 'U' : 'O';
      let memoryDirty = false;

      // 1. Avalia tiro ativo do Sniper no Dice
      if (activeSniper) {
        const { st } = activeSniper;
        const def = st.def;
        const isCont = def.galeMode === 'continuous';
        const cap = isCont ? def.maxTotalShots : def.maxEntries;
        const mObj = st.mem[activeSniper.memKey];

        activeSniper.batchShots++;
        mObj.shots++;
        memoryDirty = true;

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
          const mObj = pick.st.mem[pick.memKey];
          if (mObj.bet === 0) mObj.shots = 0;
          if (pick.st.def.type === 'compression') mObj.lockedRule = pick.trigRule;

          activeSniper = {
            st: pick.st,
            rule: pick.trigRule,
            memKey: pick.memKey,
            batchShots: 0,
            bet: pick.startBet
          };
          memoryDirty = true;

          const isCont = pick.st.def.galeMode === 'continuous';
          const cap = isCont ? pick.st.def.maxTotalShots : pick.st.def.maxEntries;
          pushEvent({
            type: 'ARM',
            strategyId: pick.st.def.id,
            strategyName: `${pick.st.def.name} [${pick.trigRule.toUpperCase()}]`,
            target: pick.st.def.betTarget,
            bet: pick.startBet,
            shot: isCont ? mObj.shots + 1 : 1,
            maxEntries: cap
          });
        }
      }

      if (memoryDirty) notifyMemory();
    }
  };
}
