// page-dashboard.js — the cover page: November at a glance.
// Six KPIs, the pillar donut, planned-vs-spent bars, the month's decision,
// and the bills still open. The month switcher swaps November/October data.
import { HOUSEHOLD, MONTHS, BILLS, monthById, pillarTotals, monthSums } from './household-ledger-data.js';
import { formatRupiah, formatShort, el } from './render-helpers.js';
import { drawPillarDonut } from './chart-donut.js';
import { drawPillarBars } from './chart-pillar-bars.js';

export function renderDashboard(root, state) {
  const month = monthById(state.monthId);
  const sums = monthSums(month);
  const pillars = pillarTotals(month);
  const unpaid = BILLS.filter((b) => !b.paid);
  const paidCount = BILLS.filter((b) => b.paid).length;

  const head = el('div', 'page-head');
  head.append(
    el('p', 'kicker', `${HOUSEHOLD.name} household · ${HOUSEHOLD.city} · ${month.label}`),
    el('h1', null, 'One salary, two children, three words that run the house.'),
    el('p', 'lede', 'Sekolah, sembako, tabungan — school, groceries, savings. Every rupiah of this month’s Rp12.500.000 income has a named job.'),
  );
  root.append(head);

  // Month switcher.
  const switcher = el('div', 'month-switch');
  switcher.append(el('span', 'switch-label', 'Month:'));
  for (const [id, m] of Object.entries(MONTHS)) {
    const button = el('button', `switch-button${id === state.monthId ? ' active' : ''}`, m.shortLabel);
    button.type = 'button';
    button.setAttribute('aria-pressed', String(id === state.monthId));
    button.addEventListener('click', () => state.setMonth(id));
    switcher.append(button);
  }
  root.append(switcher);

  // Six KPIs.
  const kpis = el('section', 'kpi-grid');
  kpis.setAttribute('aria-label', 'This month in numbers');
  const kpiData = [
    { label: 'Income', value: formatRupiah(month.incomeTotal), note: `Salary ${formatShort(month.income[0].amount)} + catering ${formatShort(month.income[1].amount)}` },
    { label: 'Spent on living', value: formatRupiah(sums.spendingSpent), note: 'School, groceries, house, living' },
    { label: 'Moved to savings', value: formatRupiah(sums.savingsMoved), note: 'Four goals, moved on payday' },
    { label: 'Still unspent', value: formatRupiah(sums.remaining), note: 'Covers the 2 open bills (Rp190.000)' },
    { label: 'Bills paid', value: `${paidCount} of ${BILLS.length}`, note: 'Arisan + lunch top-up still open' },
    { label: 'Savings goals', value: '4 goals', note: 'Rp29.800.000 saved so far' },
  ];
  for (const kpi of kpiData) {
    const card = el('article', 'kpi-card');
    card.append(el('p', 'kpi-label', kpi.label), el('p', 'kpi-value', kpi.value), el('p', 'kpi-note', kpi.note));
    kpis.append(card);
  }
  root.append(kpis);

  // The month's decision, in one line — below the charts on the cover.
  const decision = el('aside', 'decision-strip');
  decision.append(
    el('p', 'decision-label', `The decision this month — ${month.shortLabel}`),
    el('p', 'decision-text', month.id === 'november'
      ? 'Groceries ran Rp60.000 over plan, so Rp60.000 moved from Eating out. Savings still moved in full. Nothing else changes.'
      : 'October ended Rp220.000 under plan; the Rp220.000 went straight to the emergency fund on 31 October.'),
  );

  // Charts side by side.
  const charts = el('div', 'chart-row');
  const donutCard = el('section', 'card chart-card');
  donutCard.append(el('h2', null, 'Where the money went'));
  const donut = el('canvas', 'chart-canvas donut-canvas');
  donut.setAttribute('aria-label', 'Donut chart of spending and savings by pillar');
  donutCard.append(donut, el('p', 'card-note', 'Shares of the Rp12.234.000 spent or moved in November.'));
  const barsCard = el('section', 'card chart-card');
  barsCard.append(el('h2', null, 'Planned vs spent, by pillar'));
  const bars = el('canvas', 'chart-canvas bars-canvas');
  bars.setAttribute('aria-label', 'Bar chart of planned versus spent amounts by pillar');
  barsCard.append(bars, el('p', 'card-note', 'Only Groceries & market went over its own line — and Eating out covered it.'));
  charts.append(donutCard, barsCard);
  root.append(charts);
  root.append(decision);

  // Bills still open.
  const bills = el('section', 'card bills-strip');
  bills.append(el('h2', null, 'Still open before the month ends'));
  const list = el('ul', 'bill-list');
  for (const bill of unpaid) {
    const item = el('li', 'bill-item');
    item.append(
      el('span', 'bill-name', bill.name),
      el('span', 'bill-due', `due ${bill.due}`),
      el('span', 'bill-amount', formatRupiah(bill.amount)),
    );
    list.append(item);
  }
  bills.append(list, el('p', 'card-note', 'Both are covered by the Rp266.000 still unspent — see the Bills page to mark them paid.'));
  root.append(bills);

  // Three pillars, as a footer strip.
  const pillarsStrip = el('section', 'pillar-strip');
  for (const pillar of pillars) {
    const block = el('div', 'pillar-block');
    block.style.borderTopColor = pillar.colour;
    block.append(
      el('p', 'pillar-name', pillar.name),
      el('p', 'pillar-english', pillar.english),
      el('p', 'pillar-amount', `${formatShort(pillar.spent)} of ${formatShort(pillar.planned)}`),
    );
    pillarsStrip.append(block);
  }
  root.append(pillarsStrip);

  drawPillarDonut(donut, pillars);
  drawPillarBars(bars, pillars);
}
