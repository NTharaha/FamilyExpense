import { useState } from 'react';
import { X } from 'lucide-react';
import { categoriesFor, today } from '../lib/format';
import type { TxKind } from '../lib/types';

export function TransactionModal({
  onClose,
  onSave,
}: {
  onClose: () => void;
  onSave: (row: {
    kind: TxKind;
    title: string;
    category: string;
    amount: number;
    txn_date: string;
  }) => void;
}) {
  const [kind, setKind] = useState<TxKind>('expense');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Groceries');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(today());

  const switchKind = (k: TxKind) => {
    setKind(k);
    setCategory(k === 'income' ? 'Salary' : 'Groceries');
  };

  const save = () => {
    if (!title.trim() || Number(amount) <= 0) return;
    onSave({ kind, title: title.trim(), category, amount: Number(amount), txn_date: date });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h3>Add transaction</h3>
            <p>Record income or an expense.</p>
          </div>
          <button className="icon-btn" onClick={onClose}>
            <X />
          </button>
        </div>
        <div className="segmented">
          <button
            className={kind === 'expense' ? 'selected' : ''}
            onClick={() => switchKind('expense')}
          >
            Expense
          </button>
          <button
            className={kind === 'income' ? 'selected' : ''}
            onClick={() => switchKind('income')}
          >
            Income
          </button>
        </div>
        <label>Description</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Grocery shopping"
        />
        <label>Amount (LKR)</label>
        <input
          type="number"
          min="1"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0.00"
        />
        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categoriesFor(kind).map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <label>Date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        <div className="modal-actions">
          <button className="secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="primary" onClick={save}>
            Save transaction
          </button>
        </div>
      </div>
    </div>
  );
}
