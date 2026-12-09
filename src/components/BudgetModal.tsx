import { useState } from 'react';
import { X } from 'lucide-react';
import { EXPENSE_CATEGORIES } from '../lib/format';

export function BudgetModal({
  existing,
  onClose,
  onCreate,
  onDelete,
}: {
  existing: { id: string; category: string; limit_amount: number }[];
  onClose: () => void;
  onCreate: (category: string, limit: number) => void;
  onDelete: (id: string) => void;
}) {
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [limit, setLimit] = useState('');
  const used = new Set(existing.map((b) => b.category));
  const options = EXPENSE_CATEGORIES.filter((c) => !used.has(c));

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h3>Monthly budgets</h3>
            <p>Set a spending limit per category.</p>
          </div>
          <button className="icon-btn" onClick={onClose}>
            <X />
          </button>
        </div>

        {existing.map((b) => (
          <div className="goal-manage" key={b.id}>
            <div className="goal-title">
              <b>{b.category}</b>
              <span>{b.limit_amount.toLocaleString('en-LK')}</span>
            </div>
            <div className="contribute-row">
              <span className="muted">LKR / month</span>
              <button className="icon-btn danger" onClick={() => onDelete(b.id)} title="Delete budget">
                <X size={15} />
              </button>
            </div>
          </div>
        ))}

        <div className="modal-divider" />
        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {options.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <label>Monthly limit (LKR)</label>
        <input
          type="number"
          min="1"
          value={limit}
          onChange={(e) => setLimit(e.target.value)}
          placeholder="0.00"
        />
        <div className="modal-actions">
          <button className="secondary" onClick={onClose}>
            Close
          </button>
          <button
            className="primary"
            disabled={!options.length}
            onClick={() => {
              if (Number(limit) > 0) {
                onCreate(category, Number(limit));
                setLimit('');
              }
            }}
          >
            Add budget
          </button>
        </div>
      </div>
    </div>
  );
}
