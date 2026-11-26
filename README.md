# HomeLedger

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/beduldudul/best-household-budget-site-20261126-1457-entry/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/beduldudul/best-household-budget-site-20261126-1457-entry/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

HomeLedger is the household ledger that balances itself — a warm, paper-and-ink budget site for the Alvarez family (Marco &amp; Elena, Sofia, 9, and Mateo, 7) for November 2026. Every figure on the page is computed from the family's own 44-transaction ledger: income $5,650, spending $3,607.36, and $2,042.64 left to spend.

## Pages

- **Dashboard** — the month at a glance: income, spent, left to spend; spending by category; budget health; upcoming bills; savings-goal progress.
- **Transactions** — a filterable, searchable ledger. The add-transaction form really adds a row and recomputes every total on the site; any row can be removed.
- **Budgets** — eleven monthly envelopes with spent/remaining bars. Edit any budget amount and the bars, warnings and dashboard follow. Kids &amp; School is $17.59 over this month — the science kit and school photos did it.
- **Goals** — four savings jars (Emergency Fund, Summer Holiday, New Fridge, Kids' College Fund). "Add money" fills a jar and updates the total saved.
- **Reports** — a hand-drawn canvas chart of income vs spending, July to November 2026, the top five merchants, and five plain-language insights written from the numbers.

Everything persists in the browser (localStorage), and a "Reset demo data" button restores the November seed.

## Run it

Static files only — no network, no build step:

```
node serve.ts
```

Then open http://localhost:8080. The site also opens straight from its files in a browser, and it works on a phone: the layout collapses to one column and the tables scroll.

## Files

- `app/index.html` — page shell: masthead, nav, five pages.
- `app/style.css` — warm paper-ledger look: cream paper, deep green ink, amber accents.
- `app/data.js` — the Alvarez seed ledger (transactions, budgets, goals, bills, trend).
- `app/main.js` — routing, rendering, forms, persistence, the Reports chart.
- `main.ts` — copies `app/` and `screenshots/` to `/output` and writes `dossier.json`.
- `vendor/makefun-frontend.ts` — make.fun library (kit copy, unchanged).
- `serve.ts` — tiny static server for local testing.
- `screenshots/` — real renders of the site's own code (dashboard cover, transactions, budgets, phone dashboard).
