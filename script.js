// VECTOR Bank — zero dependencies.
// <section class="vb" data-assets="assets/"></section> becomes Mira Hale's personal bank on Sun, May 31, 2026.
// Overview: balance, the May budget, six months of spending, the Everyday card, categories and recent payments.
// Spending: one month by category; switching the month recounts the total and re-sorts the bars.
// Transactions: a category row opens the month's purchases of that category.
// Details: a purchase opens with its amount, category, time, card, receipt and place.
// Every total is summed from the lists below.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    overview: '<rect x="3" y="3" width="7.5" height="9" rx="2"/><rect x="13.5" y="3" width="7.5" height="5.5" rx="2"/><rect x="3" y="15" width="7.5" height="6" rx="2"/><rect x="13.5" y="11.5" width="7.5" height="9.5" rx="2"/>',
    spending: '<path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
    transactions: '<path d="M4 7h13l-3-3M20 17H7l3 3"/>',
    cards: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
    savings: '<path d="M5 11a7 6 0 0 1 13.5-1.5H20v4l-2 1-1 3h-3v-2h-4v2H7l-1-3.5A6 6 0 0 1 5 11z"/><circle cx="15.5" cy="10.5" r=".6"/>',
    groceries: '<path d="M3 4h2l2.2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.2"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>',
    shopping: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    dining: '<path d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10"/><path d="M17 21V3c-2 1.5-3 4-3 7v3h3"/>',
    transport: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14M8 20l1.5-3M16 20l-1.5-3"/><circle cx="8.5" cy="13.5" r=".8"/><circle cx="15.5" cy="13.5" r=".8"/>',
    other: '<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>',
    income: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    right: '<path d="m9 6 6 6-6 6"/>',
    left: '<path d="m15 6-6 6 6 6"/>',
    x: '<path d="M7 7l10 10M17 7 7 17"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    send: '<path d="M4 12 20 4l-6 16-3-7z"/><path d="m11 13 9-9"/>',
    snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="m9.5 4.5 2.5 2 2.5-2M9.5 19.5l2.5-2 2.5 2"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    split: '<path d="M6 4v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4"/><path d="M12 15v6"/>',
    flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    check: '<path d="m5 12 5 5 9-10"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
  };
  const NAV = [['overview', 'Overview'], ['spending', 'Spending'], ['transactions', 'Transactions']];
  const NAV_MORE = [['cards', 'Cards'], ['savings', 'Savings goals']];
  const PEOPLE = { mira: ['Mira Hale', 'mira.jpg'], lena: ['Lena Park', 'lena.jpg'], noa: ['Noa Reyes', 'noa.jpg'], tom: ['Tom Hale', 'dad.jpg'] };

  // categories: budget per month, colour on the bars
  const CATS = {
    groceries: { name: 'Groceries', budget: 420, tone: '#6BE3A4' },
    shopping: { name: 'Shopping', budget: 380, tone: '#9CC6FF' },
    dining: { name: 'Dining', budget: 280, tone: '#FFB585' },
    transport: { name: 'Transport', budget: 240, tone: '#EAD37E' },
    other: { name: 'Other', budget: 280, tone: '#A9B5AE' },
  };
  const BUDGET = Object.values(CATS).reduce((s, c) => s + c.budget, 0);
  // spending by month and category; the month total is their sum
  const MONTHS = ['Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'];
  const BY_MONTH = {
    Dec: { groceries: 372, shopping: 486, dining: 294, transport: 188, other: 170 },
    Jan: { groceries: 298, shopping: 244, dining: 216, transport: 236, other: 196 },
    Feb: { groceries: 318, shopping: 290, dining: 236, transport: 220, other: 196 },
    Mar: { groceries: 340, shopping: 360, dining: 250, transport: 210, other: 190 },
    Apr: { groceries: 356, shopping: 412, dining: 268, transport: 196, other: 188 },
    May: { groceries: 328, shopping: 300, dining: 242, transport: 214, other: 200 },
  };
  const COUNT = { Dec: 44, Jan: 33, Feb: 36, Mar: 39, Apr: 41, May: 37 };
  const total = m => Object.values(BY_MONTH[m]).reduce((s, v) => s + v, 0);
  const LONG = { Feb: 'February', Mar: 'March', Apr: 'April', May: 'May' };

  // merchants: photo or monogram
  const SHOPS = {
    fresh: { name: 'Fresh Market', pic: 'market.jpg', cat: 'groceries', where: '14 Harbor St' },
    basket: { name: 'Green Basket', mono: 'GB', cat: 'groceries' },
    crumb: { name: 'Crumb & Co', pic: 'bakery.jpg', cat: 'groceries' },
    corner: { name: 'Corner Grocer', mono: 'CG', cat: 'groceries' },
    hikari: { name: 'Hikari Ramen', pic: 'noodles.jpg', cat: 'dining' },
    terrace: { name: 'Café Terrace', pic: 'terrace.jpg', cat: 'dining' },
    metro: { name: 'Metro card top-up', mono: 'M', cat: 'transport' },
    taxi: { name: 'Northline Taxi', mono: 'NT', cat: 'transport' },
    linden: { name: 'Linden Books', mono: 'LB', cat: 'shopping' },
    salary: { name: 'Northwind Studio', mono: 'NS', cat: 'income' },
  };
  // [shop, date, time, amount]; income is positive
  const RECENT = [
    ['metro', 'May 30', '8:12 AM', -40],
    ['hikari', 'May 29', '7:40 PM', -38.5],
    ['salary', 'May 28', 'Salary', 4200],
    ['linden', 'May 26', '5:05 PM', -27.9],
    ['terrace', 'May 24', '11:20 AM', -18.6],
    ['fresh', 'May 20', '2:16 PM', -64],
    ['taxi', 'May 18', '11:52 PM', -16.4],
    ['basket', 'May 17', '6:48 PM', -42.8],
  ];
  // the May groceries, newest first; they sum to BY_MONTH.May.groceries
  const GROCERIES = [
    ['fresh', 'May 20', '2:16 PM', -64.00, 'Everyday •• 4821'],
    ['basket', 'May 17', '6:48 PM', -42.80, 'Everyday •• 4821'],
    ['corner', 'May 14', '9:02 AM', -21.30, 'Apple Pay · 4821'],
    ['fresh', 'May 11', '1:34 PM', -58.40, 'Everyday •• 4821'],
    ['crumb', 'May 8', '8:15 AM', -32.20, 'Apple Pay · 4821'],
    ['basket', 'May 5', '5:57 PM', -38.10, 'Everyday •• 4821'],
    ['fresh', 'May 2', '12:40 PM', -71.20, 'Everyday •• 4821'],
  ];
  const RECEIPT = [['Honeycrisp apples · 2 lb', 7.80], ['Sourdough loaf', 6.50], ['Wild salmon · 0.8 lb', 19.20], ['Greek yogurt × 2', 9.00], ['Baby spinach', 4.20], ['Coffee beans · 12 oz', 13.90], ['Cherry tomatoes', 3.40]];
  const BILLS = [['Rent share · Noa Reyes', 'Jun 1', 650], ['Gym membership', 'Jun 2', 39], ['Phone plan', 'Jun 4', 28], ['Music streaming', 'Jun 6', 11.99], ['Cloud storage', 'Jun 7', 2.99]];

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const money = (v, sign = false) => (v < 0 ? '−' : sign ? '+' : '') + '$' + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(v) && !sign ? 0 : 2, maximumFractionDigits: 2 });
  const usd = v => '$' + Math.round(v).toLocaleString('en-US');
  const cents = v => (v < 0 ? '−' : '+') + '$' + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2 });
  let A = 'assets/';
  const img = (cls, f, alt = '') => `<img class="${cls}" src="${esc(A + f)}" alt="${esc(alt)}" draggable="false">`;
  const ava = (who, cls = 'vb-ava') => img(cls, PEOPLE[who][1], PEOPLE[who][0]);
  const logo = (id, cls = 'vb-logo') => { const s = SHOPS[id]; return s.pic ? img(cls, s.pic, s.name) : `<span class="${cls} is-mono${s.cat === 'income' ? ' is-in' : ''}">${s.mono}</span>`; };
  const catIcon = (id, s = 15) => `<span class="vb-cat-i" style="--tone:${CATS[id] ? CATS[id].tone : '#6BE3A4'}">${svg(P[id], { s })}</span>`;
  const sumG = GROCERIES.reduce((s, r) => s + r[3], 0);
  const freshMay = GROCERIES.filter(r => r[0] === 'fresh');
  // the May groceries by week, summed from the same rows the table shows
  const WEEKS = [['May 1–7', 1, 7], ['8–14', 8, 14], ['15–21', 15, 21], ['22–31', 22, 31]].map(([w, a, b]) => [w, GROCERIES.filter(r => { const d = +r[1].split(' ')[1]; return d >= a && d <= b; }).reduce((s, r) => s - r[3], 0)]);
  const WEEK_MAX = Math.max(...WEEKS.map(w => w[1]));

  // ——— shell ———
  const side = () => `<aside class="vb-side">
    <div class="vb-brand"><span class="vb-mark">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', { s: 18, w: 2.2 })}</span><span><b>VECTOR</b><i>Bank</i></span></div>
    <nav class="vb-nav" aria-label="Sections">${NAV.map(([id, l]) => `<button class="vb-nav-b" data-go="${id}">${svg(P[id], { s: 19 })}<span>${l}</span></button>`).join('')}
      ${NAV_MORE.map(([id, l]) => `<button class="vb-nav-b is-quiet">${svg(P[id], { s: 19 })}<span>${l}</span>${id === 'savings' ? '<em>2</em>' : ''}</button>`).join('')}</nav>
    <div class="vb-side-sec">
      <p class="vb-side-h">Send again</p>
      ${['lena', 'noa', 'tom'].map(w => `<button class="vb-person">${ava(w)}<span><b>${PEOPLE[w][0]}</b><i>${{ lena: 'Dinner split · May 29', noa: 'Rent share · May 1', tom: 'Birthday · May 12' }[w]}</i></span></button>`).join('')}
    </div>
    <div class="vb-side-foot">
      <div class="vb-safe">${svg(P.shield, { s: 16 })}<span><b>Protected</b><i>Card alerts on</i></span></div>
      <button class="vb-quiet">${svg(P.settings, { s: 16 })}<span>Settings</span></button>
    </div>
  </aside>`;

  const top = () => `<header class="vb-top">
    <div class="vb-hello"><b>Good afternoon, Mira</b><i>Sunday, May 31 · statement closes in 1 day</i></div>
    <button class="vb-period">${svg(P.cal, { s: 16 })}<span data-period>May 2026</span>${svg(P.chev, { s: 14 })}</button>
    <label class="vb-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search payments, people" aria-label="Search payments and people"></label>
    <button class="vb-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="vb-me">${ava('mira')}<span><b>Mira Hale</b><i>Personal · Plus</i></span></span>
  </header>`;

  // ——— Overview ———
  const overview = () => {
    const may = total('May'), max = Math.max(...MONTHS.map(total));
    const r = 54, c = 2 * Math.PI * r, k = may / BUDGET;
    const cats = Object.keys(CATS).sort((a, b) => BY_MONTH.May[b] - BY_MONTH.May[a]);
    return `<section class="vb-view" data-v="overview" aria-label="Overview">
    <div class="vb-card vb-balance">
      <div class="vb-ch"><div><h2>Available balance</h2><p>Everyday and Savings</p></div><span class="vb-pill">${svg(P.income, { s: 13 })}+$4,200 May 28</span></div>
      <div class="vb-big">$4,820<sup>.00</sup></div>
      <div class="vb-accts"><span><i class="vb-dot"></i>Everyday •• 4821<b>$3,120.00</b></span><span><i class="vb-dot is-sav"></i>Savings •• 0917<b>$1,700.00</b></span></div>
      <div class="vb-acts"><button class="vb-btn">${svg(P.send, { s: 15 })}Send</button><button class="vb-ghost">${svg(P.plus, { s: 15 })}Add money</button></div>
    </div>
    <div class="vb-card vb-budget">
      <div class="vb-ch"><div><h2>May spending</h2><p>${COUNT.May} purchases · budget ${usd(BUDGET)}</p></div></div>
      <div class="vb-ringrow">
        <svg class="vb-ring" viewBox="0 0 132 132" aria-hidden="true"><circle cx="66" cy="66" r="${r}" class="vb-ring-bg"/><circle cx="66" cy="66" r="${r}" class="vb-ring-v" stroke-dasharray="${(c * k).toFixed(1)} ${c.toFixed(1)}"/></svg>
        <div class="vb-ring-t"><b>${usd(may)}</b><i>${Math.round(k * 100)}% of budget</i></div>
        <dl><div><dt>Left this month</dt><dd>${usd(BUDGET - may)}</dd></div><div><dt>vs April</dt><dd class="is-good">−${usd(total('Apr') - may)}</dd></div><div><dt>Daily average</dt><dd>$${(may / 31).toFixed(2)}</dd></div></dl>
      </div>
    </div>
    <div class="vb-cardwrap">
      <div class="vb-plastic"><span class="vb-pl-top"><b>VECTOR</b><i>Everyday</i></span><span class="vb-chip"></span><span class="vb-pl-num">•••• •••• •••• 4821</span><span class="vb-pl-bot"><b>MIRA HALE</b><i>08/29</i></span></div>
      <div class="vb-cardacts"><button class="vb-ghost">${svg(P.snow, { s: 15 })}Freeze</button><button class="vb-ghost">${svg(P.sliders, { s: 15 })}Limits</button><span>Contactless · on</span></div>
    </div>
    <div class="vb-card vb-chart">
      <div class="vb-ch"><div><h2>Spending</h2><p>Last 6 months · all categories</p></div><span class="vb-legend"><i></i>This month</span></div>
      <div class="vb-cols">${MONTHS.map(m => `<div class="vb-colm${m === 'May' ? ' is-now' : ''}"><b>${usd(total(m))}</b><span style="--v:${(total(m) / max).toFixed(3)}"></span><i>${m}</i></div>`).join('')}
        <div class="vb-budgetline" style="bottom:calc(26px + (100% - 52px) * ${(BUDGET / max).toFixed(3)})"><span>Budget ${usd(BUDGET)}</span></div></div>
    </div>
    <div class="vb-card vb-cats">
      <div class="vb-ch"><div><h2>Categories</h2><p>May · ${usd(may)}</p></div><button class="vb-ghost" data-go="spending">Details</button></div>
      <div class="vb-stack">${cats.map(id => `<i style="flex:${BY_MONTH.May[id]};background:${CATS[id].tone}"></i>`).join('')}</div>
      <ul>${cats.map(id => `<li>${catIcon(id, 14)}<span>${CATS[id].name}</span><b>${usd(BY_MONTH.May[id])}</b></li>`).join('')}</ul>
    </div>
    <div class="vb-card vb-recent">
      <div class="vb-ch"><div><h2>Recent</h2><p>Everyday •• 4821</p></div><button class="vb-ghost" data-go="transactions">All</button></div>
      <ul>${RECENT.map(([id, d, t, v]) => `<li>${logo(id)}<span><b>${SHOPS[id].name}</b><i>${SHOPS[id].cat === 'income' ? 'Income' : CATS[SHOPS[id].cat].name} · ${d}</i></span><em class="${v > 0 ? 'is-in' : ''}">${cents(v)}</em></li>`).join('')}</ul>
    </div>
  </section>`;
  };

  // ——— Spending ———
  const spending = () => `<section class="vb-view" data-v="spending" aria-label="Spending">
    <div class="vb-vh"><div><h1>Spending</h1><p>By category · Everyday and Savings</p></div>
      <div class="vb-seg" role="tablist" aria-label="Month">${['Feb', 'Mar', 'Apr', 'May'].map(m => `<button role="tab" data-month="${m}">${m}</button>`).join('')}</div></div>
    <div class="vb-card vb-bycat">
      <div class="vb-sumrow">
        <div class="vb-sum"><i data-sp-label>April spending</i><b data-sp-total>$1,420</b><span><em data-sp-delta></em><span data-sp-count></span></span></div>
        <div class="vb-minis">${MONTHS.map(m => `<span data-mini="${m}" style="--v:${(total(m) / 1510).toFixed(3)}"><i></i><em>${m}</em></span>`).join('')}</div>
      </div>
      <div class="vb-bars-h"><span>Category</span><span>Share</span><span>Spent</span></div>
      <div class="vb-bars">${Object.keys(CATS).map(id => `<button class="vb-bar" data-cat="${id}" style="--tone:${CATS[id].tone}">${catIcon(id, 16)}<span class="vb-bar-n"><b>${CATS[id].name}</b><i data-bar-sub></i></span><span class="vb-bar-t"><i data-bar-fill></i><em data-bar-budget></em></span><span class="vb-bar-p" data-bar-share></span><b class="vb-bar-v" data-bar-v></b>${svg(P.right, { s: 16 })}</button>`).join('')}</div>
    </div>
    <div class="vb-col">
      <div class="vb-card vb-budgets"><div class="vb-ch"><div><h2>Budgets</h2><p data-bud-sub>April · ${usd(BUDGET)} planned</p></div></div>
        <ul data-bud-list></ul></div>
      <div class="vb-card vb-bills"><div class="vb-ch"><div><h2>Coming up</h2><p>Bills in the next 7 days</p></div></div>
        <ul>${BILLS.map(([n, d, v]) => `<li><span class="vb-bill-d"><b>${d.split(' ')[1]}</b><i>${d.split(' ')[0]}</i></span><span>${n}</span><em>${cents(-v)}</em></li>`).join('')}</ul>
        <div class="vb-bills-t"><span>Due by Jun 7 · Everyday</span><b>${cents(-BILLS.reduce((s, b) => s + b[2], 0))}</b></div></div>
    </div>
  </section>`;

  // ——— Transactions ———
  const merchants = () => {
    const m = {}; GROCERIES.forEach(([id, , , v]) => { m[id] = (m[id] || 0) - v; });
    return Object.entries(m).sort((a, b) => b[1] - a[1]);
  };
  const transactions = () => `<section class="vb-view" data-v="transactions" aria-label="Transactions">
    <div class="vb-vh"><div><h1>Transactions</h1><p>Everyday •• 4821 · Savings •• 0917</p></div><button class="vb-ghost">${svg(P.download, { s: 15 })}Export CSV</button></div>
    <div class="vb-filters"><span class="vb-fchip">${svg(P.cal, { s: 14 })}May 2026${svg(P.x, { s: 13 })}</span><span class="vb-fchip is-cat">${catIcon('groceries', 13)}Groceries${svg(P.x, { s: 13 })}</span><button class="vb-fadd">${svg(P.plus, { s: 14 })}Filter</button>
      <span class="vb-fsum"><b>${GROCERIES.length} purchases</b> · ${cents(sumG)}</span></div>
    <div class="vb-card vb-list">
      <div class="vb-lh"><span>Merchant</span><span>Category</span><span>Paid with</span><span>Date</span><span>Amount</span></div>
      <ul>${GROCERIES.map(([id, d, t, v, card], i) => `<li><button class="vb-row" ${i === 0 ? 'data-open="fresh"' : ''} style="--i:${i}">${logo(id)}<span class="vb-row-n"><b>${SHOPS[id].name}</b><i>${t}</i></span><span class="vb-row-c">${catIcon('groceries', 13)}Groceries</span><span class="vb-row-k">${card}</span><span class="vb-row-d">${d}</span><em>${cents(v)}</em></button></li>`).join('')}</ul>
      <div class="vb-ltotal"><span>Groceries · May 1–31 · April was ${usd(BY_MONTH.Apr.groceries)}</span><b>${cents(sumG)}</b></div>
    </div>
    <div class="vb-col">
      <div class="vb-card vb-catcard" style="--tone:${CATS.groceries.tone}"><div class="vb-ch"><div><h2>Groceries · May</h2><p>${Math.round(-sumG / CATS.groceries.budget * 100)}% of the ${usd(CATS.groceries.budget)} budget</p></div>${catIcon('groceries', 16)}</div>
        <div class="vb-catbig">${usd(-sumG)}<i>${usd(CATS.groceries.budget + sumG)} left</i></div>
        <div class="vb-meter"><i style="width:${(-sumG / CATS.groceries.budget * 100).toFixed(1)}%"></i></div>
        <div class="vb-weeks">${WEEKS.map(([w, v]) => `<span><i style="--v:${(v / WEEK_MAX).toFixed(3)}"></i><b>${v ? '$' + v.toFixed(2) : '—'}</b><em>${w}</em></span>`).join('')}</div></div>
      <div class="vb-card vb-shops"><div class="vb-ch"><div><h2>Where you shop</h2><p>Groceries · May</p></div></div>
        <ul>${merchants().map(([id, v]) => `<li>${logo(id)}<span><b>${SHOPS[id].name}</b><i>${GROCERIES.filter(r => r[0] === id).length} ${GROCERIES.filter(r => r[0] === id).length > 1 ? 'visits' : 'visit'}</i></span><em>${money(-v).replace('−', '')}</em></li>`).join('')}</ul></div>
    </div>
  </section>`;

  // ——— Details ———
  const details = () => {
    const [, d, t, v, card] = GROCERIES[0];
    const avg = freshMay.reduce((s, r) => s - r[3], 0) / freshMay.length;
    return `<section class="vb-view" data-v="details" aria-label="Transaction details">
    <div class="vb-crumbs"><button class="vb-back" data-go="transactions" aria-label="Back to transactions">${svg(P.left, { s: 16 })}</button><span>Transactions</span>${svg(P.right, { s: 13 })}<span>Groceries · May</span>${svg(P.right, { s: 13 })}<b>Fresh Market</b></div>
    <div class="vb-card vb-txn">
      <div class="vb-hero">${img('vb-hero-img', 'market.jpg', 'Fresh Market produce stand')}<span class="vb-status">${svg(P.check, { s: 13, w: 2.2 })}Completed</span></div>
      <div class="vb-txn-head"><div><b>Fresh Market</b><i>${SHOPS.fresh.where} · in store</i></div><span class="vb-txn-v">${cents(v)}</span></div>
      <dl class="vb-facts">
        <div style="--i:0"><dt>Category</dt><dd>${catIcon('groceries', 14)}Groceries</dd></div>
        <div style="--i:1"><dt>Date</dt><dd>${svg(P.clock, { s: 15 })}${d} · ${t}</dd></div>
        <div style="--i:2"><dt>Card</dt><dd><span class="vb-minicard"></span>${card}</dd></div>
        <div style="--i:3"><dt>Reference</dt><dd>VB-0520-7741</dd></div>
      </dl>
      <div class="vb-txn-acts"><button class="vb-ghost">${svg(P.split, { s: 15 })}Split with Lena</button><button class="vb-ghost">${svg(P.receipt, { s: 15 })}Receipt</button><button class="vb-ghost">${svg(P.flag, { s: 15 })}Report a problem</button></div>
    </div>
    <div class="vb-col">
      <div class="vb-card vb-receipt"><div class="vb-ch"><div><h2>Receipt</h2><p>${RECEIPT.length} items · scanned at checkout</p></div></div>
        <ul>${RECEIPT.map(([n, p]) => `<li><span>${n}</span><b>$${p.toFixed(2)}</b></li>`).join('')}</ul>
        <div class="vb-rtotal"><span>Total</span><b>$${RECEIPT.reduce((s, r) => s + r[1], 0).toFixed(2)}</b></div></div>
      <div class="vb-card vb-visits"><div class="vb-ch"><div><h2>Fresh Market in May</h2><p>${freshMay.length} visits · average $${avg.toFixed(2)}</p></div></div>
        <div class="vb-map" aria-hidden="true"><svg viewBox="0 0 300 92" preserveAspectRatio="xMidYMid slice"><path d="M-10 70 C60 60 90 30 160 34 S260 70 310 40" class="vb-map-road"/><path d="M40 -5 L70 100M190 -5 L170 100M-5 22 H310" class="vb-map-st"/><path d="M230 -5 C240 30 250 60 300 80" class="vb-map-water"/></svg><span class="vb-map-pin">${svg(P.pin, { s: 18, w: 2 })}</span><span class="vb-map-cap">${SHOPS.fresh.where}</span></div>
        <ul>${freshMay.map(([, dd, , vv]) => `<li><span>${dd}</span><em>${cents(vv)}</em></li>`).join('')}</ul></div>
    </div>
  </section>`;
  };

  // ——— state ———
  const mount = (root) => {
    A = root.dataset.assets || 'assets/';
    root.innerHTML = `${img('vb-bg', 'bank-bg.jpg')}<div class="vb-tint"></div><div class="vb-shell">${side()}<main class="vb-main">${top()}<div class="vb-views">${overview()}${spending()}${transactions()}${details()}</div></main></div>`;
    const st = { view: 'overview', month: 'Apr' };
    let timers = [], countT = 0;
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };

    // the month: total, delta, mini chart, bars re-sorted by amount, budgets
    const month = (m) => {
      st.month = m;
      const t = total(m), i = MONTHS.indexOf(m), prev = MONTHS[i - 1], d = (t - total(prev)) / total(prev) * 100;
      root.querySelectorAll('[data-month]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.month === m)));
      root.querySelectorAll('[data-mini]').forEach(e => e.classList.toggle('is-sel', e.dataset.mini === m));
      root.querySelector('[data-sp-label]').textContent = `${LONG[m]} spending`;
      // the total counts to the new month in 0.6 s, with the bars; a static artboard shows the end
      const te = root.querySelector('[data-sp-total]'), from = +te.textContent.replace(/\D/g, '') || t;
      cancelAnimationFrame(countT);
      if (from === t || root.classList.contains('is-instant')) te.textContent = usd(t);
      else { const t0 = performance.now(); const step = () => { const k = Math.min(1, (performance.now() - t0) / 600), e = 1 - Math.pow(1 - k, 3); te.textContent = usd(from + (t - from) * e); if (k < 1) countT = requestAnimationFrame(step); }; countT = requestAnimationFrame(step); }
      const de = root.querySelector('[data-sp-delta]');
      de.textContent = `${d < 0 ? '−' : '+'}${Math.abs(d).toFixed(0)}% vs ${prev}`; de.classList.toggle('is-good', d < 0);
      root.querySelector('[data-sp-count]').textContent = `${COUNT[m]} purchases`;
      const order = Object.keys(CATS).sort((a, b) => BY_MONTH[m][b] - BY_MONTH[m][a]);
      // rows that change places pass as solid cards, the one moving up on top, so their labels never overlap
      const bars = root.querySelector('.vb-bars');
      if (!root.classList.contains('is-instant')) { bars.classList.add('is-sorting'); later(() => bars.classList.remove('is-sorting'), 680); }
      const top1 = BY_MONTH[m][order[0]];
      root.querySelectorAll('.vb-bar').forEach(b => {
        const id = b.dataset.cat, v = BY_MONTH[m][id], c = CATS[id];
        const was = +b.style.getPropertyValue('--rank') || 0;
        b.style.setProperty('--rank', order.indexOf(id));
        b.style.zIndex = order.indexOf(id) < was ? 2 : 1;
        b.style.setProperty('--w', (v / top1).toFixed(4));
        b.style.setProperty('--bud', Math.min(1, c.budget / top1).toFixed(4));
        b.classList.toggle('is-over', v > c.budget);
        b.querySelector('[data-bar-v]').textContent = usd(v);
        b.querySelector('[data-bar-share]').textContent = Math.round(v / t * 100) + '%';
        b.querySelector('[data-bar-sub]').textContent = v > c.budget ? `${usd(v - c.budget)} over budget` : `${usd(c.budget - v)} left of ${usd(c.budget)}`;
      });
      period();
      root.querySelector('[data-bud-sub]').textContent = `${LONG[m]} · ${usd(BUDGET)} planned`;
      root.querySelector('[data-bud-list]').innerHTML = Object.keys(CATS).map(id => { const v = BY_MONTH[m][id], b = CATS[id].budget; return `<li class="${v > b ? 'is-over' : ''}" style="--tone:${CATS[id].tone}"><span>${CATS[id].name}</span><span class="vb-bud-t"><i style="width:${Math.min(100, v / b * 100).toFixed(1)}%"></i></span><b>${Math.round(v / b * 100)}%</b></li>`; }).join('');
    };

    // the period in the top bar is the month on show: Spending's month there, May everywhere else
    const period = () => { root.querySelector('[data-period]').textContent = `${LONG[st.view === 'spending' ? st.month : 'May']} 2026`; };
    // a new section: the old one fades out in 0.14 s, the new one's blocks rise one after another
    const go = (v, enter = true) => {
      const prev = root.querySelector('.vb-view.is-on'), next = root.querySelector(`.vb-view[data-v="${v}"]`);
      st.view = v; root.dataset.view = v;
      root.querySelectorAll('.vb-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); later(() => prev.classList.remove('is-out'), 160);
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 1600);
      }
      period();
      const nav = v === 'details' ? 'transactions' : v;
      root.querySelectorAll('.vb-nav-b[data-go]').forEach(b => b.setAttribute('aria-current', b.dataset.go === nav ? 'page' : 'false'));
    };
    // the current month's column on the Overview chart lights up
    const intro = (delay = 0) => later(() => { const c = root.querySelector('.vb-colm.is-now'); c.classList.remove('is-ping'); void c.offsetWidth; c.classList.add('is-ping'); later(() => c.classList.remove('is-ping'), 900); }, delay);
    const reset = () => {
      timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(countT);
      root.querySelectorAll('.is-out, .is-enter, .is-ping').forEach(e => e.classList.remove('is-out', 'is-enter', 'is-ping'));
      month('Apr'); cancelAnimationFrame(countT); root.querySelector('[data-sp-total]').textContent = usd(total('Apr'));
      go('overview', false);
    };

    root.addEventListener('click', e => {
      const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
      const m = e.target.closest('[data-month]'); if (m) return month(m.dataset.month);
      const c = e.target.closest('.vb-bar[data-cat="groceries"]'); if (c && st.month === 'May') return go('transactions');   // the list holds the May groceries
      if (e.target.closest('[data-open]')) return go('details');
    });

    root.querySelectorAll('.vb-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    reset();
    root.vb = { go, month, intro, reset, state: st };
  };

  document.querySelectorAll('.vb').forEach(mount);
})();
