import { config } from './config.mjs';
import { openDatabase } from './db.mjs';
import { getCurrencyBalance, placeLimboBet, rateState } from './api.mjs';
import { createSniperEngine } from './sniper-pack.mjs';

const sleep = ms => new Promise(r => setTimeout(r, ms));

let stopping = false;
process.on('SIGINT', () => {
  console.log('\n[Bot] Recebido SIGINT. Finalizando após a rodada atual...');
  stopping = true;
});
process.on('SIGTERM', () => {
  console.log('\n[Bot] Recebido SIGTERM. Finalizando após a rodada atual...');
  stopping = true;
});

async function main() {
  const store = openDatabase(config.dbPath);
  const initialDbCount = store.getCount();
  let balance = await getCurrencyBalance(config.currency);
  let sessionStartBal = balance;
  let sessionRounds = 0;
  let sessionPnl = 0;
  const startedAt = Date.now();

  console.log('==============================================================');
  console.log(`🐺 WOLFBET VPS BOT v1.0.0`);
  console.log(`Modo: ${config.mode.toUpperCase()} | Moeda: ${config.currency.toUpperCase()} | Saldo: ${balance}`);
  console.log(`Bet Base: ${config.baseBet} | Alvo Scout: ${config.scoutTarget}x | Delay: ${config.requestDelayMs}ms`);
  console.log(`Banco SQLite: ${config.dbPath} (${initialDbCount} rodadas já salvas)`);
  console.log('==============================================================');

  if (balance < config.baseBet || balance < config.minBalanceStop) {
    console.error(`[Bot] Saldo (${balance}) abaixo do mínimo configurado (${Math.max(config.baseBet, config.minBalanceStop)}). Abortando.`);
    process.exit(1);
  }

  const sniper = config.mode === 'sniper' ? createSniperEngine(config.baseBet) : null;

  while (!stopping) {
    try {
      const order = sniper
        ? sniper.getNextOrder(config.scoutTarget)
        : { mode: 'COLLECT', target: config.scoutTarget, amount: config.baseBet };

      if (balance < order.amount || balance < config.minBalanceStop) {
        console.warn(`[Bot] 🛑 Saldo (${balance}) atingiu limite mínimo (${config.minBalanceStop}). Encerrando.`);
        break;
      }

      const res = await placeLimboBet(order.amount, order.target, config.currency);
      const bet = res.bet || res.data?.bet || res;
      if (!bet || bet.result_value === undefined) {
        console.warn('[Bot] Resposta inesperada da API:', JSON.stringify(res));
        await sleep(1000);
        continue;
      }

      const mult = Number(bet.result_value);
      const profit = Number(bet.profit || 0);
      const ts = bet.created_at ? new Date(bet.created_at).getTime() : Date.now();

      store.insertRound({
        id: bet.id || bet.hash || `wb_${ts}_${sessionRounds}`,
        hash: bet.hash || null,
        game: bet.game || 'limbo',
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
        sniper.onRoundResult(mult);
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
        const elapsedMin = Math.max(0.01, (Date.now() - startedAt) / 60000);
        const rpm = (sessionRounds / elapsedMin).toFixed(0);
        const totalDb = store.getCount();
        console.log(
          `[${new Date().toISOString()}] Sessão: ${sessionRounds}r (${rpm} r/min) | DB Total: ${totalDb} | Última: ${mult.toFixed(2)}x | Saldo: ${balance.toFixed(8)} (${sessionPnl >= 0 ? '+' : ''}${sessionPnl.toFixed(8)}) | RL: ${rateState.remaining}/${rateState.limit}`
        );
      }

      await sleep(config.requestDelayMs);
    } catch (err) {
      console.error(`[Bot] Erro no loop: ${err.message}`);
      await sleep(3000);
    }
  }

  console.log(`[Bot] Encerrado com segurança. Total salvo no SQLite: ${store.getCount()} rodadas.`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});

