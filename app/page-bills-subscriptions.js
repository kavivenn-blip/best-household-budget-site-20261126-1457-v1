// page-bills-subscriptions.js — the month's bills: what is due, what is
// paid, and what is still open. The "Mark paid" button really marks a bill
// paid and updates the counts at the top of the page.
import { HOUSEHOLD, BILLS } from './household-ledger-data.js';
import { formatRupiah, el } from './render-helpers.js';

export function renderBills(root, state) {
  const bills = BILLS.map((b) => ({ ...b }));

  const head = el('div', 'page-head');
  head.append(
    el('p', 'kicker', `${HOUSEHOLD.name} household · November 2026`),
    el('h1', null, 'Bills: due, paid, and still open.'),
    el('p', 'lede', 'Nine bills in November. Seven are paid; the two still open are covered by the Rp266.000 the month has left unspent. Mark one paid and the counts change.'),
  );
  root.append(head);

  const summary = el('p', 'bills-summary');
  const renderSummary = () => {
    const paid = bills.filter((b) => b.paid);
    const open = bills.filter((b) => !b.paid);
    const paidTotal = paid.reduce((s, b) => s + b.amount, 0);
    const openTotal = open.reduce((s, b) => s + b.amount, 0);
    summary.textContent = `${paid.length} of ${bills.length} paid (${formatRupiah(paidTotal)}) · ${open.length} still open (${formatRupiah(openTotal)})`;
  };
  root.append(summary);
  renderSummary();

  const list = el('ul', 'bill-list-full');
  for (const bill of bills) {
    const item = el('li', `bill-row${bill.paid ? ' bill-paid' : ' bill-open'}`);
    const main = el('div', 'bill-main');
    main.append(el('span', 'bill-name', bill.name), el('span', 'bill-due', `due ${bill.due}`));
    const amount = el('span', 'bill-amount', formatRupiah(bill.amount));
    const status = el('span', 'bill-status', bill.paid ? `Paid ${bill.paidOn}` : 'Open');
    item.append(main, amount, status);
    if (!bill.paid) {
      const button = el('button', 'form-button bill-pay-button', 'Mark paid');
      button.type = 'button';
      button.addEventListener('click', () => {
        bill.paid = true;
        bill.paidOn = '28 Nov';
        item.classList.remove('bill-open');
        item.classList.add('bill-paid');
        status.textContent = 'Paid 28 Nov';
        button.remove();
        renderSummary();
      });
      item.append(button);
    }
    list.append(item);
  }
  root.append(list);

  const note = el('aside', 'decision-strip');
  note.append(
    el('p', 'decision-label', 'Why nothing here is late'),
    el('p', 'decision-text', 'Rent, school fees and internet are paid in the first week, when the salary lands. The two open bills fall due on the 28th and 30th — the catering weekend covers them.'),
  );
  root.append(note);
}
