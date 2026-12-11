# VECTOR Bank — analytics

**$2,840 spent in December — tap a chart to see where.**

![VECTOR Bank — analytics preview](preview.gif)

**Live demo:** [veraetogrex-portfolio.github.io/vector-bank/analytics](https://veraetogrex-portfolio.github.io/vector-bank/analytics/) · **Mockup:** [full-screen version](https://veraetogrex-portfolio.github.io/vector-bank/analytics/mockup/vector-bank-analytics.html)

Four analytics screens of a personal bank on warm smoked glass: a daily balance chart where you pick a day, spending as a category ring, income and expenses in pairs by week, budget limits with a detail panel. Every total is summed from one list of payments. Vanilla HTML/CSS/JS, zero dependencies.

## Try it

- The bank opens on Overview for Mira Hale, Dec 1–28: Balance $5,480 (+$1,960 since Dec 1, from $3,520), Income $4,800, Expenses $2,840, the closing balance by day with Dec 28 picked, recent payments and the December limits.
- Click the point of Dec 21 on the balance chart (or Tab to it and press Enter): the guide and the tip move to it, the point lifts, and the tip and the chart header read $6,020, +$2,500 vs the Dec 1 opening. The line stays whole.
- Click Spending: the ring draws its five categories. Click Groceries (in the list or on the ring): its segment steps out, the others dim, the centre reads $640 · 23% · Groceries, the weeks show the grocery share ($180, $150, $60, $250), and Top places and Payments switch to the 9 grocery purchases that add up to $640.00. Click it again to see all categories.
- Click Cash Flow: income and expenses grow in pairs by week. Click the third week: the pair $2,400 / $740 and its row in the table light up, +$1,660 with a balance of $6,020 — the same $6,020 as Dec 21 on Overview.
- Click Budgets: the Groceries, Transport and Shopping limits fill to 80%, 76% and 80%. Click Shopping: the detail beside the list shows $360 of $450, $90 left, $30 a day for the last 3 days, the weeks and the latest Shopping purchases.
- Every number on every screen is summed from one list of 32 payments. Each section starts from its default pick when you open it; Overview comes back with Dec 28.

## Use it

Three files, no build step, no dependencies:

```
index.html   markup
style.css    styles
script.js    logic
```

Download the repo and open `analytics/index.html`, or copy the three files from `analytics/` into your project.

## License

MIT
