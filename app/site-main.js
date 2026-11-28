// site-main.js — the Puspita household budget site, router and boot.
// Hash routes: #/ (Dashboard), #/budget, #/spending, #/goals, #/bills,
// #/methods. Page modules load by dynamic import() after the first load,
// so the first load is only index.html, the stylesheet, this file and
// render-helpers.js. No network, no framework, no build step.
import { el } from './render-helpers.js';

const ROUTES = [
  { hash: '', name: 'Dashboard', render: 'renderDashboard' },
  { hash: 'budget', name: 'Budget', render: 'renderMonthlyBudget' },
  { hash: 'spending', name: 'Spending', render: 'renderSpendingLedger' },
  { hash: 'goals', name: 'Savings goals', render: 'renderSavingsGoals' },
  { hash: 'bills', name: 'Bills', render: 'renderBills' },
  { hash: 'methods', name: 'How it works', render: 'renderBudgetMethod' },
];

const state = {
  monthId: 'november',
  setMonth(monthId) {
    state.monthId = monthId;
    renderRoute();
  },
};

const main = document.getElementById('app');
const nav = document.getElementById('site-nav');

function buildNav(activeHash) {
  nav.replaceChildren();
  for (const route of ROUTES) {
    const link = el('a', `nav-link${route.hash === activeHash ? ' nav-active' : ''}`, route.name);
    link.href = `#/${route.hash}`;
    link.setAttribute('aria-current', route.hash === activeHash ? 'page' : 'false');
    nav.append(link);
  }
}

function routeFromHash() {
  const raw = window.location.hash.replace(/^#\/?/, '');
  return ROUTES.find((r) => r.hash === raw) ?? ROUTES[0];
}

async function renderRoute() {
  const route = routeFromHash();
  buildNav(route.hash);
  window.__shotReady = false;
  main.replaceChildren();
  // Literal dynamic imports, one per route, so the dossier's Load block can
  // follow them and list every page module as loaded later.
  let page;
  if (route.hash === 'budget') page = await import('./page-monthly-budget.js');
  else if (route.hash === 'spending') page = await import('./page-spending-ledger.js');
  else if (route.hash === 'goals') page = await import('./page-savings-goals.js');
  else if (route.hash === 'bills') page = await import('./page-bills-subscriptions.js');
  else if (route.hash === 'methods') page = await import('./page-budget-method.js');
  else page = await import('./page-dashboard.js');
  page[route.render](main, state);
  document.title = `${route.name} — Sekolah, Sembako, Tabungan · Puspita household budget`;
  // Canvases draw synchronously in the renderers; one frame later the page
  // is ready to screenshot.
  requestAnimationFrame(() => {
    window.__shotReady = true;
  });
}

window.addEventListener('hashchange', renderRoute);
renderRoute();
