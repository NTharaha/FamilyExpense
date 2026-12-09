import { useState } from 'react';
import { X } from 'lucide-react';
import { money } from '../lib/format';
import type { Goal } from '../lib/types';

export function GoalModal({
  goals,
  onClose,
  onCreate,
  onContribute,
  onDelete,
}: {
  goals: Goal[];
  onClose: () => void;
  onCreate: (name: string, target: number) => void;
  onContribute: (goal: Goal, amount: number) => void;
  onDelete: (id: string) => void;
}) {
  const [name, setName] = useState('');
  const [target, setTarget] = useState('');
  const [contrib, setContrib] = useState<Record<string, string>>({});

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <h3>Savings goals</h3>
            <p>Create a goal or add to an existing one.</p>
          </div>
          <button className="icon-btn" onClick={onClose}>
            <X />
          </button>
        </div>

        {goals.map((g) => {
          const pct = g.target_amount ? Math.round((g.saved_amount / g.target_amount) * 100) : 0;
          return (
            <div className="goal-manage" key={g.id}>
              <div className="goal-title">
                <b>{g.name}</b>
                <span>{pct}%</span>
              </div>
              <small className="muted">
                {money(g.saved_amount)} of {money(g.target_amount)}
              </small>
              <div className="contribute-row">
                <input
                  type="number"
                  min="1"
                  placeholder="Amount"
                  value={contrib[g.id] || ''}
                  onChange={(e) => setContrib({ ...contrib, [g.id]: e.target.value })}
                />
                <button
                  className="secondary"
                  onClick={() => {
                    const amt = Number(contrib[g.id]);
                    if (amt > 0) {
                      onContribute(g, amt);
                      setContrib({ ...contrib, [g.id]: '' });
                    }
                  }}
                >
                  Add
                </button>
                <button className="icon-btn danger" onClick={() => onDelete(g.id)} title="Delete goal">
                  <X size={15} />
                </button>
              </div>
            </div>
          );
        })}

        <div className="modal-divider" />
        <label>New goal name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. New laptop"
        />
        <label>Target amount (LKR)</label>
        <input
          type="number"
          min="1"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          placeholder="0.00"
        />
        <div className="modal-actions">
          <button className="secondary" onClick={onClose}>
            Close
          </button>
          <button
            className="primary"
            onClick={() => {
              if (name.trim() && Number(target) > 0) {
                onCreate(name.trim(), Number(target));
                setName('');
                setTarget('');
              }
            }}
          >
            Create goal
          </button>
        </div>
      </div>
    </div>
  );
}
