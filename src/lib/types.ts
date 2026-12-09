export type TxKind = 'income' | 'expense';

export type Tx = {
  id: string;
  kind: TxKind;
  title: string;
  category: string;
  amount: number;
  txn_date: string; // YYYY-MM-DD
  created_by?: string;
};

export type Goal = {
  id: string;
  name: string;
  target_amount: number;
  saved_amount: number;
  target_date?: string;
};

export type Budget = {
  id: string;
  category: string;
  limit_amount: number;
  month: string; // YYYY-MM
};

export type PageId =
  | 'dashboard'
  | 'transactions'
  | 'income'
  | 'savings'
  | 'budgets'
  | 'reports'
  | 'settings';
