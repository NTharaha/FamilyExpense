export const money = (n: number) =>
  new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    maximumFractionDigits: 0,
  }).format(n || 0);

export const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00').toLocaleDateString('en-LK', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

export const currentMonth = () => new Date().toISOString().slice(0, 7);
export const today = () => new Date().toISOString().slice(0, 10);

export const EXPENSE_CATEGORIES = [
  'Groceries',
  'Utilities',
  'Transport',
  'Housing',
  'Healthcare',
  'Education',
  'Dining',
  'Shopping',
  'Entertainment',
  'Other',
];

export const INCOME_CATEGORIES = [
  'Salary',
  'Business',
  'Freelance',
  'Investment',
  'Other income',
];

export const categoriesFor = (kind: 'income' | 'expense') =>
  kind === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

export const CHART_COLORS = [
  '#0d9488',
  '#38bdf8',
  '#f59e0b',
  '#8b5cf6',
  '#f43f5e',
  '#84cc16',
  '#ec4899',
];
