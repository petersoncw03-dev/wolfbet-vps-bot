import { config } from './config.mjs';
import { openDatabase } from './db.mjs';
import { getBetHistory } from './api.mjs';

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function main() {
  const maxPages = Number(process.argv[2] || '50');
  const store = openDatabase(config.dbPath);
  const before = store.getCount();
  console.log(`Importando até ${maxPages} páginas do histórico da Wolfbet para ${config.dbPath} (atual: ${before})...`);

  let imported = 0;
  for (let page = 1; page <= maxPages; page++) {
    const data = await getBetHistory(page);
    const list = data.bets || data.data || (Array.isArray(data) ? data : []);
    if (!list || list.length === 0) {
      console.log(`Página ${page} vazia. Fim do histórico.`);
      break;
    }

    const limboBets = list
      .filter(b => String(b.game || '').toLowerCase() === 'limbo' && b.result_value !== undefined)
      .map(b => {
        const ts = b.created_at ? new Date(b.created_at).getTime() : Date.now();
        return {
          id: b.id || b.hash,
          hash: b.hash || null,
          game: 'limbo',
          currency: b.currency || config.currency,
          amount: Number(b.amount || 0),
          target: Number(b.multiplier || 1.01),
          result_value: Number(b.result_value),
          state: b.state || 'loss',
          profit: Number(b.profit || 0),
          created_at: b.created_at || new Date(ts).toISOString(),
          ts
        };
      });

    if (limboBets.length > 0) {
      store.insertMany(limboBets);
      imported += limboBets.length;
    }

    if (page % 10 === 0) {
      console.log(`Página ${page}/${maxPages}: lidas ${imported} apostas Limbo | DB Total: ${store.getCount()}`);
    }
    await sleep(250);
  }

  console.log(`Importação concluída! Antes: ${before} | Agora no SQLite: ${store.getCount()}`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});

