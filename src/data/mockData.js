// Mock financial transaction data
// Categories
export const CATEGORIES = [
  'Food & Dining',
  'Shopping',
  'Transport',
  'Entertainment',
  'Healthcare',
  'Utilities',
  'Rent',
  'Salary',
  'Freelance',
  'Investments',
  'Travel',
  'Education',
  'Other',
];

export const EXPENSE_CATEGORIES = [
  'Food & Dining',
  'Shopping',
  'Transport',
  'Entertainment',
  'Healthcare',
  'Utilities',
  'Rent',
  'Travel',
  'Education',
  'Other',
];

export const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investments', 'Other'];

export const CATEGORY_COLORS = {
  'Food & Dining': '#f59e0b',
  'Shopping': '#a855f7',
  'Transport': '#06b6d4',
  'Entertainment': '#f43f5e',
  'Healthcare': '#10b981',
  'Utilities': '#3b82f6',
  'Rent': '#8b5cf6',
  'Salary': '#10b981',
  'Freelance': '#34d399',
  'Investments': '#6366f1',
  'Travel': '#fb923c',
  'Education': '#60a5fa',
  'Other': '#94a3b8',
};

let idCounter = 1;
const nextId = () => `txn-${idCounter++}`;

export const INITIAL_TRANSACTIONS = [
  // January
  { id: nextId(), date: '2025-01-03', description: 'Monthly Salary', amount: 8500, category: 'Salary', type: 'income' },
  { id: nextId(), date: '2025-01-05', description: 'Apartment Rent', amount: 1800, category: 'Rent', type: 'expense' },
  { id: nextId(), date: '2025-01-07', description: 'Grocery Run', amount: 145, category: 'Food & Dining', type: 'expense' },
  { id: nextId(), date: '2025-01-10', description: 'Netflix Subscription', amount: 18, category: 'Entertainment', type: 'expense' },
  { id: nextId(), date: '2025-01-12', description: 'Uber Rides', amount: 62, category: 'Transport', type: 'expense' },
  { id: nextId(), date: '2025-01-15', description: 'Freelance Project', amount: 1200, category: 'Freelance', type: 'income' },
  { id: nextId(), date: '2025-01-18', description: 'Amazon Shopping', amount: 230, category: 'Shopping', type: 'expense' },
  { id: nextId(), date: '2025-01-20', description: 'Electric Bill', amount: 95, category: 'Utilities', type: 'expense' },
  { id: nextId(), date: '2025-01-25', description: 'Restaurant Dinner', amount: 78, category: 'Food & Dining', type: 'expense' },

  // February
  { id: nextId(), date: '2025-02-03', description: 'Monthly Salary', amount: 8500, category: 'Salary', type: 'income' },
  { id: nextId(), date: '2025-02-05', description: 'Apartment Rent', amount: 1800, category: 'Rent', type: 'expense' },
  { id: nextId(), date: '2025-02-08', description: 'Doctor Visit', amount: 150, category: 'Healthcare', type: 'expense' },
  { id: nextId(), date: '2025-02-10', description: 'Spotify Premium', amount: 10, category: 'Entertainment', type: 'expense' },
  { id: nextId(), date: '2025-02-12', description: 'Online Course', amount: 299, category: 'Education', type: 'expense' },
  { id: nextId(), date: '2025-02-14', description: 'Valentine\'s Date', amount: 120, category: 'Food & Dining', type: 'expense' },
  { id: nextId(), date: '2025-02-18', description: 'Dividend Income', amount: 340, category: 'Investments', type: 'income' },
  { id: nextId(), date: '2025-02-22', description: 'Gas Station', amount: 55, category: 'Transport', type: 'expense' },
  { id: nextId(), date: '2025-02-25', description: 'Grocery Run', amount: 132, category: 'Food & Dining', type: 'expense' },

  // March
  { id: nextId(), date: '2025-03-03', description: 'Monthly Salary', amount: 8500, category: 'Salary', type: 'income' },
  { id: nextId(), date: '2025-03-05', description: 'Apartment Rent', amount: 1800, category: 'Rent', type: 'expense' },
  { id: nextId(), date: '2025-03-07', description: 'Clothing Haul', amount: 345, category: 'Shopping', type: 'expense' },
  { id: nextId(), date: '2025-03-10', description: 'Freelance Project', amount: 2100, category: 'Freelance', type: 'income' },
  { id: nextId(), date: '2025-03-14', description: 'Weekend Getaway', amount: 580, category: 'Travel', type: 'expense' },
  { id: nextId(), date: '2025-03-17', description: 'Internet & Phone', amount: 88, category: 'Utilities', type: 'expense' },
  { id: nextId(), date: '2025-03-20', description: 'Grocery Run', amount: 162, category: 'Food & Dining', type: 'expense' },
  { id: nextId(), date: '2025-03-24', description: 'Concert Tickets', amount: 195, category: 'Entertainment', type: 'expense' },
  { id: nextId(), date: '2025-03-28', description: 'Tax Refund', amount: 1450, category: 'Other', type: 'income' },

  // April
  { id: nextId(), date: '2025-04-03', description: 'Monthly Salary', amount: 8500, category: 'Salary', type: 'income' },
  { id: nextId(), date: '2025-04-05', description: 'Apartment Rent', amount: 1800, category: 'Rent', type: 'expense' },
  { id: nextId(), date: '2025-04-08', description: 'Gym Membership', amount: 45, category: 'Healthcare', type: 'expense' },
  { id: nextId(), date: '2025-04-12', description: 'Sushi Dinner', amount: 95, category: 'Food & Dining', type: 'expense' },
  { id: nextId(), date: '2025-04-15', description: 'New Laptop Accessory', amount: 189, category: 'Shopping', type: 'expense' },
  { id: nextId(), date: '2025-04-18', description: 'Bus Pass', amount: 75, category: 'Transport', type: 'expense' },
  { id: nextId(), date: '2025-04-22', description: 'Freelance Project', amount: 950, category: 'Freelance', type: 'income' },

  // May
  { id: nextId(), date: '2025-05-03', description: 'Monthly Salary', amount: 8500, category: 'Salary', type: 'income' },
  { id: nextId(), date: '2025-05-05', description: 'Apartment Rent', amount: 1800, category: 'Rent', type: 'expense' },
  { id: nextId(), date: '2025-05-09', description: 'Grocery Run', amount: 178, category: 'Food & Dining', type: 'expense' },
  { id: nextId(), date: '2025-05-12', description: 'Summer Clothing', amount: 430, category: 'Shopping', type: 'expense' },
  { id: nextId(), date: '2025-05-16', description: 'Car Service', amount: 220, category: 'Transport', type: 'expense' },
  { id: nextId(), date: '2025-05-20', description: 'Dividend Income', amount: 410, category: 'Investments', type: 'income' },
  { id: nextId(), date: '2025-05-25', description: 'Movie Night', amount: 42, category: 'Entertainment', type: 'expense' },
  { id: nextId(), date: '2025-05-28', description: 'Electric Bill', amount: 102, category: 'Utilities', type: 'expense' },

  // June
  { id: nextId(), date: '2025-06-03', description: 'Monthly Salary', amount: 9000, category: 'Salary', type: 'income' },
  { id: nextId(), date: '2025-06-05', description: 'Apartment Rent', amount: 1800, category: 'Rent', type: 'expense' },
  { id: nextId(), date: '2025-06-08', description: 'Beach Holiday', amount: 1200, category: 'Travel', type: 'expense' },
  { id: nextId(), date: '2025-06-12', description: 'Freelance Work', amount: 1800, category: 'Freelance', type: 'income' },
  { id: nextId(), date: '2025-06-15', description: 'Restaurant Meals', amount: 210, category: 'Food & Dining', type: 'expense' },
  { id: nextId(), date: '2025-06-20', description: 'New Shoes & Bag', amount: 320, category: 'Shopping', type: 'expense' },
  { id: nextId(), date: '2025-06-25', description: 'Therapy Session', amount: 130, category: 'Healthcare', type: 'expense' },
  { id: nextId(), date: '2025-06-28', description: 'Streaming Services', amount: 35, category: 'Entertainment', type: 'expense' },
];

export const ROLES = {
  ADMIN: 'admin',
  VIEWER: 'viewer',
};
