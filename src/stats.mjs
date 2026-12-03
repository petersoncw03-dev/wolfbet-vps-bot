import path from 'node:path';
import { config } from './config.mjs';
import { openDatabase } from './db.mjs';

const store = openDatabase(config.dbPath);
const s = store.getSummary();

if (!s || !s.total) {
  console.log('Banco vazio: 0 rodadas.');
  process.exit(0);
}

const total = Number(s.total);
const durH = (Number(s.max_ts) - Number(s.min_ts)) / 3600000;
console.log(`=== ESTATÍSTICAS WOLFBET SQLITE (${total} rodadas | ${durH.toFixed(2)}h) ===`);
console.log(`Período: ${new Date(Number(s.min_ts)).toISOString()} -> ${new Date(Number(s.max_ts)).toISOString()}`);
console.log(`Lucro líquido acumulado: ${Number(s.net_profit).toFixed(8)} ${config.currency.toUpperCase()}`);
console.log(
  `<1.01x=${(s.lt_101 / total * 100).toFixed(2)}% | ` +
  `>=2x=${(s.gte_2 / total * 100).toFixed(2)}% | ` +
  `>=5x=${(s.gte_5 / total * 100).toFixed(2)}% | ` +
  `>=10x=${(s.gte_10 / total * 100).toFixed(2)}% | ` +
  `>=20x=${(s.gte_20 / total * 100).toFixed(2)}% | ` +
  `>=50x=${(s.gte_50 / total * 100).toFixed(2)}% | ` +
  `>=100x=${(s.gte_100 / total * 100).toFixed(2)}%`
);

if (process.argv.includes('--export')) {
  const outPath = path.resolve(process.cwd(), './data/wolfbet_export.json');
  const count = store.exportJson(outPath);
  console.log(`Exportadas ${count} rodadas para ${outPath}`);
}

