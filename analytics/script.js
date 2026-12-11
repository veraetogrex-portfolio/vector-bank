// VECTOR Bank · Analytics — zero dependencies.
// <section class="vb" data-assets="assets/"></section> becomes Mira Hale's bank for Dec 1–28, 2026.
// Overview: the balance, money in and out, the daily balance chart (pick a day), recent payments, the December limits.
// Spending: categories as a ring (pick one: the weeks, places and payments follow it).
// Cash Flow: income and expenses in pairs by week (pick a week: its row in the table lights up).
// Budgets: three limits as bars (pick one: the detail beside it shows spent, left and the weeks).
// Every number on a screen is summed from the one list of payments below.
;(() => {
  'use strict';

  const svg = (d, o = {}) => `<svg width="${o.s || 18}" height="${o.s || 18}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${o.w || 1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const P = {
    overview: '<rect x="3" y="3" width="7.5" height="9" rx="2"/><rect x="13.5" y="3" width="7.5" height="5.5" rx="2"/><rect x="3" y="15" width="7.5" height="6" rx="2"/><rect x="13.5" y="11.5" width="7.5" height="9.5" rx="2"/>',
    spending: '<path d="M12 3a9 9 0 1 0 9 9h-9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
    cashflow: '<path d="M5 20V11M10 20V6M15 20v-7M20 20V4"/>',
    budgets: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5V12l6 6"/>',
    cards: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h4"/>',
    savings: '<path d="M5 11a7 6 0 0 1 13.5-1.5H20v4l-2 1-1 3h-3v-2h-4v2H7l-1-3.5A6 6 0 0 1 5 11z"/><circle cx="15.5" cy="10.5" r=".6"/>',
    housing: '<path d="M4 11 12 4l8 7"/><path d="M6 9.5V20h12V9.5M10 20v-5h4v5"/>',
    groceries: '<path d="M3 4h2l2.2 10.5a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.2"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>',
    shopping: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    transport: '<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 10h14M8 20l1.5-3M16 20l-1.5-3"/><circle cx="8.5" cy="13.5" r=".8"/><circle cx="15.5" cy="13.5" r=".8"/>',
    other: '<circle cx="6" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="18" cy="12" r="1.4"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    shield: '<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="m9 12 2 2 4-4"/>',
  };

  const NAV = [['overview', 'Overview'], ['spending', 'Spending'], ['cashflow', 'Cash Flow'], ['budgets', 'Budgets']];
  const NAV_MORE = [['cards', 'Cards'], ['savings', 'Savings goals']];
  const PEOPLE = { mira: ['Mira Hale', 'mira.jpg'], lena: ['Lena Park', 'lena.jpg'], noa: ['Noa Reyes', 'noa.jpg'], tom: ['Tom Hale', 'dad.jpg'] };
  const CATS = {
    housing: { name: 'Housing', tone: '#B9A8F0' },
    groceries: { name: 'Groceries', tone: '#6BE3A4' },
    transport: { name: 'Transport', tone: '#8EC5FF' },
    shopping: { name: 'Shopping', tone: '#FFB585' },
    other: { name: 'Other', tone: '#CFC3B2' },
  };
  const LIMITS = { groceries: 800, transport: 500, shopping: 450 };
  const SHOPS = {
    maple: { name: 'Maple Lofts', mono: 'ML' }, fresh: { name: 'Fresh Market', pic: 'market.jpg' }, green: { name: 'Green Basket', mono: 'GB' },
    bakery: { name: 'Corner Bakery', pic: 'bakery.jpg' }, metro: { name: 'Metro card top-up', mono: 'M' }, taxi: { name: 'Northline Taxi', mono: 'NT' },
    fuel: { name: 'Harbor Station', mono: 'HS' }, books: { name: 'Linden Books', mono: 'LB' }, atelier: { name: 'Atelier Nord', mono: 'AN' },
    terrace: { name: 'Café Terrace', pic: 'terrace.jpg' }, ramen: { name: 'Hikari Ramen', pic: 'noodles.jpg' }, cinema: { name: 'Cinema Lumen', mono: 'CL' },
    north: { name: 'Northwind Studio', mono: 'NS', income: true },
  };
  const OPEN = 3520;   // the balance before Dec 1
  // [day of December, place, category, amount]; income is positive
  const TX = [
    [1, 'north', 'income', 2400], [1, 'maple', 'housing', -600], [2, 'metro', 'transport', -40], [3, 'green', 'groceries', -67.2], [4, 'terrace', 'other', -32],
    [5, 'taxi', 'transport', -60], [6, 'fresh', 'groceries', -112.8], [7, 'ramen', 'other', -48],
    [8, 'atelier', 'shopping', -186], [9, 'bakery', 'groceries', -55.5], [10, 'metro', 'transport', -40], [11, 'cinema', 'other', -34], [12, 'fresh', 'groceries', -94.5],
    [12, 'books', 'shopping', -84], [13, 'taxi', 'transport', -50], [14, 'ramen', 'other', -56],
    [15, 'north', 'income', 2400], [15, 'maple', 'housing', -600], [17, 'metro', 'transport', -50], [18, 'green', 'groceries', -60], [20, 'terrace', 'other', -30],
    [22, 'bakery', 'groceries', -40.2], [22, 'fuel', 'transport', -71.4], [23, 'fresh', 'groceries', -71.3], [24, 'ramen', 'other', -41.4], [24, 'terrace', 'other', -18.6],
    [25, 'green', 'groceries', -52.1], [26, 'metro', 'transport', -40], [26, 'books', 'shopping', -42], [27, 'fresh', 'groceries', -86.4], [27, 'atelier', 'shopping', -48],
    [28, 'taxi', 'transport', -28.6],
  ];
  const WEEKS = [['Dec 1–7', 1, 7], ['Dec 8–14', 8, 14], ['Dec 15–21', 15, 21], ['Dec 22–28', 22, 28]];
  const DAYS = 28, PICK = 21;   // the chart's default day is the last one; the demo picks Dec 21

  const sum = rows => Math.round(rows.reduce((s, r) => s + r[3], 0) * 100) / 100;
  const spent = TX.filter(r => r[3] < 0);
  const ofCat = c => (c ? spent.filter(r => r[2] === c) : spent);
  const inWeek = ([, a, b]) => r => r[0] >= a && r[0] <= b;
  const INCOME = sum(TX.filter(r => r[3] > 0)), EXPENSES = -sum(spent), NET = INCOME - EXPENSES;
  const CAT_SUM = Object.fromEntries(Object.keys(CATS).map(c => [c, -sum(ofCat(c))]));
  const WEEK_IN = WEEKS.map(w => sum(TX.filter(r => r[3] > 0).filter(inWeek(w))));
  const WEEK_OUT = WEEKS.map(w => -sum(spent.filter(inWeek(w))));
  const BAL = Array.from({ length: DAYS }, (_, i) => OPEN + sum(TX.filter(r => r[0] <= i + 1)));   // closing balance of Dec 1…28
  const WEEK_END = WEEKS.map(([, , b]) => BAL[b - 1]);
  const LIM_TOTAL = Object.values(LIMITS).reduce((s, v) => s + v, 0), LIM_SPENT = Object.keys(LIMITS).reduce((s, c) => s + CAT_SUM[c], 0);

  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const usd = v => (v < 0 ? '−' : '') + '$' + Math.round(Math.abs(v)).toLocaleString('en-US');
  const signed = v => (v < 0 ? '−' : '+') + '$' + Math.round(Math.abs(v)).toLocaleString('en-US');
  const cents = v => (v < 0 ? '−' : '+') + '$' + Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2 });
  const pct = (a, b) => Math.round(a / b * 100) + '%';
  const day = d => `Dec ${d}`;
  const STEP = [0, 55, 100, 135, 160, 180, 195, 207, 216];   // a wave, not a metronome: each next item comes a little sooner (ms)
  let A = 'assets/';
  const img = (cls, f, alt = '') => `<img class="${cls}" src="${esc(A + f)}" alt="${esc(alt)}" draggable="false">`;
  const ava = (who, cls = 'vb-ava') => img(cls, PEOPLE[who][1], PEOPLE[who][0]);
  const logo = id => { const s = SHOPS[id]; return s.pic ? img('vb-logo', s.pic, s.name) : `<span class="vb-logo is-mono${s.income ? ' is-in' : ''}">${s.mono}</span>`; };
  const catIcon = (c, s = 15) => `<span class="vb-cat-i" style="--tone:${CATS[c].tone}">${svg(P[c], { s })}</span>`;
  const txRow = ([d, id, c, v]) => `<li>${logo(id)}<span><b>${SHOPS[id].name}</b><i>${c === 'income' ? 'Income' : CATS[c].name} · ${day(d)}</i></span><em class="${v > 0 ? 'is-in' : ''}">${cents(v)}</em></li>`;
  const latest = rows => rows.map((r, k) => [r, k]).sort((a, b) => b[0][0] - a[0][0] || b[1] - a[1]).map(x => x[0]);
  const kpi = (cls, title, sub, value, foot) => `<div class="vb-card vb-kpi ${cls}"><div class="vb-ch"><div><h2>${title}</h2><p>${sub}</p></div></div><b class="vb-kv">${value}</b><p class="vb-kf">${foot}</p></div>`;

  // ——— shell ———
  const TITLES = {
    overview: ['Good evening, Mira', 'Monday, Dec 28 · statement closes Dec 31'],
    spending: ['Spending', `Dec 1–28 · ${spent.length} purchases · ${usd(EXPENSES)}`],
    cashflow: ['Cash Flow', 'Dec 1–28 · money in and out by week'],
    budgets: ['Budgets', 'December limits · 3 days left'],
  };
  const side = () => `<aside class="vb-side">
    <div class="vb-brand"><span class="vb-mark">${svg('<path d="M4 6l8 13 8-13"/><path d="M8.5 6 12 12l3.5-6"/>', { s: 18, w: 2.2 })}</span><span><b>VECTOR</b><i>Bank</i></span></div>
    <nav class="vb-nav" aria-label="Sections">${NAV.map(([id, l]) => `<button class="vb-nav-b" data-go="${id}">${svg(P[id], { s: 19 })}<span>${l}</span></button>`).join('')}
      ${NAV_MORE.map(([id, l]) => `<button class="vb-nav-b is-quiet">${svg(P[id], { s: 19 })}<span>${l}</span>${id === 'savings' ? '<em>2</em>' : ''}</button>`).join('')}</nav>
    <div class="vb-side-sec">
      <p class="vb-side-h">Send again</p>
      ${['lena', 'noa', 'tom'].map(w => `<button class="vb-person">${ava(w)}<span><b>${PEOPLE[w][0]}</b><i>${{ lena: 'Dinner split · Dec 24', noa: 'Movie night · Dec 11', tom: 'Gift · Dec 19' }[w]}</i></span></button>`).join('')}
    </div>
    <div class="vb-side-foot">
      <div class="vb-safe">${svg(P.shield, { s: 16 })}<span><b>Protected</b><i>Card alerts on</i></span></div>
      <button class="vb-quiet">${svg(P.settings, { s: 16 })}<span>Settings</span></button>
    </div>
  </aside>`;
  const top = () => `<header class="vb-top">
    <div class="vb-hello"><b data-title></b><i data-sub></i></div>
    <button class="vb-period">${svg(P.cal, { s: 16 })}<span>Dec 1–28</span>${svg(P.chev, { s: 14 })}</button>
    <label class="vb-search">${svg(P.search, { s: 16 })}<input type="search" placeholder="Search payments, people" aria-label="Search payments and people"></label>
    <button class="vb-bell" aria-label="Notifications">${svg(P.bell, { s: 18 })}<i></i></button>
    <span class="vb-me">${ava('mira')}<span><b>Mira Hale</b><i>Everyday •• 4821</i></span></span>
  </header>`;

  // ——— Overview: the daily balance chart ———
  const CW = 760, CH = 496, PAD = { l: 54, r: 26, t: 22, b: 34 }, YMIN = 4000, YMAX = 6500;
  const cx = d => PAD.l + (d - 1) / (DAYS - 1) * (CW - PAD.l - PAD.r);
  const cy = v => PAD.t + (1 - (v - YMIN) / (YMAX - YMIN)) * (CH - PAD.t - PAD.b);
  const overview = () => {
    const pts = BAL.map((v, i) => [cx(i + 1), cy(v)]);
    const line = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
    const area = `${line} L${cx(DAYS).toFixed(1)} ${CH - PAD.b} L${cx(1).toFixed(1)} ${CH - PAD.b} Z`;
    const grid = [4000, 4500, 5000, 5500, 6000, 6500].map(v => `<line x1="${PAD.l}" x2="${CW - PAD.r}" y1="${cy(v)}" y2="${cy(v)}"/><text x="${PAD.l - 10}" y="${cy(v) + 4}" text-anchor="end">${v % 1000 ? '' : usd(v)}</text>`).join('');
    const xl = [1, 7, 14, 21, 28].map(d => `<text x="${cx(d)}" y="${CH - 10}" text-anchor="middle">${day(d)}</text>`).join('');
    const pay = TX.filter(r => r[3] > 0).map(([d, , , v]) => `<g class="vb-flag" transform="translate(${cx(d)} ${cy(BAL[d - 1]) - 16})"><rect x="-30" y="-20" width="60" height="20" rx="10"/><text y="-6" text-anchor="middle">+${usd(v)}</text></g>`).join('');
    const may = TX.filter(r => r[3] > 0).length;
    return `<section class="vb-view" data-v="overview" aria-label="Overview">
    ${kpi('vb-k-bal', 'Balance', 'Everyday •• 4821 · Dec 28', usd(BAL[DAYS - 1]), `<span class="vb-pill">${svg(P.up, { s: 13 })}${signed(NET)} since Dec 1</span><span>from ${usd(OPEN)}</span>`)}
    ${kpi('vb-k-in', 'Income', `${may} deposits · Northwind Studio`, usd(INCOME), `<span class="vb-arrow is-in">${svg(P.up, { s: 14 })}</span>Paid Dec 1 and Dec 15`)}
    ${kpi('vb-k-out', 'Expenses', `${spent.length} purchases · ${pct(EXPENSES, INCOME)} of income`, usd(EXPENSES), `<span class="vb-arrow">${svg(P.down, { s: 14 })}</span>Biggest: Housing ${usd(CAT_SUM.housing)}`)}
    <div class="vb-card vb-trend">
      <div class="vb-ch"><div><h2>Balance · Dec 1–28</h2><p>Closing balance by day · tap a day</p></div>
        <div class="vb-read"><i data-read-d></i><b data-read-v></b><em data-read-n></em></div></div>
      <div class="vb-plot" style="width:${CW}px;height:${CH}px">
        <svg width="${CW}" height="${CH}" viewBox="0 0 ${CW} ${CH}" aria-hidden="true">
          <defs><linearGradient id="vb-area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6BE3A4" stop-opacity=".34"/><stop offset="1" stop-color="#6BE3A4" stop-opacity="0"/></linearGradient></defs>
          <g class="vb-grid">${grid}</g><g class="vb-xl">${xl}</g>
          <path class="vb-area" d="${area}"/><path class="vb-line" d="${line}"/>
          <line class="vb-guide" data-guide x1="0" x2="0" y1="${PAD.t - 6}" y2="${CH - PAD.b}"/>
          ${pay}
          ${pts.map((p, i) => `<circle class="vb-pt" data-dot="${i + 1}" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.2"/>`).join('')}
        </svg>
        <span class="vb-halo" data-halo></span>
        <div class="vb-tip" data-tip><i data-tip-d></i><b data-tip-v></b></div>
        ${pts.map((p, i) => `<button class="vb-hit" data-pt="${i + 1}" style="left:${p[0].toFixed(1)}px;top:${p[1].toFixed(1)}px" aria-label="${day(i + 1)}: ${usd(BAL[i])}"></button>`).join('')}
      </div>
    </div>
    <div class="vb-card vb-recent">
      <div class="vb-ch"><div><h2>Recent</h2><p>Everyday •• 4821</p></div><button class="vb-ghost" data-go="spending">All</button></div>
      <ul class="vb-txl">${latest(TX).slice(0, 8).map(txRow).join('')}</ul>
    </div>
    <div class="vb-card vb-bmini">
      <div class="vb-ch"><div><h2>Budgets</h2><p>December limits · 3 days left</p></div><button class="vb-ghost" data-go="budgets">Open</button></div>
      <ul>${Object.keys(LIMITS).map(c => `<li style="--tone:${CATS[c].tone}">${catIcon(c, 14)}<span><b>${CATS[c].name}</b><i>${usd(CAT_SUM[c])} of ${usd(LIMITS[c])}</i></span><em>${pct(CAT_SUM[c], LIMITS[c])}</em><span class="vb-mbar"><i style="width:${(CAT_SUM[c] / LIMITS[c] * 100).toFixed(1)}%"></i></span></li>`).join('')}</ul>
    </div>
  </section>`;
  };

  // ——— Spending: the category ring ———
  const RR = 96, RC = 2 * Math.PI * RR, ORDER = Object.keys(CATS).sort((a, b) => CAT_SUM[b] - CAT_SUM[a]);
  const ring = () => {
    let at = 0;
    return ORDER.map((c, k) => {
      const len = CAT_SUM[c] / EXPENSES * RC, mid = (at + len / 2) / RC * 2 * Math.PI - Math.PI / 2;
      const g = `<g class="vb-seg" data-seg="${c}" style="--dx:${(Math.cos(mid) * 10).toFixed(1)}px;--dy:${(Math.sin(mid) * 10).toFixed(1)}px;--d:${STEP[k]}ms">
        <circle cx="130" cy="130" r="${RR}" stroke="${CATS[c].tone}" stroke-dasharray="${(len - 4).toFixed(1)} ${RC.toFixed(1)}" style="--len:${(len - 4).toFixed(1)}" transform="rotate(${(at / RC * 360 - 90).toFixed(2)} 130 130)"/></g>`;
      at += len; return g;
    }).join('');
  };
  const spending = () => `<section class="vb-view" data-v="spending" aria-label="Spending">
    <div class="vb-card vb-ringcard">
      <div class="vb-ch"><div><h2>By category</h2><p>Dec 1–28 · tap a category</p></div></div>
      <div class="vb-ringwrap"><svg class="vb-ring" width="260" height="260" viewBox="0 0 260 260" aria-hidden="true"><circle cx="130" cy="130" r="${RR}" class="vb-ring-bg"/>${ring()}</svg>
        <div class="vb-ring-t"><b data-ring-v></b><i data-ring-l></i></div></div>
      <div class="vb-legend-l">${ORDER.map(c => `<button class="vb-lg" data-cat="${c}" style="--tone:${CATS[c].tone}"><i></i><span>${CATS[c].name}</span><em>${pct(CAT_SUM[c], EXPENSES)}</em><b>${usd(CAT_SUM[c])}</b></button>`).join('')}</div>
      <p class="vb-ring-f"><span>Total <b>${usd(EXPENSES)}</b></span><span><b>${spent.length}</b> purchases</span><span><b>${usd(EXPENSES / DAYS)}</b> a day</span></p>
    </div>
    <div class="vb-card vb-weeks">
      <div class="vb-ch"><div><h2>Spending by week</h2><p data-wk-sub></p></div><span class="vb-key"><i class="is-all"></i>All<i class="is-cat" data-wk-key></i><span data-wk-name>Selected</span></span></div>
      <div class="vb-wcols">${WEEKS.map(([l], k) => `<div class="vb-wcol"><b data-wk-v="${k}"></b><span class="vb-wtrack" style="--v:${(WEEK_OUT[k] / 1000).toFixed(3)}"><i data-wk-fill="${k}"></i></span><em>${l}</em><small>${usd(WEEK_OUT[k])} total</small></div>`).join('')}</div>
    </div>
    <div class="vb-card vb-places">
      <div class="vb-ch"><div><h2>Top places</h2><p data-pl-sub></p></div></div>
      <ul data-places></ul>
    </div>
    <div class="vb-card vb-recent vb-sptx">
      <div class="vb-ch"><div><h2>Payments</h2><p data-tx-sub></p></div></div>
      <ul class="vb-txl" data-tx></ul>
    </div>
  </section>`;

  // ——— Cash Flow: pairs by week ———
  const FMAX = 3000;
  const cashflow = () => `<section class="vb-view" data-v="cashflow" aria-label="Cash Flow">
    ${kpi('vb-k-in', 'Income', '2 deposits · Northwind Studio', usd(INCOME), `<span class="vb-arrow is-in">${svg(P.up, { s: 14 })}</span>Salary, paid twice a month`)}
    ${kpi('vb-k-out', 'Expenses', `${spent.length} purchases · 4 weeks`, usd(EXPENSES), `<span class="vb-arrow">${svg(P.down, { s: 14 })}</span>${usd(EXPENSES / 4)} a week on average`)}
    ${kpi('vb-k-net', 'Net cash flow', 'Income minus expenses', signed(NET), `<span class="vb-pill">${pct(NET, INCOME)} of income kept</span>`)}
    <div class="vb-card vb-flow">
      <div class="vb-ch"><div><h2>Income vs expenses</h2><p>By week · tap a week</p></div><span class="vb-key"><i class="is-in"></i>Income<i class="is-exp"></i>Expenses</span></div>
      <div class="vb-fplot">
        <div class="vb-fgrid">${[3000, 2000, 1000, 0].map(v => `<span><em>${v ? '$' + v / 1000 + 'k' : '$0'}</em></span>`).join('')}</div>
        <div class="vb-fcols">${WEEKS.map(([l], k) => `<button class="vb-fgrp" data-week="${k + 1}" aria-label="${l}: income ${usd(WEEK_IN[k])}, expenses ${usd(WEEK_OUT[k])}">
          <span class="vb-fbars"><span class="vb-fb is-in" style="--v:${(WEEK_IN[k] / FMAX).toFixed(3)};--d:${STEP[k * 2]}ms"><b>${usd(WEEK_IN[k])}</b></span><span class="vb-fb is-exp" style="--v:${(WEEK_OUT[k] / FMAX).toFixed(3)};--d:${STEP[k * 2 + 1]}ms"><b>${usd(WEEK_OUT[k])}</b></span></span>
          <em>${l}</em><small class="${WEEK_IN[k] - WEEK_OUT[k] < 0 ? 'is-neg' : ''}">Net ${signed(WEEK_IN[k] - WEEK_OUT[k])}</small></button>`).join('')}</div>
      </div>
    </div>
    <div class="vb-card vb-table">
      <div class="vb-trow is-head"><span>Week</span><span>Income</span><span>Expenses</span><span>Net</span><span>Balance</span></div>
      ${WEEKS.map(([l], k) => `<div class="vb-trow" data-row="${k + 1}"><span>${l}</span><span>${WEEK_IN[k] ? '+' + usd(WEEK_IN[k]) : '—'}</span><span>−${usd(WEEK_OUT[k])}</span><b class="${WEEK_IN[k] - WEEK_OUT[k] < 0 ? 'is-neg' : 'is-pos'}">${signed(WEEK_IN[k] - WEEK_OUT[k])}</b><span>${usd(WEEK_END[k])}</span></div>`).join('')}
    </div>
    <div class="vb-card vb-recent vb-income">
      <div class="vb-ch"><div><h2>Money in</h2><p>Dec 1–28</p></div></div>
      <ul class="vb-txl">${TX.filter(r => r[3] > 0).map(txRow).join('')}</ul>
      <p class="vb-sh">Where it went</p>
      <div class="vb-stack">${ORDER.map(c => `<i style="flex:${CAT_SUM[c]};background:${CATS[c].tone}"></i>`).join('')}</div>
      <ul class="vb-where">${ORDER.map(c => `<li><i style="background:${CATS[c].tone}"></i><span>${CATS[c].name}</span><b>${usd(CAT_SUM[c])}</b></li>`).join('')}</ul>
    </div>
    <div class="vb-card vb-span">
      <div class="vb-ch"><div><h2>Balance</h2><p>Dec 1 → Dec 28</p></div></div>
      <div class="vb-span-r"><span><i>Opening</i><b>${usd(OPEN)}</b></span>${svg(P.right, { s: 20 })}<span><i>Closing</i><b>${usd(BAL[DAYS - 1])}</b></span></div>
      <span class="vb-pill">${svg(P.up, { s: 13 })}${signed(NET)}</span>
    </div>
  </section>`;

  // ——— Budgets: three limits ———
  const budgets = () => `<section class="vb-view" data-v="budgets" aria-label="Budgets">
    <div class="vb-card vb-blist">
      <div class="vb-ch"><div><h2>By category</h2><p>Spent of the limit · tap a row</p></div></div>
      ${Object.keys(LIMITS).map((c, k) => `<button class="vb-brow" data-bud="${c}" style="--tone:${CATS[c].tone};--d:${STEP[k * 2]}ms">
        <span class="vb-brow-h">${catIcon(c, 17)}<b>${CATS[c].name}</b><i>${usd(CAT_SUM[c])} of ${usd(LIMITS[c])}</i><em>${pct(CAT_SUM[c], LIMITS[c])}</em></span>
        <span class="vb-btrack"><i class="vb-bfill" style="width:${(CAT_SUM[c] / LIMITS[c] * 100).toFixed(1)}%"></i></span>
        <span class="vb-brow-f"><span>${usd(LIMITS[c] - CAT_SUM[c])} left</span><span>${ofCat(c).length} purchases</span></span></button>`).join('')}
    </div>
    <div class="vb-card vb-bsum">
      <div class="vb-ch"><div><h2>December limits</h2><p>Groceries, Transport and Shopping · Dec 1–31</p></div><span class="vb-pill">${svg(P.cal, { s: 13 })}3 days left</span></div>
      <div class="vb-bstats"><span><i>Limits</i><b>${usd(LIM_TOTAL)}</b></span><span><i>Spent</i><b>${usd(LIM_SPENT)}</b></span><span><i>Left</i><b class="is-good">${usd(LIM_TOTAL - LIM_SPENT)}</b></span><span><i>Used</i><b>${pct(LIM_SPENT, LIM_TOTAL)}</b></span></div>
      <span class="vb-btot"><i style="width:${(LIM_SPENT / LIM_TOTAL * 100).toFixed(1)}%"></i></span>
    </div>
    <div class="vb-card vb-bdet">
      <div class="vb-ch"><div><h2 data-bd-name></h2><p>December · limit <span data-bd-lim></span></p></div><span data-bd-icon></span></div>
      <div class="vb-bd-big"><b data-bd-spent></b><span class="vb-pill" data-bd-left></span></div>
      <span class="vb-btrack is-big"><i class="vb-bfill" data-bd-fill></i></span>
      <p class="vb-bd-pace" data-bd-pace></p>
      <p class="vb-sh">By week</p>
      <div class="vb-bweeks">${WEEKS.map(([l], k) => `<span><b data-bw-v="${k}"></b><span class="vb-bwt"><i data-bw="${k}"></i></span><em>${l.replace('Dec ', '')}</em></span>`).join('')}</div>
      <p class="vb-sh">Latest</p>
      <ul class="vb-txl is-short" data-bd-tx></ul>
    </div>
  </section>`;

  const mount = (root) => {
    A = root.dataset.assets || A;
    root.innerHTML = `${img('vb-bg', 'home-bg.jpg')}<div class="vb-tint"></div><div class="vb-shell">${side()}<div class="vb-main">${top()}<div class="vb-views">${overview()}${spending()}${cashflow()}${budgets()}</div></div></div>`;
    const $ = s => root.querySelector(s), $$ = s => root.querySelectorAll(s);
    const st = { view: 'overview', day: DAYS, cat: null, week: null, bud: 'groceries' };
    let timers = [], countT = 0;
    const later = (fn, ms) => { timers.push(setTimeout(fn, ms)); };
    // a number counts to its new value in 0.35 s
    const count = (el, to, fmt) => {
      cancelAnimationFrame(countT);
      const from = +el.dataset.n || to, t0 = performance.now(); el.dataset.n = to;
      if (root.classList.contains('is-instant')) { el.textContent = fmt(to); return; }
      const step = t => { const k = Math.min(1, (t - t0) / 350), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(from + (to - from) * e); if (k < 1) countT = requestAnimationFrame(step); };
      countT = requestAnimationFrame(step);
    };

    // Overview: the picked day lifts its point, the guide and the tip move to it, the readout counts to its balance
    const pick = (d, animate = true) => {
      st.day = d;
      const x = cx(d), y = cy(BAL[d - 1]), plot = $('.vb-plot');
      plot.style.setProperty('--x', x + 'px'); plot.style.setProperty('--y', y + 'px');
      plot.classList.toggle('is-left', d > DAYS - 4);
      $('[data-guide]').setAttribute('transform', `translate(${x.toFixed(1)} 0)`);
      $$('.vb-pt').forEach(p => p.classList.toggle('is-on', +p.dataset.dot === d));
      $$('.vb-hit').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.pt === d)));
      $('[data-tip-d]').textContent = day(d) + (d === DAYS ? ' · today' : '');
      $('[data-read-d]').textContent = day(d) + (d === DAYS ? ' · today' : '');
      const n = BAL[d - 1] - OPEN;
      $('[data-read-n]').textContent = `${signed(n)} vs Dec 1 opening`;
      if (animate) {
        count($('[data-tip-v]'), BAL[d - 1], usd); $('[data-read-v]').textContent = usd(BAL[d - 1]);
        plot.classList.remove('is-pick'); void plot.offsetWidth; plot.classList.add('is-pick'); later(() => plot.classList.remove('is-pick'), 500);
      } else {
        cancelAnimationFrame(countT); [$('[data-tip-v]'), $('[data-read-v]')].forEach(e => { e.textContent = usd(BAL[d - 1]); e.dataset.n = BAL[d - 1]; });
      }
    };

    // Spending: one category drives the ring, the weeks, the places and the payments
    const cat = (c) => {
      st.cat = c;
      $$('.vb-seg').forEach(g => { g.classList.toggle('is-sel', g.dataset.seg === c); g.classList.toggle('is-dim', !!c && g.dataset.seg !== c); });
      $$('.vb-lg').forEach(b => { b.setAttribute('aria-pressed', String(b.dataset.cat === c)); b.classList.toggle('is-dim', !!c && b.dataset.cat !== c); });
      const rows = ofCat(c), total = -sum(rows), name = c ? CATS[c].name : 'All categories';
      $('[data-ring-v]').textContent = usd(total);
      $('[data-ring-l]').textContent = c ? `${pct(total, EXPENSES)} · ${name}` : `${rows.length} purchases`;
      $('[data-ring-l]').style.color = c ? CATS[c].tone : '';
      $('[data-wk-sub]').textContent = c ? `${name} inside each week · ${usd(total)}` : `All categories · ${usd(EXPENSES)}`;
      $('[data-wk-key]').style.background = c ? CATS[c].tone : 'transparent';
      $('[data-wk-name]').textContent = c ? name : '';
      WEEKS.forEach((w, k) => {
        const v = -sum(rows.filter(inWeek(w)));
        $(`[data-wk-v="${k}"]`).textContent = usd(v);
        const f = $(`[data-wk-fill="${k}"]`); f.style.setProperty('--f', (v / WEEK_OUT[k]).toFixed(3)); f.style.background = c ? CATS[c].tone : '';
      });
      const by = {}; rows.forEach(([, id, , v]) => { (by[id] = by[id] || [0, 0]); by[id][0] -= v; by[id][1]++; });
      $('[data-pl-sub]').textContent = `${name} · Dec 1–28`;
      $('[data-places]').innerHTML = Object.entries(by).sort((a, b) => b[1][0] - a[1][0]).slice(0, 5).map(([id, [v, n]]) => `<li>${logo(id)}<span><b>${SHOPS[id].name}</b><i>${n} ${n > 1 ? 'payments' : 'payment'}</i></span><span class="vb-pbar"><i style="width:${(v / total * 100).toFixed(1)}%;background:${c ? CATS[c].tone : ''}"></i></span><em>${usd(v)}</em></li>`).join('');
      const shown = latest(rows).slice(0, 9);   // a category's whole list fits; all categories show the latest 9
      $('[data-tx-sub]').textContent = shown.length < rows.length ? `${name} · latest ${shown.length} of ${rows.length}` : `${name} · ${rows.length} purchases`;
      const tx = $('[data-tx]');
      tx.innerHTML = shown.map(txRow).join('');
      [...tx.children].forEach((li, k) => li.style.setProperty('--d', STEP[k] + 'ms'));
      tx.classList.remove('is-swap'); void tx.offsetWidth; tx.classList.add('is-swap');
    };

    // Cash Flow: a week lights its pair and its row
    const week = (n) => {
      st.week = n;
      $$('.vb-fgrp').forEach(g => { g.classList.toggle('is-sel', +g.dataset.week === n); g.classList.toggle('is-dim', !!n && +g.dataset.week !== n); g.setAttribute('aria-pressed', String(+g.dataset.week === n)); });
      $$('.vb-trow[data-row]').forEach(r => { r.classList.toggle('is-sel', +r.dataset.row === n); r.classList.toggle('is-dim', !!n && +r.dataset.row !== n); });
    };

    // Budgets: a limit row opens its detail beside the list
    const bud = (c, animate = true) => {
      st.bud = c;
      $$('.vb-brow').forEach(b => { b.classList.toggle('is-sel', b.dataset.bud === c); b.setAttribute('aria-pressed', String(b.dataset.bud === c)); });
      const s = CAT_SUM[c], l = LIMITS[c], rows = ofCat(c);
      $('[data-bd-name]').textContent = CATS[c].name;
      $('[data-bd-icon]').innerHTML = catIcon(c, 18);
      $('[data-bd-lim]').textContent = usd(l);
      $('[data-bd-spent]').innerHTML = `${usd(s)} <small>of ${usd(l)}</small>`;
      $('[data-bd-left]').textContent = `${usd(l - s)} left`;
      const f = $('[data-bd-fill]'); f.style.width = (s / l * 100).toFixed(1) + '%'; f.parentElement.style.setProperty('--tone', CATS[c].tone);
      $('[data-bd-pace]').textContent = `${pct(s, l)} used · ${usd((l - s) / 3)} a day for the last 3 days`;
      const wk = WEEKS.map(w => -sum(rows.filter(inWeek(w)))), mx = Math.max(...wk, 1);
      wk.forEach((v, k) => { $(`[data-bw-v="${k}"]`).textContent = usd(v); const b = $(`[data-bw="${k}"]`); b.style.setProperty('--v', (v / mx).toFixed(3)); b.style.background = CATS[c].tone; });
      $('[data-bd-tx]').innerHTML = latest(rows).slice(0, 4).map(txRow).join('');
      const d = $('.vb-bdet');
      if (animate) { d.classList.remove('is-swap'); void d.offsetWidth; d.classList.add('is-swap'); later(() => d.classList.remove('is-swap'), 600); }
    };

    // a new section: the old one fades out in 0.14 s, the new one's blocks rise one after another; its picks start from the default
    const go = (v, enter = true) => {
      const prev = $('.vb-view.is-on'), next = $(`.vb-view[data-v="${v}"]`);
      if (prev === next && enter) return;
      st.view = v; root.dataset.view = v;
      if (v === 'overview') pick(DAYS, false);
      if (v === 'spending') cat(null);
      if (v === 'cashflow') week(null);
      if (v === 'budgets') bud('groceries', false);
      $$('.vb-view').forEach(e => e.classList.toggle('is-on', e === next));
      if (enter && prev && prev !== next) {
        prev.classList.add('is-out'); later(() => prev.classList.remove('is-out'), 160);
        next.classList.remove('is-enter'); void next.offsetWidth; next.classList.add('is-enter'); later(() => next.classList.remove('is-enter'), 1050);   // every entrance is over by 0.97 s
      }
      $('[data-title]').textContent = TITLES[v][0]; $('[data-sub]').textContent = TITLES[v][1];
      $$('.vb-nav-b[data-go]').forEach(b => b.setAttribute('aria-current', b.dataset.go === v ? 'page' : 'false'));
    };
    const reset = () => {
      timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(countT);
      $$('.is-out, .is-enter, .is-pick, .is-swap').forEach(e => e.classList.remove('is-out', 'is-enter', 'is-pick', 'is-swap'));
      ['overview', 'spending', 'cashflow', 'budgets'].forEach(v => go(v, false));
      go('overview', false);
    };

    root.addEventListener('click', e => {
      const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
      const p = e.target.closest('[data-pt]'); if (p) return pick(+p.dataset.pt);
      const c = e.target.closest('[data-cat], [data-seg]'); if (c) { const id = c.dataset.cat || c.dataset.seg; return cat(st.cat === id ? null : id); }
      const w = e.target.closest('[data-week]'); if (w) return week(st.week === +w.dataset.week ? null : +w.dataset.week);
      const b = e.target.closest('[data-bud]'); if (b) return bud(b.dataset.bud);
    });

    $$('.vb-view').forEach(v => [...v.children].forEach((c, k) => c.style.setProperty('--k', k)));
    reset();
    root.vb = { go, pick, cat, week, bud, reset, state: st, PICK };
  };

  document.querySelectorAll('.vb').forEach(mount);
})();
