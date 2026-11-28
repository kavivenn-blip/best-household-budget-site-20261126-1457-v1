// household-ledger-data.js — the Puspita household ledger, November and
// October 2026. Every figure is the household's own record: each month's
// planned total equals its income exactly (zero-based, Rp0 unassigned),
// and every category's transactions add up to that category's spent figure.
// Verified by verify-ledger.mjs (see notes/kerja).
//
// Household: Rani Puspita, 38, admin staff, Depok — single parent of Dimas
// (11) and Kirana (7). Income: salary + weekend catering.

export const HOUSEHOLD = {
  name: 'Puspita',
  city: 'Depok',
  head: 'Rani Puspita, 38, admin staff — single parent',
  children: 'Dimas, 11, and Kirana, 7',
  monthLabel: 'November 2026',
  asOf: '28 November 2026',
};

// Five pillars. Each pillar holds categories; each category holds planned
// and spent. Pillar colours are the site's identity (see household-styles.css).
export const PILLARS = [
  { id: 'sekolah', name: 'Sekolah', english: 'School', colour: '#1d5c43' },
  { id: 'sembako', name: 'Sembako', english: 'Groceries & food', colour: '#c65d33' },
  { id: 'rumah', name: 'Rumah', english: 'Running the house', colour: '#4a6b8a' },
  { id: 'tabungan', name: 'Tabungan', english: 'Savings first', colour: '#b98a1d' },
  { id: 'hidup', name: 'Hidup', english: 'Living', colour: '#7a5c8e' },
];

export const MONTHS = {
  november: {
    id: 'november',
    label: 'November 2026',
    shortLabel: 'Nov 2026',
    income: [
      { source: 'Salary — admin staff', amount: 9800000 },
      { source: 'Weekend catering', amount: 2700000 },
    ],
    incomeTotal: 12500000,
    // planned / spent per category. Savings are transfers, not spending:
    // their "spent" is the amount moved to each goal on payday.
    categories: [
      { pillar: 'sekolah', name: 'School fees — Dimas & Kirana', planned: 1600000, spent: 1600000 },
      { pillar: 'sekolah', name: 'School transport & lunch money', planned: 400000, spent: 360000 },
      { pillar: 'sekolah', name: 'Books & supplies', planned: 150000, spent: 145000 },
      { pillar: 'sembako', name: 'Groceries & market', planned: 2450000, spent: 2510000 },
      { pillar: 'sembako', name: 'Eating out', planned: 250000, spent: 180000 },
      { pillar: 'sembako', name: 'Household & cleaning', planned: 350000, spent: 310000 },
      { pillar: 'rumah', name: 'Rent', planned: 2200000, spent: 2200000 },
      { pillar: 'rumah', name: 'Utilities — electricity, water, internet', planned: 850000, spent: 850000 },
      { pillar: 'rumah', name: 'Transport — fuel, ojek, TransJakarta', planned: 550000, spent: 510000 },
      { pillar: 'rumah', name: 'Health & pharmacy', planned: 200000, spent: 185000 },
      { pillar: 'rumah', name: 'Phone', planned: 100000, spent: 100000 },
      { pillar: 'tabungan', name: 'Emergency fund', planned: 1200000, spent: 1200000 },
      { pillar: 'tabungan', name: 'School fund — Dimas, SMP 2027', planned: 600000, spent: 600000 },
      { pillar: 'tabungan', name: 'House fund — deposit', planned: 500000, spent: 500000 },
      { pillar: 'tabungan', name: 'Holiday fund — Yogyakarta, June 2027', planned: 300000, spent: 300000 },
      { pillar: 'hidup', name: 'Family outing', planned: 350000, spent: 320000 },
      { pillar: 'hidup', name: 'Clothing', planned: 200000, spent: 150000 },
      { pillar: 'hidup', name: 'Giving & gifts', planned: 150000, spent: 120000 },
      { pillar: 'hidup', name: 'Streaming & fun', planned: 100000, spent: 94000 },
    ],
    note: 'Groceries ran Rp60.000 over plan; the Rp60.000 came from Eating out, which ended Rp70.000 under. The pillar still ended Rp50.000 under plan.',
  },
  october: {
    id: 'october',
    label: 'October 2026',
    shortLabel: 'Oct 2026',
    income: [
      { source: 'Salary — admin staff', amount: 9800000 },
      { source: 'Weekend catering', amount: 2300000 },
    ],
    incomeTotal: 12100000,
    categories: [
      { pillar: 'sekolah', name: 'School fees — Dimas & Kirana', planned: 1600000, spent: 1600000 },
      { pillar: 'sekolah', name: 'School transport & lunch money', planned: 400000, spent: 350000 },
      { pillar: 'sekolah', name: 'Books & supplies', planned: 150000, spent: 140000 },
      { pillar: 'sembako', name: 'Groceries & market', planned: 2350000, spent: 2380000 },
      { pillar: 'sembako', name: 'Eating out', planned: 250000, spent: 220000 },
      { pillar: 'sembako', name: 'Household & cleaning', planned: 350000, spent: 310000 },
      { pillar: 'rumah', name: 'Rent', planned: 2200000, spent: 2200000 },
      { pillar: 'rumah', name: 'Utilities — electricity, water, internet', planned: 820000, spent: 820000 },
      { pillar: 'rumah', name: 'Transport — fuel, ojek, TransJakarta', planned: 530000, spent: 500000 },
      { pillar: 'rumah', name: 'Health & pharmacy', planned: 200000, spent: 170000 },
      { pillar: 'rumah', name: 'Phone', planned: 100000, spent: 100000 },
      { pillar: 'tabungan', name: 'Emergency fund', planned: 1100000, spent: 1100000 },
      { pillar: 'tabungan', name: 'School fund — Dimas, SMP 2027', planned: 500000, spent: 500000 },
      { pillar: 'tabungan', name: 'House fund — deposit', planned: 500000, spent: 500000 },
      { pillar: 'tabungan', name: 'Holiday fund — Yogyakarta, June 2027', planned: 300000, spent: 300000 },
      { pillar: 'hidup', name: 'Family outing', planned: 300000, spent: 280000 },
      { pillar: 'hidup', name: 'Clothing', planned: 200000, spent: 180000 },
      { pillar: 'hidup', name: 'Giving & gifts', planned: 150000, spent: 130000 },
      { pillar: 'hidup', name: 'Streaming & fun', planned: 100000, spent: 100000 },
    ],
    note: 'October ended Rp220.000 under plan; the Rp220.000 was moved to the emergency fund on 31 October.',
  },
};

// November transactions. The 31 rows below sum, per category, to exactly the
// spent figures above (checked by verify-ledger.mjs). Amounts are rupiah.
export const NOVEMBER_TRANSACTIONS = [
  { date: '2026-11-01', description: 'Rent — house in Depok', category: 'Rent', pillar: 'rumah', amount: 2200000 },
  { date: '2026-11-01', description: 'Weekly shop — Pasar Minggu', category: 'Groceries & market', pillar: 'sembako', amount: 520000 },
  { date: '2026-11-03', description: 'School fee — Dimas', category: 'School fees — Dimas & Kirana', pillar: 'sekolah', amount: 950000 },
  { date: '2026-11-03', description: 'School fee — Kirana', category: 'School fees — Dimas & Kirana', pillar: 'sekolah', amount: 650000 },
  { date: '2026-11-05', description: 'Internet — monthly', category: 'Utilities — electricity, water, internet', pillar: 'rumah', amount: 300000 },
  { date: '2026-11-05', description: 'Detergent, soap, cleaning', category: 'Household & cleaning', pillar: 'sembako', amount: 175000 },
  { date: '2026-11-06', description: 'Lunch money — week 1', category: 'School transport & lunch money', pillar: 'sekolah', amount: 90000 },
  { date: '2026-11-07', description: 'Fuel — motorbike', category: 'Transport — fuel, ojek, TransJakarta', pillar: 'rumah', amount: 200000 },
  { date: '2026-11-08', description: 'Weekly shop — Pasar Minggu', category: 'Groceries & market', pillar: 'sembako', amount: 480000 },
  { date: '2026-11-08', description: 'Workbooks — Dimas', category: 'Books & supplies', pillar: 'sekolah', amount: 85000 },
  { date: '2026-11-09', description: 'School shoes — Dimas', category: 'Clothing', pillar: 'hidup', amount: 150000 },
  { date: '2026-11-10', description: 'Phone credit', category: 'Phone', pillar: 'rumah', amount: 100000 },
  { date: '2026-11-10', description: 'Flu medicine — Kirana', category: 'Health & pharmacy', pillar: 'rumah', amount: 110000 },
  { date: '2026-11-12', description: 'Streaming — monthly', category: 'Streaming & fun', pillar: 'hidup', amount: 94000 },
  { date: '2026-11-13', description: 'Lunch money — week 2', category: 'School transport & lunch money', pillar: 'sekolah', amount: 90000 },
  { date: '2026-11-14', description: 'Bakso — family dinner out', category: 'Eating out', pillar: 'sembako', amount: 95000 },
  { date: '2026-11-15', description: 'Weekly shop — Pasar Minggu', category: 'Groceries & market', pillar: 'sembako', amount: 510000 },
  { date: '2026-11-15', description: 'Water — PDAM', category: 'Utilities — electricity, water, internet', pillar: 'rumah', amount: 130000 },
  { date: '2026-11-15', description: 'Stationery — Kirana', category: 'Books & supplies', pillar: 'sekolah', amount: 60000 },
  { date: '2026-11-16', description: 'Birthday gift — aunt', category: 'Giving & gifts', pillar: 'hidup', amount: 120000 },
  { date: '2026-11-18', description: 'Fuel + ojek', category: 'Transport — fuel, ojek, TransJakarta', pillar: 'rumah', amount: 180000 },
  { date: '2026-11-19', description: 'Cleaning supplies', category: 'Household & cleaning', pillar: 'sembako', amount: 135000 },
  { date: '2026-11-20', description: 'Lunch money — week 3', category: 'School transport & lunch money', pillar: 'sekolah', amount: 90000 },
  { date: '2026-11-20', description: 'Electricity — PLN', category: 'Utilities — electricity, water, internet', pillar: 'rumah', amount: 420000 },
  { date: '2026-11-21', description: 'Ayam geprek — dinner out', category: 'Eating out', pillar: 'sembako', amount: 85000 },
  { date: '2026-11-22', description: 'Weekly shop — Pasar Minggu', category: 'Groceries & market', pillar: 'sembako', amount: 490000 },
  { date: '2026-11-22', description: 'Ragunan zoo + lunch — family outing', category: 'Family outing', pillar: 'hidup', amount: 320000 },
  { date: '2026-11-24', description: 'Vitamins', category: 'Health & pharmacy', pillar: 'rumah', amount: 75000 },
  { date: '2026-11-25', description: 'TransJakarta top-up + ojek', category: 'Transport — fuel, ojek, TransJakarta', pillar: 'rumah', amount: 130000 },
  { date: '2026-11-27', description: 'Lunch money — week 4', category: 'School transport & lunch money', pillar: 'sekolah', amount: 90000 },
  { date: '2026-11-28', description: 'Weekly shop — Pasar Minggu', category: 'Groceries & market', pillar: 'sembako', amount: 510000 },
];

// Savings goals. Saved balances are month-end November 2026; the four
// balances add to Rp29.800.000, the November end of the savings line below.
// finishMonths is computed from (target - saved) / monthly, rounded up.
export const SAVINGS_GOALS = [
  { id: 'emergency', name: 'Emergency fund', target: 18000000, saved: 9600000, monthly: 1200000, note: 'Six months of rent, for the month catering goes quiet.' },
  { id: 'school', name: 'School fund — Dimas, SMP 2027', target: 8000000, saved: 3900000, monthly: 600000, note: 'Entrance + first semester at the state junior high.' },
  { id: 'house', name: 'House fund — deposit', target: 60000000, saved: 14500000, monthly: 500000, note: 'Slow on purpose: Rp500.000 a month, every month, no exceptions.' },
  { id: 'holiday', name: 'Holiday fund — Yogyakarta, June 2027', target: 3600000, saved: 1800000, monthly: 300000, note: 'Train tickets + two nights, booked in May.' },
];

// Total saved across all four goals, month-end, January–November 2026.
// Each step equals that month's transfers into the goals (catering income
// varies, so the steps vary); no goal was drawn on in 2026.
export const SAVINGS_LINE = [
  { month: 'Jan', total: 5880000 },
  { month: 'Feb', total: 7080000 },
  { month: 'Mar', total: 9580000 },
  { month: 'Apr', total: 11880000 },
  { month: 'May', total: 14480000 },
  { month: 'Jun', total: 16980000 },
  { month: 'Jul', total: 19380000 },
  { month: 'Aug', total: 22080000 },
  { month: 'Sep', total: 24580000 },
  { month: 'Oct', total: 27200000 },
  { month: 'Nov', total: 29800000 },
];

// Bills. Seven paid, two still open; the two open bills (Rp190.000) are
// covered by the Rp266.000 still unspent in November.
export const BILLS = [
  { name: 'Rent', amount: 2200000, due: '1 Nov', paid: true, paidOn: '1 Nov' },
  { name: 'School fees', amount: 1600000, due: '3 Nov', paid: true, paidOn: '3 Nov' },
  { name: 'Internet', amount: 300000, due: '5 Nov', paid: true, paidOn: '5 Nov' },
  { name: 'Phone', amount: 100000, due: '10 Nov', paid: true, paidOn: '10 Nov' },
  { name: 'Streaming', amount: 94000, due: '12 Nov', paid: true, paidOn: '12 Nov' },
  { name: 'Water — PDAM', amount: 130000, due: '15 Nov', paid: true, paidOn: '15 Nov' },
  { name: 'Electricity — PLN', amount: 420000, due: '20 Nov', paid: true, paidOn: '20 Nov' },
  { name: 'Arisan — neighbourhood circle', amount: 100000, due: '28 Nov', paid: false, paidOn: null },
  { name: 'School lunch top-up', amount: 90000, due: '30 Nov', paid: false, paidOn: null },
];

export function monthById(id) {
  return MONTHS[id] ?? MONTHS.november;
}

export function pillarTotals(month) {
  return PILLARS.map((pillar) => {
    const cats = month.categories.filter((c) => c.pillar === pillar.id);
    return {
      ...pillar,
      planned: cats.reduce((s, c) => s + c.planned, 0),
      spent: cats.reduce((s, c) => s + c.spent, 0),
      categories: cats,
    };
  });
}

export function monthSums(month) {
  const planned = month.categories.reduce((s, c) => s + c.planned, 0);
  const spent = month.categories.reduce((s, c) => s + c.spent, 0);
  const spendingSpent = month.categories
    .filter((c) => c.pillar !== 'tabungan')
    .reduce((s, c) => s + c.spent, 0);
  const savingsMoved = month.categories
    .filter((c) => c.pillar === 'tabungan')
    .reduce((s, c) => s + c.spent, 0);
  return { planned, spent, spendingSpent, savingsMoved, remaining: month.incomeTotal - spent };
}

export function goalFinishMonths(goal) {
  return Math.ceil((goal.target - goal.saved) / goal.monthly);
}
