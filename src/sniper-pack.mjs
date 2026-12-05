// Pack Elite Wolfbet (5 estratégias lucrativas validadas ao vivo, dimensionadas por % da banca)
export const WOLFBET_PACK = [
  { id: 'wb_8x_5x_15r_10t_p2_f8', name: '8x via 5x (15r/10t Pós-2L Fria8 + Esc50%)', target: 8, triggerTarget: 5, betTarget: 8, threshold: 15, maxEntries: 10, condition: 'post_2_loss', zoneFilter: { window: 100, mult: 10, maxHits: 8 }, bankrollPct: 0.15, baseBetFactor: 1.0, galePct: 16.5, cycleLadder: { stepPct: 0.5, maxLevel: 4, winDropLevels: 1 }, active: true },
  { id: 'wb_3x_8r_3t_p3', name: '3x Exato (8r/3t Pós-3L + Esc50%)', target: 3, triggerTarget: 3, betTarget: 3, threshold: 8, maxEntries: 3, condition: 'post_3_loss', bankrollPct: 0.15, baseBetFactor: 1.0, galePct: 50, cycleLadder: { stepPct: 0.5, maxLevel: 4, winDropLevels: 1 }, active: true },
  { id: 'wb_30x_40r_25t_p3_f8', name: '30x Exato (40r/25t Pós-3L Fria8 + Esc50%)', target: 30, triggerTarget: 30, betTarget: 30, threshold: 40, maxEntries: 25, condition: 'post_3_loss', zoneFilter: { window: 100, mult: 10, maxHits: 8 }, bankrollPct: 0.15, baseBetFactor: 1.0, galePct: 4.5, cycleLadder: { stepPct: 0.5, maxLevel: 4, winDropLevels: 1 }, active: true },
  { id: 'wb_15x_5x_12r_15t_p3', name: '15x via 5x (12r/15t Pós-3L + Esc50%)', target: 15, triggerTarget: 5, betTarget: 15, threshold: 12, maxEntries: 15, condition: 'post_3_loss', bankrollPct: 0.12, baseBetFactor: 1.0, galePct: 8.5, cycleLadder: { stepPct: 0.5, maxLevel: 4, winDropLevels: 1 }, active: true },
  { id: 'wb_12x_3x_10r_8t_p3_f10', name: '12x via 3x (10r/8t Pós-3L Fria10 + Esc50%)', target: 12, triggerTarget: 3, betTarget: 12, threshold: 10, maxEntries: 8, condition: 'post_3_loss', zoneFilter: { window: 100, mult: 10, maxHits: 10 }, bankrollPct: 0.15, baseBetFactor: 1.0, galePct: 9.09, cycleLadder: { stepPct: 0.5, maxLevel: 4, winDropLevels: 1 }, active: true }
];

function makeState(def) {
  return {
    def: { ...def, active: def.active !== false },
    trigDrought: 0,
    consecLoss: 0,
    ladder: 0,
    inVirtCycle: false,
    virtShots: 0
  };
}

export function createSniperEngine(initialBaseBet, initialStrategies, initialSniperBaseBet, onEvent) {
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
    const betA = calcBaseForDef(a.def, liveBalance);
    const betB = calcBaseForDef(b.def, liveBalance);
    const profA = (a.def.betTarget - 1) * betA;
    const profB = (b.def.betTarget - 1) * betB;
    if (Math.abs(profA - profB) > 1e-12) return profB - profA;
    if (Math.abs(betA - betB) > 1e-12) return betB - betA;
    return (b.trigDrought / Math.max(1, b.def.threshold)) - (a.trigDrought / Math.max(1, a.def.threshold));
  }

  return {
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
          st.ladder = prev.ladder;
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
              shot: activeSniper.shots + 1,
              maxEntries: activeSniper.st.def.maxEntries,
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
          ladder: s.ladder
        })),
        recentEvents: recentEvents.slice(0, 20)
      };
    },
    resetGales() {
      for (const st of states) st.ladder = 0;
      activeSniper = null;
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
      if (activeSniper) {
        const st = activeSniper.st;
        const def = st.def;
        activeSniper.shots++;
        if (mult >= def.betTarget) {
          pushEvent({
            type: 'WIN',
            strategyId: def.id,
            strategyName: def.name,
            target: def.betTarget,
            bet: activeSniper.bet,
            shot: activeSniper.shots,
            maxEntries: def.maxEntries,
            mult
          });
          st.consecLoss = 0;
          if (def.cycleLadder) st.ladder = Math.max(0, st.ladder - (def.cycleLadder.winDropLevels || 1));
          activeSniper = null;
        } else if (activeSniper.shots >= def.maxEntries) {
          pushEvent({
            type: 'LOSS',
            strategyId: def.id,
            strategyName: def.name,
            target: def.betTarget,
            bet: activeSniper.bet,
            shot: activeSniper.shots,
            maxEntries: def.maxEntries,
            mult
          });
          st.consecLoss++;
          if (def.cycleLadder) st.ladder = Math.min(def.cycleLadder.maxLevel || 4, st.ladder + 1);
          activeSniper = null;
        } else {
          activeSniper.bet = activeSniper.bet * (1 + def.galePct / 100);
          pushEvent({
            type: 'GALE',
            strategyId: def.id,
            strategyName: def.name,
            target: def.betTarget,
            bet: activeSniper.bet,
            shot: activeSniper.shots + 1,
            maxEntries: def.maxEntries,
            mult
          });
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
          let ok = st.trigDrought >= def.threshold && st.trigDrought < def.threshold + def.maxEntries;
          if (ok && def.zoneFilter && (recentMults.length < 100 || zCount100 > def.zoneFilter.maxHits)) ok = false;
          if (!ok) continue;

          const reqL = def.condition === 'post_1_loss' ? 1 : def.condition === 'post_2_loss' ? 2 : def.condition === 'post_3_loss' ? 3 : 0;
          if (st.consecLoss >= reqL) {
            if (recoveryMode) {
              if (!st.inVirtCycle && st.trigDrought === def.threshold) {
                st.inVirtCycle = true;
                st.virtShots = 0;
              }
            } else {
              ready.push(st);
            }
          } else if (!st.inVirtCycle && st.trigDrought === def.threshold) {
            st.inVirtCycle = true;
            st.virtShots = 0;
          }
        }

        if (!recoveryMode && ready.length > 0) {
          ready.sort(cmp2C);
          const chosen = ready[0];
          chosen.inVirtCycle = false;
          chosen.virtShots = 0;
          let startBet = calcBaseForDef(chosen.def, liveBalance);
          if (chosen.def.cycleLadder && chosen.ladder > 0) {
            startBet = Number((startBet * Math.pow(1 + (chosen.def.cycleLadder.stepPct || 0.5), chosen.ladder)).toFixed(8));
          }
          activeSniper = { st: chosen, shots: 0, bet: startBet };
          pushEvent({
            type: 'ARM',
            strategyId: chosen.def.id,
            strategyName: chosen.def.name,
            target: chosen.def.betTarget,
            bet: startBet,
            shot: 1,
            maxEntries: chosen.def.maxEntries
          });
        }
      }
    }
  };
}

