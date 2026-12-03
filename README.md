# Wolfbet VPS Bot (`Limbo` Collector & Strategy Engine)

Bot headless em **Node.js (v22.5+ / v24)** usando **`node:sqlite` nativo** (zero dependências externas) para rodar na VPS, coletar centenas de milhares de rodadas via API oficial da Wolfbet e operar estratégias validadas.

## Comandos

```bash
# Iniciar coleta contínua (MODE=collect no .env)
npm start

# Importar histórico recente da sua conta para o SQLite (ex.: até 100 páginas)
node src/import-history.mjs 100

# Ver estatísticas do banco SQLite
npm run stats

# Exportar todas as rodadas do SQLite para ./data/wolfbet_export.json
npm run export
```

## Rodar em background na VPS (PM2)

```bash
pm2 start src/index.mjs --name wolfbet-bot
pm2 logs wolfbet-bot
pm2 save
```

## Configuração (`.env`)

- `MODE=collect`: aposta `BASE_BET` (`0.00000256`) em `SCOUT_TARGET` (`1.01x`) só para minerar dados no SQLite.
- `MODE=sniper`: ativa o **Pack Limpo Wolfbet (7 estratégias)** com prioridade `2C`, `STOP_WIN_AMOUNT` (reseta Gales e reinicia) e `STOP_LOSS_AMOUNT` (entra em modo espera `BASE_BET` até 2 Greens virtuais seguidos).
- `REQUEST_DELAY_MS=140`: ritmo de ~400–430 rodadas/minuto (~25.000/hora), respeitando o limite de `500 req/min` da Wolfbet.

