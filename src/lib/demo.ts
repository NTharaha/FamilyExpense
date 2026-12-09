import type { Budget, Goal, Tx } from './types';
import { today } from './format';

const d = today();

export const demoTx: Tx[] = [
  { id: 'd1', kind: 'income', title: 'Monthly salary', category: 'Salary', amount: 185000, txn_date: d },
  { id: 'd2', kind: 'expense', title: 'Supermarket shopping', category: 'Groceries', amount: 18500, txn_date: d },
  { id: 'd3', kind: 'expense', title: 'Electricity bill', category: 'Utilities', amount: 7200, txn_date: d },
  { id: 'd4', kind: 'expense', title: 'Fuel', category: 'Transport', amount: 8500, txn_date: d },
  { id: 'd5', kind: 'income', title: 'Freelance work', category: 'Other income', amount: 25000, txn_date: d },
];

export const demoGoals: Goal[] = [
  { id: 'g1', name: 'Emergency fund', target_amount: 500000, saved_amount: 175000 },
  { id: 'g2', name: 'Holiday', target_amount: 250000, saved_amount: 90000 },
];

export const demoBudgets: Budget[] = [
  { id: 'b1', category: 'Groceries', limit_amount: 40000, month: d.slice(0, 7) },
  { id: 'b2', category: 'Utilities', limit_amount: 18000, month: d.slice(0, 7) },
  { id: 'b3', category: 'Transport', limit_amount: 20000, month: d.slice(0, 7) },
];
