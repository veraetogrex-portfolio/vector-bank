# VECTOR Bank

**A personal banking dashboard. Compare monthly spending, open a category, and inspect a transaction.**

![VECTOR Bank preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-bank](https://veraetogrex-portfolio.github.io/vector-bank/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-bank/mockup/vector-bank.html)

A personal banking dashboard on smoked glass: balance, the month's budget, six months of spending, a Spending view where switching the month recounts the total and re-sorts the categories, the month's purchases of a category and a transaction page with card, time and receipt. Every total is summed from the rows below it. Vanilla HTML/CSS/JS, zero dependencies.

## All VECTOR Bank screens

One app, one repo. Each folder is its own copy of the bank with its own screens and data.

| Feature | Live demo | Code |
|---|---|---|
| Monthly spending: switch the month, open a category, inspect a transaction | [vector-bank](https://veraetogrex-portfolio.github.io/vector-bank/) | [root](./) |
| Analytics: pick a day on the balance chart, a category in the ring, a week of cash flow and a budget limit — one month of payments behind every number | [vector-bank/analytics](https://veraetogrex-portfolio.github.io/vector-bank/analytics/) | [`analytics/`](analytics/) |

## Try it

- The dashboard opens on Overview for May 2026: a balance of $4,820.00, May spending of $1,284 (80% of the budget), six months of spending as bars and the last 8 transactions.
- Click Spending (or Tab to it and press Enter): April opens at $1,420 with Shopping on top.
- Pick May (click or Space): the total counts down to $1,284, −10% vs April, 37 purchases, and the category rows re-sort so Groceries ($328) moves to the top. Every total is the sum of the rows below it.
- Click Groceries in May: Transactions opens filtered to May and Groceries — 7 purchases, −$328.00, with the Fresh Market run of −$64.00 first.
- Open Fresh Market: the transaction page shows −$64.00, Groceries, May 20 · 2:16 PM, the Everyday card ending 4821, a 7-item receipt that adds up to $64.00 and 3 visits in May averaging $64.53. The back arrow returns to the list.
- Click Overview to start again.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `index.html`, or copy the three files into your project.

## License

MIT
