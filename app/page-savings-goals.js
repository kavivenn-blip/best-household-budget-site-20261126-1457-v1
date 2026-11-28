// page-savings-goals.js — the four savings goals: progress bars, finish
// dates computed from what is saved and what moves each month, and the
// eleven-month savings line. The "move" buttons add a month's transfer to a
// goal and update its bar at once.
import { HOUSEHOLD, SAVINGS_GOALS, SAVINGS_LINE, goalFinishMonths } from './household-ledger-data.js';
import { formatRupiah, formatShort, el } from './render-helpers.js';
import { drawSavingsLine } from './chart-savings-line.js';

const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function finishLabel(monthsAhead) {
  // November 2026 is month index 10 of 2026; add N months from there.
  const total = 10 + monthsAhead;
  const year = 2026 + Math.floor(total / 12);
  return `${MONTH_NAMES[total % 12]} ${year}`;
}

export function renderSavingsGoals(root, state) {
  const goals = SAVINGS_GOALS.map((g) => ({ ...g }));
  const totalSaved = goals.reduce((s, g) => s + g.saved, 0);

  const head = el('div', 'page-head');
  head.append(
    el('p', 'kicker', `${HOUSEHOLD.name} household · November 2026`),
    el('h1', null, 'Savings move first. Everything else waits.'),
    el('p', 'lede', 'Four goals, Rp2.600.000 a month, moved on payday before any spending starts. Each bar below is real money already in the goal — and each finish date is arithmetic, not a wish.'),
  );
  root.append(head);

  const summary = el('p', 'goals-summary', `${formatRupiah(totalSaved)} saved across four goals · ${formatRupiah(2600000)} moves in every month.`);
  root.append(summary);

  const grid = el('div', 'goal-grid');
  for (const goal of goals) {
    const card = el('article', 'card goal-card');
    const share = Math.round((goal.saved / goal.target) * 100);
    const months = goalFinishMonths(goal);
    card.append(
      el('h2', 'goal-name', goal.name),
      el('p', 'goal-amounts', `${formatRupiah(goal.saved)} of ${formatRupiah(goal.target)}`),
    );
    const bar = el('div', 'goal-bar');
    bar.setAttribute('role', 'progressbar');
    bar.setAttribute('aria-valuenow', String(share));
    bar.setAttribute('aria-valuemin', '0');
    bar.setAttribute('aria-valuemax', '100');
    bar.setAttribute('aria-label', `${goal.name}: ${share} percent saved`);
    const fill = el('div', 'goal-bar-fill');
    fill.style.width = `${share}%`;
    bar.append(fill);
    card.append(bar);
    card.append(
      el('p', 'goal-meta', `${share}% · ${formatRupiah(goal.monthly)} a month · finishes ${finishLabel(months)}`),
      el('p', 'card-note', goal.note),
    );
    const moveButton = el('button', 'form-button goal-move-button', `Move ${formatShort(goal.monthly)} in now`);
    moveButton.type = 'button';
    moveButton.addEventListener('click', () => {
      goal.saved += goal.monthly;
      const newShare = Math.min(100, Math.round((goal.saved / goal.target) * 100));
      fill.style.width = `${newShare}%`;
      bar.setAttribute('aria-valuenow', String(newShare));
      card.querySelector('.goal-amounts').textContent = `${formatRupiah(goal.saved)} of ${formatRupiah(goal.target)}`;
      card.querySelector('.goal-meta').textContent = `${newShare}% · ${formatRupiah(goal.monthly)} a month · finishes ${finishLabel(goalFinishMonths(goal))}`;
      const newTotal = goals.reduce((s, g) => s + g.saved, 0);
      summary.textContent = `${formatRupiah(newTotal)} saved across four goals · ${formatRupiah(2600000)} moves in every month.`;
    });
    card.append(moveButton);
    grid.append(card);
  }
  root.append(grid);

  const lineCard = el('section', 'card chart-card wide-chart');
  lineCard.append(el('h2', null, 'Total saved, month by month — 2026'));
  const line = el('canvas', 'chart-canvas line-canvas');
  line.setAttribute('aria-label', 'Line chart of total savings from January to November 2026');
  lineCard.append(line, el('p', 'card-note', 'Month-end totals across all four goals. The steps vary because catering income varies; no goal was drawn on in 2026.'));
  root.append(lineCard);

  drawSavingsLine(line, SAVINGS_LINE);
}
