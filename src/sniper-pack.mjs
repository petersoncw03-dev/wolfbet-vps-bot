// Pack Limpo Wolfbet (7 estratégias validadas em 4/4 blocos + Prioridade 2C)
export const WOLFBET_PACK = [
  { id: 'wb_8x_10r_6t_p2', name: '8x Exato (10r/6t Pós-2L + Esc50%)', target: 8, triggerTarget: 8, betTarget: 8, threshold: 10, maxEntries: 6, condition: 'post_2_loss', baseBetFactor: 1.0, galePct: 14.3, cycleLadder: { stepPct: 0.5, maxLevel: 4, winDropLevels: 1 } },
  { id: 'wb_20x_5x_25r_15t', name: '20x via 5x (25r/15t Direto + Esc50%)', target: 20, triggerTarget: 5, betTarget: 20, threshold: 25, maxEntries: 15, condition: 'always', baseBetFactor: 0.6, galePct: 5.26, cycleLadder: { stepPct: 0.5, maxLevel: 4, winDropLevels: 1 } },
  { id: 'wb_12x_3x_10r_10t_p2_fria', name: '12x via 3x (10r/10t P2L • Fria 10x)', target: 12, triggerTarget: 3, betTarget: 12, threshold: 10, maxEntries: 10, condition: 'post_2_loss', zoneFilter: { window: 100, mult: 10, maxHits: 8 }, baseBetFactor: 1.8, galePct: 9.09 },
  { id: 'wb_15x_10x_15r_10t_p3', name: '15x via 10x (15r/10t Pós-3L)', target: 15, triggerTarget: 10, betTarget: 15, threshold: 15, maxEntries: 10, condition: 'post_3_loss', baseBetFactor: 0.8, galePct: 7.14 },
  { id: 'wb_5x_2x_8r_4t', name: '5x via 2x (8r/4t Direto + Esc50%)', target: 5, triggerTarget: 2, betTarget: 5, threshold: 8, maxEntries: 4, condition: 'always', baseBetFactor: 1.0, galePct: 25, cycleLadder: { stepPct: 0.5, maxLevel: 4, winDropLevels: 1 } },
  { id: 'wb_8x_15r_8t_p1', name: '8x Exato (15r/8t Pós-1L + Esc50%)', target: 8, triggerTarget: 8, betTarget: 8, threshold: 15, maxEntries: 8, condition: 'post_1_loss', baseBetFactor: 1.0, galePct: 14.3, cycleLadder: { stepPct: 0.5, maxLevel: 4, winDropLevels: 1 } },
  { id: 'wb_10x_3x_10r_8t', name: '10x via 3x (10r/8t Direto)', target: 10, triggerTarget: 3, betTarget: 10, threshold: 10, maxEntries: 8, condition: 'always', baseBetFactor: 0.8, galePct: 11.11 }
];

export function createSniperEngine(baseBet) {
  const states = WOLFBET_PACK.map(def => ({
    def,
    trigDrought: 0,
    consecLoss: 0,
    ladder: 0,
    inVirtCycle: false,
    virtShots: 0
  }));

  const recentMults = [];
  let activeSniper = null;
  let recoveryMode = false;
  let recoveryWins = 0;

  function cmp2C(a, b) {
    const betA = baseBet * a.def.baseBetFactor;
    const betB = baseBet * b.def.baseBetFactor;
    const profA = (a.def.betTarget - 1) * betA;
    const profB = (b.def.betTarget - 1) * betB;
    if (Math.abs(profA - profB) > 1e-12) return profB - profA;
    if (Math.abs(betA - betB) > 1e-12) return betB - betA;
    return (b.trigDrought / Math.max(1, b.def.threshold)) - (a.trigDrought / Math.max(1, a.def.threshold));
  }

  return {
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
    onRoundResult(mult) {
      if (activeSniper) {
        const st = activeSniper.st;
        const def = st.def;
        activeSniper.shots++;
        if (mult >= def.betTarget) {
          st.consecLoss = 0;
          if (def.cycleLadder) st.ladder = Math.max(0, st.ladder - (def.cycleLadder.winDropLevels || 1));
          activeSniper = null;
        } else if (activeSniper.shots >= def.maxEntries) {
          st.consecLoss++;
          if (def.cycleLadder) st.ladder = Math.min(def.cycleLadder.maxLevel || 4, st.ladder + 1);
          activeSniper = null;
        } else {
          activeSniper.bet = activeSniper.bet * (1 + def.galePct / 100);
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
          let startBet = baseBet * chosen.def.baseBetFactor;
          if (chosen.def.cycleLadder && chosen.ladder > 0) {
            startBet = startBet * Math.pow(1 + (chosen.def.cycleLadder.stepPct || 0.5), chosen.ladder);
          }
          activeSniper = { st: chosen, shots: 0, bet: startBet };
        }
      }
    }
  };
}

