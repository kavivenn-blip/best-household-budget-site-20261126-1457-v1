// page-spending-ledger.js — the November transaction ledger: search,
// filter by pillar, sort by date or amount, and an add-transaction form
// that really adds a row and updates the totals shown on this page.
import { HOUSEHOLD, NOVEMBER_TRANSACTIONS, monthById, monthSums } from './household-ledger-data.js';
import { formatRupiah, formatDateLong, el, pillarDot } from './render-helpers.js';
import { PILLARS } from './household-ledger-data.js';

export function renderSpendingLedger(root, state) {
  const month = monthById('november');
  const sums = monthSums(month);
  // A working copy: adding a transaction updates this list and the totals.
  let rows = NOVEMBER_TRANSACTIONS.map((t) => ({ ...t }));

  const head = el('div', 'page-head');
  head.append(
    el('p', 'kicker', `${HOUSEHOLD.name} household · November 2026`),
    el('h1', null, 'Every rupiah, written down.'),
    el('p', 'lede', 'Thirty-one transactions in November. Each one sits in exactly one category, and the rows add up to the category totals on the Budget page — check them.'),
  );
  root.append(head);

  const totals = el('p', 'ledger-totals');
  const renderTotals = () => {
    const spent = rows.reduce((s, t) => s + t.amount, 0);
    totals.textContent = `${rows.length} transactions · ${formatRupiah(spent)} spent on living (savings transfers live on the Goals page, not here).`;
  };
  root.append(totals);

  // Controls: search, pillar filter, sort.
  const controls = el('div', 'ledger-controls');
  const search = el('input', 'ledger-search');
  search.type = 'search';
  search.id = 'transaction-search';
  search.placeholder = 'Search — try “Pasar” or “school”';
  search.setAttribute('aria-label', 'Search transactions');
  const filter = el('select', 'ledger-filter');
  filter.id = 'pillar-filter';
  filter.setAttribute('aria-label', 'Filter by pillar');
  filter.append(el('option', null, 'All pillars'));
  for (const pillar of PILLARS) {
    const option = el('option', null, `${pillar.name} — ${pillar.english}`);
    option.value = pillar.id;
    filter.append(option);
  }
  const sort = el('select', 'ledger-sort');
  sort.id = 'ledger-sort';
  sort.setAttribute('aria-label', 'Sort transactions');
  for (const [value, label] of [['date-desc', 'Newest first'], ['date-asc', 'Oldest first'], ['amount-desc', 'Largest first'], ['amount-asc', 'Smallest first']]) {
    const option = el('option', null, label);
    option.value = value;
    sort.append(option);
  }
  controls.append(search, filter, sort);
  root.append(controls);

  const tableWrap = el('div', 'table-wrap');
  const table = el('table', 'ledger-table');
  const thead = el('thead');
  const headRow = el('tr');
  for (const label of ['Date', 'What', 'Category', 'Amount']) headRow.append(el('th', null, label));
  thead.append(headRow);
  table.append(thead);
  const tbody = el('tbody');
  tbody.id = 'ledger-body';
  table.append(tbody);
  tableWrap.append(table);
  root.append(tableWrap);
  const emptyNote = el('p', 'ledger-empty', 'No transactions match that search.');
  emptyNote.hidden = true;
  root.append(emptyNote);

  const renderRows = () => {
    const query = search.value.trim().toLowerCase();
    const pillarId = filter.value === 'All pillars' ? null : filter.value;
    let shown = rows.filter((t) => {
      const matchesText = !query || t.description.toLowerCase().includes(query) || t.category.toLowerCase().includes(query);
      const matchesPillar = !pillarId || t.pillar === pillarId;
      return matchesText && matchesPillar;
    });
    const key = sort.value;
    shown = [...shown].sort((a, b) => {
      if (key === 'date-asc') return a.date.localeCompare(b.date);
      if (key === 'date-desc') return b.date.localeCompare(a.date);
      if (key === 'amount-asc') return a.amount - b.amount;
      return b.amount - a.amount;
    });
    tbody.replaceChildren();
    for (const t of shown) {
      const pillar = PILLARS.find((p) => p.id === t.pillar);
      const row = el('tr', 'ledger-row');
      row.append(el('td', 'ledger-date', formatDateLong(t.date)));
      const what = el('td', 'ledger-what', t.description);
      row.append(what);
      const cat = el('td', 'ledger-category');
      cat.append(pillarDot(pillar.colour), document.createTextNode(` ${t.category}`));
      row.append(cat);
      row.append(el('td', 'amount-cell', formatRupiah(t.amount)));
      tbody.append(row);
    }
    emptyNote.hidden = shown.length > 0;
    const spent = rows.reduce((s, t) => s + t.amount, 0);
    totals.textContent = `${rows.length} transactions · ${formatRupiah(spent)} spent on living (savings transfers live on the Goals page, not here).`;
  };
  search.addEventListener('input', renderRows);
  filter.addEventListener('change', renderRows);
  sort.addEventListener('change', renderRows);

  // Add-transaction form. It validates, appends a row, and re-renders.
  const formCard = el('section', 'card add-form-card');
  formCard.append(el('h2', null, 'Add a transaction'));
  const form = el('form', 'add-form');
  form.id = 'add-transaction-form';
  const dateInput = el('input', 'form-input');
  dateInput.type = 'date';
  dateInput.id = 'add-date';
  dateInput.value = '2026-11-28';
  dateInput.required = true;
  const descInput = el('input', 'form-input');
  descInput.type = 'text';
  descInput.id = 'add-description';
  descInput.placeholder = 'What was it?';
  descInput.required = true;
  const catSelect = el('select', 'form-input');
  catSelect.id = 'add-category';
  for (const cat of month.categories.filter((c) => c.pillar !== 'tabungan')) {
    const option = el('option', null, cat.name);
    option.value = cat.name;
    catSelect.append(option);
  }
  const amountInput = el('input', 'form-input');
  amountInput.type = 'number';
  amountInput.id = 'add-amount';
  amountInput.placeholder = 'Amount (Rp)';
  amountInput.min = '1000';
  amountInput.step = '1000';
  amountInput.required = true;
  const submit = el('button', 'form-button', 'Add to the ledger');
  submit.type = 'submit';
  form.append(dateInput, descInput, catSelect, amountInput, submit);
  const formNote = el('p', 'card-note', 'New rows join the table above at once, and the totals change with them. Nothing here is a picture of a form — it works.');
  formCard.append(form, formNote);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const category = month.categories.find((c) => c.name === catSelect.value);
    const amount = Math.round(Number(amountInput.value));
    if (!category || !Number.isFinite(amount) || amount <= 0) return;
    rows = [...rows, {
      date: dateInput.value || '2026-11-28',
      description: descInput.value.trim() || 'Untitled',
      category: category.name,
      pillar: category.pillar,
      amount,
    }];
    descInput.value = '';
    amountInput.value = '';
    renderRows();
  });
  root.append(formCard);

  renderRows();
  renderTotals();
}
