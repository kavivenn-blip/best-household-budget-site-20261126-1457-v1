// page-monthly-budget.js — the monthly plan: every category under its
// pillar, with planned, spent and remaining. The month switcher swaps
// November/October. The totals row must equal income exactly (zero-based).
import { HOUSEHOLD, MONTHS, monthById, pillarTotals, monthSums } from './household-ledger-data.js';
import { formatRupiah, el, pillarDot } from './render-helpers.js';
import { drawPillarBars } from './chart-pillar-bars.js';

export function renderMonthlyBudget(root, state) {
  const month = monthById(state.monthId);
  const sums = monthSums(month);
  const pillars = pillarTotals(month);

  const head = el('div', 'page-head');
  head.append(
    el('p', 'kicker', `${HOUSEHOLD.name} household · ${month.label}`),
    el('h1', null, 'The monthly plan: every rupiah has a job.'),
    el('p', 'lede', 'Planned before the month starts, from the income that is actually coming in. Savings move first, on payday — they are a bill the household owes itself.'),
  );
  root.append(head);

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

  // Pillar summary bars.
  const barsCard = el('section', 'card chart-card wide-chart');
  barsCard.append(el('h2', null, 'Planned vs spent, by pillar'));
  const bars = el('canvas', 'chart-canvas bars-canvas');
  bars.setAttribute('aria-label', 'Bar chart of planned versus spent amounts by pillar');
  barsCard.append(bars);
  root.append(barsCard);

  // The full table, pillar by pillar.
  const tableWrap = el('div', 'table-wrap');
  const table = el('table', 'budget-table');
  const thead = el('thead');
  const headRow = el('tr');
  for (const label of ['Category', 'Planned', 'Spent', 'Remaining']) {
    headRow.append(el('th', null, label));
  }
  thead.append(headRow);
  table.append(thead);
  const tbody = el('tbody');
  for (const pillar of pillars) {
    const groupRow = el('tr', 'pillar-group-row');
    const groupCell = el('td', 'pillar-group-cell');
    groupCell.colSpan = 4;
    groupCell.append(pillarDot(pillar.colour), document.createTextNode(` ${pillar.name} — ${pillar.english}`));
    const groupTotal = el('span', 'pillar-group-total', `${formatRupiah(pillar.spent)} of ${formatRupiah(pillar.planned)}`);
    groupCell.append(groupTotal);
    groupRow.append(groupCell);
    tbody.append(groupRow);
    for (const cat of pillar.categories) {
      const remaining = cat.planned - cat.spent;
      const row = el('tr', 'budget-row');
      row.append(el('td', 'budget-category', cat.name));
      row.append(el('td', 'amount-cell', formatRupiah(cat.planned)));
      row.append(el('td', 'amount-cell', formatRupiah(cat.spent)));
      const remainingCell = el('td', `amount-cell${remaining < 0 ? ' over-cell' : ''}`, remaining < 0 ? `−${formatRupiah(-remaining)} over` : formatRupiah(remaining));
      row.append(remainingCell);
      tbody.append(row);
    }
  }
  const foot = el('tfoot');
  const totalRow = el('tr', 'total-row');
  totalRow.append(el('td', null, `Total — ${month.label}`));
  totalRow.append(el('td', 'amount-cell', formatRupiah(sums.planned)));
  totalRow.append(el('td', 'amount-cell', formatRupiah(sums.spent)));
  totalRow.append(el('td', 'amount-cell', formatRupiah(sums.remaining)));
  foot.append(totalRow);
  table.append(tbody, foot);
  tableWrap.append(table);
  root.append(tableWrap);

  const note = el('aside', 'decision-strip');
  note.append(
    el('p', 'decision-label', 'How the month closes'),
    el('p', 'decision-text', month.note),
  );
  root.append(note);

  const check = el('p', 'reconcile-note', `Planned ${formatRupiah(sums.planned)} = income ${formatRupiah(month.incomeTotal)} — Rp0 unassigned. Spent ${formatRupiah(sums.spent)} leaves ${formatRupiah(sums.remaining)} still unspent.`);
  root.append(check);

  drawPillarBars(bars, pillars);
}
