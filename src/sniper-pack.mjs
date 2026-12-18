// Pack Elite Wolfbet (15 estratégias: Pack 10 original + 5 novas com memória individual por estratégia)
export const WOLFBET_PACK = [
  { id: 'wb_12x_3x_10r_10t_p4_f10', name: '12x via 3x (10r/10t Pós-4L Fria10)', target: 12, triggerTarget: 3, betTarget: 12, threshold: 10, maxEntries: 10, condition: 'post_4_loss', zoneFilter: { window: 100, mult: 10, maxHits: 10 }, bankrollPct: 0.060, baseBetFactor: 1.0, galePct: 9.09, active: true },
  { id: 'wb_20x_45r_25t_p3_f10', name: '20x Exato (45r/25t Pós-3L Fria10)', target: 20, triggerTarget: 20, betTarget: 20, threshold: 45, maxEntries: 25, condition: 'post_3_loss', zoneFilter: { window: 100, mult: 10, maxHits: 10 }, bankrollPct: 0.025, baseBetFactor: 1.0, galePct: 5.26, active: true },
  { id: 'wb_15x_5x_12r_15t_p3', name: '15x via 5x (12r/15t Pós-3L)', target: 15, triggerTarget: 5, betTarget: 15, threshold: 12, maxEntries: 15, condition: 'post_3_loss', bankrollPct: 0.015, baseBetFactor: 1.0, galePct: 7.14, active: true },
  { id: 'wb_10x_5x_25r_12t_p1_f8', name: '10x via 5x (25r/12t Pós-1L Fria8)', target: 10, triggerTarget: 5, betTarget: 10, threshold: 25, maxEntries: 12, condition: 'post_1_loss', zoneFilter: { window: 100, mult: 10, maxHits: 8 }, bankrollPct: 0.025, baseBetFactor: 1.0, galePct: 11.11, active: true },
  { id: 'wb_5x_3x_8r_5t_p3_f8', name: '5x via 3x (8r/5t Pós-3L Fria8)', target: 5, triggerTarget: 3, betTarget: 5, threshold: 8, maxEntries: 5, condition: 'post_3_loss', zoneFilter: { window: 100, mult: 10, maxHits: 8 }, bankrollPct: 0.038, baseBetFactor: 1.0, galePct: 25, active: true },
  { id: 'wb_8x_3x_22r_8t_all', name: '8x via 3x (22r/18t Direto)', target: 8, triggerTarget: 3, betTarget: 8, threshold: 22, maxEntries: 18, condition: 'always', bankrollPct: 0.055, baseBetFactor: 1.0, galePct: 14.3, active: true },
  { id: 'wb_15x_10x_45r_12t_p3_f8', name: '15x via 10x (45r/12t Pós-3L Fria8)', target: 15, triggerTarget: 10, betTarget: 15, threshold: 45, maxEntries: 12, condition: 'post_3_loss', zoneFilter: { window: 100, mult: 10, maxHits: 8 }, bankrollPct: 0.030, baseBetFactor: 1.0, galePct: 7.14, active: true },
  { id: 'wb_3x_10r_5t_p2_f8', name: '3x Exato (10r/5t Pós-2L Fria8)', target: 3, triggerTarget: 3, betTarget: 3, threshold: 10, maxEntries: 5, condition: 'post_2_loss', zoneFilter: { window: 100, mult: 10, maxHits: 8 }, bankrollPct: 0.100, baseBetFactor: 1.0, galePct: 50, active: true },
  { id: 'wb_3x_8r_3t_p4', name: '3x Exato (8r/3t Pós-4L)', target: 3, triggerTarget: 3, betTarget: 3, threshold: 8, maxEntries: 3, condition: 'post_4_loss', bankrollPct: 0.100, baseBetFactor: 1.0, galePct: 50, active: true },
  { id: 'wb_2x_9r_4t_p1', name: '2x Exato (9r/4t Pós-1L)', target: 2, triggerTarget: 2, betTarget: 2, threshold: 9, maxEntries: 4, condition: 'post_1_loss', bankrollPct: 0.100, baseBetFactor: 1.0, galePct: 100, active: true },
  { id: 'wb_100x_600r_250t', name: '100x Seca (600r/260t g1.05%)', target: 100, triggerTarget: 100, betTarget: 100, threshold: 600, maxEntries: 260, condition: 'always', bankrollPct: 0.010, baseBetFactor: 1.0, galePct: 1.05, active: true },
  { id: 'wb_10x_40r_100c_5t_cont', name: '10x Contínuo (>=40r + 1.00x → 5t/50t g11.2%)', target: 10, triggerTarget: 10, betTarget: 10, threshold: 40, maxTriggerMult: 1.00, maxEntries: 5, maxTotalShots: 50, galeMode: 'continuous', condition: 'always', bankrollPct: 0.025, baseBetFactor: 1.0, galePct: 11.2, active: true },
  { id: 'wb_20x_100r_101c_15t_cont', name: '20x Contínuo (>=100r + <=1.01x → 15t/95t g5.5%)', target: 20, triggerTarget: 20, betTarget: 20, threshold: 100, maxTriggerMult: 1.01, maxEntries: 15, maxTotalShots: 95, galeMode: 'continuous', condition: 'always', bankrollPct: 0.015, baseBetFactor: 1.0, galePct: 5.5, active: true },
  { id: 'wb_30x_210r_90t', name: '30x Contínuo (180r/30t/150t g3.50%)', target: 30, triggerTarget: 30, betTarget: 30, threshold: 180, maxEntries: 30, maxTotalShots: 150, galeMode: 'continuous', condition: 'always', bankrollPct: 0.018, baseBetFactor: 1.0, galePct: 3.50, active: true },
  { id: 'wb_2x_11r_8t', name: '2x Contínuo (11r/4t/12t g105%)', target: 2, triggerTarget: 2, betTarget: 2, threshold: 11, maxEntries: 4, maxTotalShots: 12, galeMode: 'continuous', condition: 'always', bankrollPct: 0.040, baseBetFactor: 1.0, galePct: 105, active: true }
];

function makeState(def) {
  return {
    def: { ...def, active: def.active !== false },
    trigDrought: 0,
    consecLoss: 0,
    ladder: 0,
    contBet: 0,
    contShots: 0,
    inVirtCycle: false,
    virtShots: 0
  };
}

export function createSniperEngine(initialBaseBet, initialStrategies, initialSniperBaseBet, onEvent, onMemoryChange) {
  let baseBet = Number(initialBaseBet) || 0.00000256;
  let sniperBaseBet = Number(initialSniperBaseBet) || 0.0005;
  let states = (Array.isArray(initialStrategies) && initialStrategies.length > 0 ? initialStrategies : WOLFBET_PACK).map(makeState);

  const recentMults = [];
  const recentEvents = [];
  let activeSniper = null;
  let recoveryMode = false;
  let recoveryWins = 0;

  function pushEvent(evt) {
    const fullEvt = { ts: Date.now(), ...evt };
    recentEvents.unshift(fullEvt);
    if (recentEvents.length > 30) recentEvents.length = 30;
    if (typeof onEvent === 'function') {
      try { onEvent(fullEvt); } catch {}
    }
  }

  let liveBalance = 0;

  function calcBaseForDef(def, bal) {
    const b = Number(bal || liveBalance || 0);
    if (Number(def.bankrollPct) > 0 && b > 0) {
      const raw = b * (Number(def.bankrollPct) / 100);
      return Math.max(0.00000256, Number(raw.toFixed(6)));
    }
    return Math.max(0.00000256, Number((sniperBaseBet * (def.baseBetFactor || 1)).toFixed(8)));
  }

  function cmp2C(a, b) {
    const betA = (a.def.galeMode === 'continuous' && a.contBet > 0) ? a.contBet : calcBaseForDef(a.def, liveBalance);
    const betB = (b.def.galeMode === 'continuous' && b.contBet > 0) ? b.contBet : calcBaseForDef(b.def, liveBalance);
    const profA = (a.def.betTarget - 1) * betA;
    const profB = (b.def.betTarget - 1) * betB;
    if (Math.abs(profA - profB) > 1e-12) return profB - profA;
    if (Math.abs(betA - betB) > 1e-12) return betB - betA;
    return (b.trigDrought / Math.max(1, b.def.threshold)) - (a.trigDrought / Math.max(1, a.def.threshold));
  }

  function exportMemoryObj() {
    const mem = {};
    for (const st of states) {
      mem[st.def.id] = {
        trigDrought: st.trigDrought,
        consecLoss: st.consecLoss,
        ladder: st.ladder,
        contBet: st.contBet,
        contShots: st.contShots
      };
    }
    return mem;
  }

  function notifyMemory() {
    if (typeof onMemoryChange === 'function') {
      try { onMemoryChange(exportMemoryObj()); } catch {}
    }
  }

  return {
    exportMemory() {
      return exportMemoryObj();
    },
    importMemory(mem) {
      if (!mem || typeof mem !== 'object') return;
      for (const st of states) {
        const m = mem[st.def.id];
        if (!m || typeof m !== 'object') continue;
        if (Number(m.trigDrought) >= 0) st.trigDrought = Number(m.trigDrought);
        if (Number(m.consecLoss) >= 0) st.consecLoss = Number(m.consecLoss);
        if (Number(m.ladder) >= 0) st.ladder = st.def.cycleLadder ? Number(m.ladder) : 0;
        if (st.def.galeMode === 'continuous') {
          if (Number(m.contBet) >= 0) st.contBet = Number(m.contBet);
          if (Number(m.contShots) >= 0) st.contShots = Number(m.contShots);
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
      const nextStates = (Array.isArray(list) ? list : []).map(def => {
        const prev = prevMap.get(def.id);
        const st = makeState(def);
        if (prev) {
          st.trigDrought = prev.trigDrought;
          st.consecLoss = prev.consecLoss;
          st.ladder = def.cycleLadder ? prev.ladder : 0;
          st.contBet = def.galeMode === 'continuous' ? prev.contBet : 0;
          st.contShots = def.galeMode === 'continuous' ? prev.contShots : 0;
        }
        return st;
      });
      states = nextStates;
      if (activeSniper) {
        const stillActive = states.find(s => s.def.id === activeSniper.st.def.id && s.def.active !== false);
        if (!stillActive) {
          activeSniper = null;
        } else {
          activeSniper.st = stillActive;
        }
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
              strategyName: activeSniper.st.def.name,
              target: activeSniper.st.def.betTarget,
              shot: activeSniper.st.def.galeMode === 'continuous'
                ? activeSniper.st.contShots + 1
                : activeSniper.shots + 1,
              maxEntries: activeSniper.st.def.galeMode === 'continuous'
                ? (activeSniper.st.def.maxTotalShots || activeSniper.st.def.maxEntries)
                : activeSniper.st.def.maxEntries,
              batchShot: activeSniper.shots + 1,
              batchMax: activeSniper.st.def.maxEntries,
              bet: activeSniper.bet
            }
          : null,
        states: states.map(s => ({
          id: s.def.id,
          name: s.def.name,
          active: s.def.active !== false,
          trigDrought: s.trigDrought,
          threshold: s.def.threshold,
          consecLoss: s.consecLoss,
          ladder: s.ladder,
          galeMode: s.def.galeMode || 'reset',
          contShots: s.contShots,
          contBet: s.contBet,
          maxTotalShots: s.def.maxTotalShots || s.def.maxEntries
        })),
        recentEvents: recentEvents.slice(0, 20)
      };
    },
    resetGales() {
      for (const st of states) {
        st.ladder = 0;
        st.contBet = 0;
        st.contShots = 0;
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
          ruleName: activeSniper.st.def.name,
          target: activeSniper.st.def.betTarget,
          amount: activeSniper.bet,
          shot: activeSniper.shots + 1
        };
      }
      return {
        mode: recoveryMode ? 'RECOVERY' : 'SCOUT',
        ruleName: recoveryMode ? `Espera (${recoveryWins}/2 Greens)` : 'Sentinela',
        target: scoutTarget,
        amount: baseBet,
        shot: 0
      };
    },
    onRoundResult(mult, currentBalance) {
      if (Number(currentBalance) > 0) liveBalance = Number(currentBalance);
      let memoryDirty = false;
      if (activeSniper) {
        const st = activeSniper.st;
        const def = st.def;
        const isCont = def.galeMode === 'continuous';
        const totalCap = isCont ? (def.maxTotalShots || def.maxEntries) : def.maxEntries;
        activeSniper.shots++;
        if (isCont) st.contShots++;
        memoryDirty = true;

        const displayShot = isCont ? st.contShots : activeSniper.shots;

        if (mult >= def.betTarget) {
          pushEvent({
            type: 'WIN',
            strategyId: def.id,
            strategyName: def.name,
            target: def.betTarget,
            bet: activeSniper.bet,
            shot: displayShot,
            maxEntries: totalCap,
            mult
          });
          st.consecLoss = 0;
          st.contBet = 0;
          st.contShots = 0;
          if (def.cycleLadder) st.ladder = Math.max(0, st.ladder - (def.cycleLadder.winDropLevels || 1));
          activeSniper = null;
        } else if (isCont ? st.contShots >= totalCap : activeSniper.shots >= def.maxEntries) {
          pushEvent({
            type: 'LOSS',
            strategyId: def.id,
            strategyName: def.name,
            target: def.betTarget,
            bet: activeSniper.bet,
            shot: displayShot,
            maxEntries: totalCap,
            mult
          });
          st.consecLoss++;
          st.contBet = 0;
          st.contShots = 0;
          if (def.cycleLadder) st.ladder = Math.min(def.cycleLadder.maxLevel || 4, st.ladder + 1);
          activeSniper = null;
        } else {
          const nextBet = Number((activeSniper.bet * (1 + def.galePct / 100)).toFixed(8));
          if (isCont && activeSniper.shots >= def.maxEntries) {
            // Fim do lote atual: guarda o próximo gale na memória individual desta estratégia e aguarda próxima procura
            st.contBet = nextBet;
            pushEvent({
              type: 'HOLD',
              strategyId: def.id,
              strategyName: def.name,
              target: def.betTarget,
              bet: nextBet,
              shot: st.contShots,
              maxEntries: totalCap,
              mult
            });
            activeSniper = null;
          } else {
            activeSniper.bet = nextBet;
            pushEvent({
              type: 'GALE',
              strategyId: def.id,
              strategyName: def.name,
              target: def.betTarget,
              bet: activeSniper.bet,
              shot: displayShot + 1,
              maxEntries: totalCap,
              mult
            });
          }
        }
      }

      recentMults.push(mult);
      if (recentMults.length > 120) recentMults.shift();

      let zCount100 = 0;
      if (recentMults.length >= 100) {
        for (let i = recentMults.length - 100; i < recentMults.length; i++) {
          if (recentMults[i] >= 10) zCount100++;
        }
      }

      for (const st of states) {
        const def = st.def;
        if (!activeSniper || activeSniper.st !== st) {
          if (st.inVirtCycle) {
            st.virtShots++;
            if (mult >= def.betTarget) {
              st.consecLoss = 0;
              st.inVirtCycle = false;
              st.virtShots = 0;
              memoryDirty = true;
              if (recoveryMode) {
                recoveryWins++;
                if (recoveryWins >= 2) {
                  recoveryMode = false;
                  recoveryWins = 0;
                }
              }
            } else if (st.virtShots >= def.maxEntries) {
              st.consecLoss++;
              st.inVirtCycle = false;
              st.virtShots = 0;
              memoryDirty = true;
              if (recoveryMode) recoveryWins = 0;
            }
          }
        }
        if (mult >= def.triggerTarget) st.trigDrought = 0;
        else st.trigDrought++;
      }

      if (!activeSniper) {
        const ready = [];
        for (const st of states) {
          const def = st.def;
          if (def.active === false) continue;
          let ok = false;
          if (def.maxTriggerMult !== undefined && def.maxTriggerMult !== null) {
            ok = st.trigDrought >= def.threshold && mult <= Number(def.maxTriggerMult);
          } else {
            ok = st.trigDrought >= def.threshold && st.trigDrought < def.threshold + def.maxEntries;
          }
          if (ok && def.zoneFilter && (recentMults.length < 100 || zCount100 > def.zoneFilter.maxHits)) ok = false;
          if (!ok) continue;

          const reqL = def.condition === 'post_1_loss' ? 1 : def.condition === 'post_2_loss' ? 2 : def.condition === 'post_3_loss' ? 3 : def.condition === 'post_4_loss' ? 4 : 0;
          if (st.consecLoss >= reqL) {
            if (recoveryMode) {
              if (!st.inVirtCycle && (def.maxTriggerMult !== undefined || st.trigDrought === def.threshold)) {
                st.inVirtCycle = true;
                st.virtShots = 0;
              }
            } else {
              ready.push(st);
            }
          } else if (!st.inVirtCycle && (def.maxTriggerMult !== undefined || st.trigDrought === def.threshold)) {
            st.inVirtCycle = true;
            st.virtShots = 0;
          }
        }

        if (!recoveryMode && ready.length > 0) {
          ready.sort(cmp2C);
          const chosen = ready[0];
          const isCont = chosen.def.galeMode === 'continuous';
          const totalCap = isCont ? (chosen.def.maxTotalShots || chosen.def.maxEntries) : chosen.def.maxEntries;
          chosen.inVirtCycle = false;
          chosen.virtShots = 0;
          let startBet;
          if (isCont && chosen.contBet > 0) {
            startBet = chosen.contBet;
          } else {
            if (isCont) chosen.contShots = 0;
            startBet = calcBaseForDef(chosen.def, liveBalance);
            if (chosen.def.cycleLadder && chosen.ladder > 0) {
              startBet = Number((startBet * Math.pow(1 + (chosen.def.cycleLadder.stepPct || 0.5), chosen.ladder)).toFixed(8));
            }
          }
          activeSniper = { st: chosen, shots: 0, bet: startBet };
          memoryDirty = true;
          pushEvent({
            type: 'ARM',
            strategyId: chosen.def.id,
            strategyName: chosen.def.name,
            target: chosen.def.betTarget,
            bet: startBet,
            shot: isCont ? chosen.contShots + 1 : 1,
            maxEntries: totalCap
          });
        }
      }

      if (memoryDirty) notifyMemory();
    }
  };
}

