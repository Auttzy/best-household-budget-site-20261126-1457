[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Auttzy/best-household-budget-site-20261126-1457/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Auttzy/best-household-budget-site-20261126-1457/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

# Dompet Keluarga — Household Budget Site

A working household budget site for an Indonesian family, running entirely
offline from static files: no network requests, no build step, no framework.

## What it does

- **Dashboard** — monthly income, expenses and remaining money, a donut chart
  of spending by category, the tightest budgets, a two-month trend chart, and
  the latest transactions.
- **Transactions** — add, edit and delete income and expense entries, filter
  by category; totals update at once.
- **Budgets** — a monthly limit per spending category with progress bars;
  edit any limit and the bars follow.
- **Savings goals** — Dana Darurat, a family holiday and a new motorbike,
  with progress and an add-funds form, plus a form to create a new goal.
- **Month switcher** — October and November 2026, each with its own real
  figures; adding a transaction in another month adds that month too.

The example household is Keluarga Santoso of Bekasi: two salaries, a side
business, rent, groceries, school fees and the rest of a real month —
November 2026 totals Rp 20.836.000 in and Rp 10.919.000 out. Changes are
saved in the browser's localStorage; nothing is sent anywhere.

## Run it

Serve `app/` with any static server, e.g. `python3 -m http.server` inside
`app/`, then open `http://localhost:8000`. Or run `node main.ts` with
`MAKEFUN_OUTPUT_DIR=out` to produce the hand-in in `out/`.

## Files

- `app/index.html` — page shell and navigation
- `app/style.css` — the look (system fonts only)
- `app/data.js` — the example household's seed figures
- `app/store.js` — state, localStorage, month math
- `app/charts.js` — hand-drawn SVG donut and bar charts
- `app/views.js` — the four pages
- `app/main.js` — routes, forms and buttons
- `main.ts` — the hand-in program
