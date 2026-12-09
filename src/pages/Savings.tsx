import { PiggyBank, Plus, Trash2 } from 'lucide-react';
import type { FamilyData } from '../hooks/useFamilyData';
import { EmptyState, Panel, money } from '../components/ui';
import { GoalCard } from './Dashboard';

export function SavingsPage({
  data,
  onManage,
}: {
  data: FamilyData;
  onManage: () => void;
}) {
  const totalSaved = data.goals.reduce((s, g) => s + g.saved_amount, 0);
  const totalTarget = data.goals.reduce((s, g) => s + g.target_amount, 0);

  return (
    <>
      <Panel title="Family savings goals" subtitle="Keep your plans moving forward.">
        <div className="goal-grid">
          {data.goals.map((g) => (
            <div className="goal-wrap" key={g.id}>
              <GoalCard goal={g} />
              <button
                className="icon-btn danger goal-delete"
                onClick={() => data.deleteGoal(g.id)}
                title="Delete goal"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {!data.goals.length && (
            <EmptyState text="Create a savings goal to start planning." />
          )}
        </div>
        <div className="savings-summary">
          <PiggyBank size={18} />
          <span>
            <b>{money(totalSaved)}</b> saved toward{' '}
            <b>{money(totalTarget)}</b> across {data.goals.length} goal
            {data.goals.length === 1 ? '' : 's'}
          </span>
        </div>
        <button className="primary" onClick={onManage}>
          <Plus size={16} /> Manage goals
        </button>
      </Panel>
    </>
  );
}
