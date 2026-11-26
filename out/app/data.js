// HomeLedger seed data — the Alvarez household, November 2026.
// Every figure below is internally consistent: category totals are the sum of
// the transactions in that category, and the dashboard totals are computed
// from these transactions at runtime (see main.js). Amounts are in USD;
// spending is negative, income is positive.
window.HOMELEDGER_SEED = {
  household: {
    name: 'The Alvarez Family',
    members: 'Marco & Elena Alvarez, Sofia (9) and Mateo (7)',
    month: 'November 2026',
    currency: 'USD',
  },

  budgets: [
    { category: 'Groceries',     budget: 850 },
    { category: 'Dining Out',    budget: 320 },
    { category: 'Transport',     budget: 380 },
    { category: 'Housing',       budget: 1250 },
    { category: 'Utilities',     budget: 260 },
    { category: 'Kids & School', budget: 420 },
    { category: 'Entertainment', budget: 180 },
    { category: 'Health',        budget: 240 },
    { category: 'Clothing',      budget: 150 },
    { category: 'Subscriptions', budget: 85 },
    { category: 'Other',         budget: 200 },
  ],

  // Category totals (computed from transactions, shown here for reference):
  // Groceries 648.70 | Dining Out 195.35 | Transport 300.05 | Housing 1250.00
  // Utilities 209.55 | Kids & School 437.59 (OVER by 17.59) | Entertainment 119.49
  // Health 196.15 | Clothing 113.30 | Subscriptions 35.98 | Other 101.20
  // Total spending 3,607.36 | Income 5,650.00 | Left to spend 2,042.64
  transactions: [
    { id: 1,  date: '2026-11-01', payee: 'Salary — Marco Alvarez',    category: 'Income',        amount: 3600.00 },
    { id: 2,  date: '2026-11-01', payee: 'Salary — Elena Alvarez',    category: 'Income',        amount: 2050.00 },
    { id: 3,  date: '2026-11-01', payee: 'Alvarez Landlord — Rent',   category: 'Housing',       amount: -1250.00 },
    { id: 4,  date: '2026-11-01', payee: 'Metro Pass — Monthly',      category: 'Transport',     amount: -120.00 },
    { id: 5,  date: '2026-11-02', payee: 'GreenMart Supermarket',     category: 'Groceries',     amount: -142.60 },
    { id: 6,  date: '2026-11-02', payee: 'Movie Night — Cineplex',    category: 'Entertainment', amount: -34.00 },
    { id: 7,  date: '2026-11-03', payee: 'La Taqueria — Family Dinner', category: 'Dining Out',  amount: -46.80 },
    { id: 8,  date: '2026-11-03', payee: 'School Lunch — Sofia',      category: 'Kids & School', amount: -42.00 },
    { id: 9,  date: '2026-11-04', payee: 'City Power — Electricity',  category: 'Utilities',     amount: -86.40 },
    { id: 10, date: '2026-11-05', payee: 'Shell Fuel',                category: 'Transport',     amount: -48.20 },
    { id: 11, date: '2026-11-05', payee: 'Pharmacy — Green Cross',    category: 'Health',        amount: -28.40 },
    { id: 12, date: '2026-11-06', payee: 'GreenMart Supermarket',     category: 'Groceries',     amount: -96.40 },
    { id: 13, date: '2026-11-06', payee: 'Cloud Storage — SkyDrive',  category: 'Subscriptions', amount: -9.99 },
    { id: 14, date: '2026-11-07', payee: 'Art Supplies — CraftBox',   category: 'Kids & School', amount: -38.60 },
    { id: 15, date: '2026-11-07', payee: 'Hardware Store — FixIt',    category: 'Other',         amount: -46.20 },
    { id: 16, date: '2026-11-08', payee: 'Pizza Night — Tony’s',      category: 'Dining Out',    amount: -32.50 },
    { id: 17, date: '2026-11-08', payee: 'Winter Jacket — NorthWear', category: 'Clothing',      amount: -89.00 },
    { id: 18, date: '2026-11-09', payee: 'Farmers Market',            category: 'Groceries',     amount: -58.25 },
    { id: 19, date: '2026-11-09', payee: 'Streaming — StreamFlix',    category: 'Entertainment', amount: -15.99 },
    { id: 20, date: '2026-11-10', payee: 'Water & Sewer — City',      category: 'Utilities',     amount: -54.15 },
    { id: 21, date: '2026-11-11', payee: 'Kids’ Shoes — StepUp',      category: 'Kids & School', amount: -74.99 },
    { id: 22, date: '2026-11-12', payee: 'Shell Fuel',                category: 'Transport',     amount: -44.75 },
    { id: 23, date: '2026-11-12', payee: 'Dentist — Dr. Ramos',       category: 'Health',        amount: -145.00 },
    { id: 24, date: '2026-11-13', payee: 'GreenMart Supermarket',     category: 'Groceries',     amount: -128.90 },
    { id: 25, date: '2026-11-13', payee: 'Music — TuneWave',          category: 'Subscriptions', amount: -11.99 },
    { id: 26, date: '2026-11-14', payee: 'Sushi House — Saturday',    category: 'Dining Out',    amount: -68.40 },
    { id: 27, date: '2026-11-15', payee: 'Internet — FiberOne',       category: 'Utilities',     amount: -69.00 },
    { id: 28, date: '2026-11-16', payee: 'Corner Bakery',             category: 'Groceries',     amount: -24.50 },
    { id: 29, date: '2026-11-16', payee: 'Board Game — GameNight',    category: 'Entertainment', amount: -28.50 },
    { id: 30, date: '2026-11-17', payee: 'Tutoring — Mateo',          category: 'Kids & School', amount: -120.00 },
    { id: 31, date: '2026-11-18', payee: 'Metro Top-up',              category: 'Transport',     amount: -35.00 },
    { id: 32, date: '2026-11-18', payee: 'News — Daily Post',         category: 'Subscriptions', amount: -14.00 },
    { id: 33, date: '2026-11-19', payee: 'GreenMart Supermarket',     category: 'Groceries',     amount: -110.75 },
    { id: 34, date: '2026-11-19', payee: 'Pharmacy — Green Cross',    category: 'Health',        amount: -22.75 },
    { id: 35, date: '2026-11-20', payee: 'School Trip — Sofia',       category: 'Kids & School', amount: -65.00 },
    { id: 36, date: '2026-11-21', payee: 'Burger Joint — Lunch',      category: 'Dining Out',    amount: -28.90 },
    { id: 37, date: '2026-11-21', payee: 'Socks & Basics — NorthWear', category: 'Clothing',     amount: -24.30 },
    { id: 38, date: '2026-11-22', payee: 'Shell Fuel',                category: 'Transport',     amount: -52.10 },
    { id: 39, date: '2026-11-23', payee: 'GreenMart Supermarket',     category: 'Groceries',     amount: -87.30 },
    { id: 40, date: '2026-11-23', payee: 'Family Movie — Cineplex',   category: 'Entertainment', amount: -41.00 },
    { id: 41, date: '2026-11-24', payee: 'Coffee & Co — Morning',     category: 'Dining Out',    amount: -18.75 },
    { id: 42, date: '2026-11-24', payee: 'School Photos — Sofia',     category: 'Kids & School', amount: -55.00 },
    { id: 43, date: '2026-11-25', payee: 'Gift — Aunt Rosa',          category: 'Other',         amount: -55.00 },
    { id: 44, date: '2026-11-26', payee: 'Science Kit — Mateo',       category: 'Kids & School', amount: -42.00 },
  ],

  goals: [
    { id: 'g1', name: 'Emergency Fund',      note: 'Three months of essentials, for the unexpected.', saved: 4850, target: 6000 },
    { id: 'g2', name: 'Summer Holiday',      note: 'A week by the coast — train tickets and a small cottage.', saved: 1240, target: 2500 },
    { id: 'g3', name: 'New Fridge',          note: 'The old one hums louder every winter.', saved: 620, target: 900 },
    { id: 'g4', name: 'Kids’ College Fund',  note: 'A little each month, started when Sofia was born.', saved: 2300, target: 10000 },
  ],

  upcomingBills: [
    { date: '2026-11-28', payee: 'City Power — Electricity', amount: 92.00,  note: 'Estimated from last month' },
    { date: '2026-11-30', payee: 'Internet — FiberOne',      amount: 69.00,  note: 'Monthly plan' },
    { date: '2026-12-01', payee: 'Alvarez Landlord — Rent',  amount: 1250.00, note: 'Due the 1st' },
    { date: '2026-12-03', payee: 'Car Insurance — SafeDrive', amount: 118.50, note: 'Quarterly premium' },
    { date: '2026-12-05', payee: 'Water & Sewer — City',     amount: 58.00,  note: 'Estimated' },
  ],

  // Monthly trend: income is steady at $5,650; spending is the real total for
  // November and the recorded totals for July–October.
  trend: [
    { month: 'Jul', income: 5650, spent: 3980.00 },
    { month: 'Aug', income: 5650, spent: 4210.00 },
    { month: 'Sep', income: 5650, spent: 3760.00 },
    { month: 'Oct', income: 5650, spent: 3895.00 },
    { month: 'Nov', income: 5650, spent: 3607.36 },
  ],
};
