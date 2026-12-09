import { Plus, Trash2 } from 'lucide-react';
import { currentMonth, money } from '../lib/format';
import type { FamilyData } from '../hooks/useFamilyData';
import type { Budget, Tx } from '../lib/types';
import { EmptyState, Panel, ProgressBar } from '../components/ui';

export function BudgetsPage({
  data,
  onManage,
}: {
  data: FamilyData;
  onManage: () => void;
}) {
  const month = currentMonth();
  const budgets = data.budgets.filter((b) => b.month === month);

  const spentFor = (category: string) =>
    data.tx
      .filter((x: Tx) => x.kind === 'expense' && x.category === category && x.txn_date.startsWith(month))
      .reduce((s, x) => s + x.amount, 0);

  return (
    <Panel
      title="Monthly budgets"
      subtitle="Stay on top of household spending limits."
      action={
        <button className="primary" onClick={onManage}>
          <Plus size={16} /> Manage budgets
        </button>
      }
    >
      {budgets.length ? (
        budgets.map((b: Budget) => {
          const spent = spentFor(b.category);
          const pct = (spent / b.limit_amount) * 100;
          return (
            <div className="budget-row" key={b.id}>
              <div className="budget-head">
                <b>{b.category}</b>
                <span>
                  {money(spent)} / {money(b.limit_amount)}
                </span>
              </div>
              <ProgressBar pct={pct} over={pct > 100} />
              <div className="budget-foot">
                <small className={pct > 90 ? 'over-text' : ''}>
                  {pct > 100
                    ? `${(pct - 100).toFixed(0)}% over limit`
                    : `${Math.max(0, 100 - pct).toFixed(0)}% remaining`}
                </small>
                <button
                  className="icon-btn danger"
                  onClick={() => data.deleteBudget(b.id)}
                  title="Delete budget"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          );
        })
      ) : (
        <EmptyState text="Set monthly budgets to keep spending in check." />
      )}
    </Panel>
  );
}
