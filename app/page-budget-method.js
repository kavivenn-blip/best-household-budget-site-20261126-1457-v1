// page-budget-method.js — how the budget is built, in plain language:
// the three pillars, why 50/30/20 does not fit this household, how the
// numbers are checked, and what happens when catering goes quiet.
import { HOUSEHOLD } from './household-ledger-data.js';
import { el } from './render-helpers.js';

export function renderBudgetMethod(root, state) {
  const head = el('div', 'page-head');
  head.append(
    el('p', 'kicker', `${HOUSEHOLD.name} household · Depok`),
    el('h1', null, 'How this budget is built.'),
    el('p', 'lede', 'No imported method, no app subscription, no spreadsheet with forty tabs. Three words, one rule, and a check that anyone can repeat with a calculator.'),
  );
  root.append(head);

  const sections = [
    {
      title: 'The three pillars',
      body: 'Every rupiah belongs to one of three pillars before the month starts. Sekolah — school: fees, transport, lunch money, books. Sembako — groceries and food: the market, eating out, cleaning. Tabungan — savings: moved on payday, before spending starts. Two smaller groups sit underneath: Rumah (rent, utilities, transport, health, phone) keeps the house running, and Hidup (outings, clothing, giving, streaming) keeps it a home. Five pillars on the charts; three words on the fridge.',
    },
    {
      title: 'The one rule: zero-based',
      body: 'Planned spending plus planned savings equals income, exactly. November: Rp12.500.000 in, Rp12.500.000 assigned, Rp0 left unassigned. If income falls — a quiet catering month — the pillars shrink in a fixed order: Hidup first, then Sembako treats, then Tabungan last. Sekolah never shrinks.',
    },
    {
      title: 'Why not 50/30/20',
      body: 'The famous split would give this household Rp6.250.000 for needs, Rp3.750.000 for wants and Rp2.500.000 for savings. Rent plus school fees alone are Rp3.800.000, and groceries for four people in Depok are Rp2.450.000 — needs already pass the 50% line before transport or light. A rule that fails on the first two lines is not a rule for this house. The pillars fit the house instead.',
    },
    {
      title: 'How the numbers are checked',
      body: 'Two checks, both repeatable. First, the 31 November transactions add up to the category totals on the Budget page — the ledger page shows the rows, the budget page shows the sums. Second, the four goal balances add to the November end of the savings line: Rp9.600.000 + Rp3.900.000 + Rp14.500.000 + Rp1.800.000 = Rp29.800.000. If either check fails, the page is wrong, not the month.',
    },
    {
      title: 'What the figures are',
      body: 'The Puspita household is fictional and original — not a real family, and not copied from any other budget site. The figures are written to be realistic for Depok in November 2026: a Rp9.800.000 admin salary, weekend catering, Rp2.200.000 rent, school fees of Rp950.000 and Rp650.000. They are the household’s own ledger, not market data, and nothing here is fetched from anywhere.',
    },
    {
      title: 'When catering goes quiet',
      body: 'October catering brought in Rp2.300.000 instead of Rp2.700.000. The house answered by cutting the outing to Rp280.000 and holding groceries to Rp2.380.000 — and still ended Rp220.000 under plan, which went to the emergency fund. The method survives a bad month because the cuts have an order, written down before the month starts.',
    },
  ];
  for (const section of sections) {
    const card = el('section', 'card method-card');
    card.append(el('h2', null, section.title), el('p', null, section.body));
    root.append(card);
  }
}
