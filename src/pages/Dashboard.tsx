import { CalendarDays, PiggyBank, Plus } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { CHART_COLORS, money } from '../lib/format';
import type { FamilyData } from '../hooks/useFamilyData';
import { EmptyState, Panel, ProgressBar, StatCard } from '../components/ui';
import { TxTable } from '../components/TxTable';
import type { Goal, Tx } from '../lib/types';

export function DashboardPage({
  data,
  onAdd,
  onManageGoals,
  onGoTransactions,
}: {
  data: FamilyData;
  onAdd: () => void;
  onManageGoals: () => void;
  onGoTransactions: () => void;
}) {
  const expensesByCategory = data.tx
    .filter((x) => x.kind === 'expense')
    .reduce<Record<string, number>>((o, x) => {
      o[x.category] = (o[x.category] || 0) + x.amount;
      return o;
    }, {});
  const pie = Object.entries(expensesByCategory).map(([name, value]) => ({ name, value }));

  return (
    <>
      <div className="welcome">
        <div>
          <div className="eyebrow">YOUR HOUSEHOLD AT A GLANCE</div>
          <h1>
            Good day! <span>👋</span>
          </h1>
          <p>Here's how your family finances are looking.</p>
        </div>
        <div className="date-chip">
          <CalendarDays size={16} />{' '}
          {new Date().toLocaleDateString('en-LK', { month: 'long', year: 'numeric' })}
        </div>
      </div>

      <div className="stats-grid">
        <StatCard title="Total balance" value={money(data.balance)} icon="Wallet" tone="green" sub="Income minus expenses" />
        <StatCard title="Total income" value={money(data.income)} icon="TrendingUp" tone="blue" sub="Recorded income" />
        <StatCard title="Total expenses" value={money(data.expenses)} icon="TrendingDown" tone="orange" sub="Recorded spending" />
        <StatCard title="This month" value={money(data.monthExpenses)} icon="CalendarDays" tone="purple" sub="Expenses this month" />
      </div>

      <div className="two-col">
        <Panel
          title="Recent transactions"
          subtitle="Your latest family activity"
          action={
            <button className="text-btn" onClick={onGoTransactions}>
              View all
            </button>
          }
        >
          <TxTable tx={data.tx.slice(0, 5)} onDelete={data.deleteTx} compact />
        </Panel>

        <Panel title="Expense breakdown" subtitle="By spending category">
          {pie.length ? (
            <>
              <div className="donut">
                <ResponsiveContainer width="100%" height={190}>
                  <PieChart>
                    <Pie
                      data={pie}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={58}
                      outerRadius={82}
                      paddingAngle={3}
                    >
                      {pie.map((_, i) => (
                        <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(v) => money(Number(v))} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="legend">
                {pie.map((x, i) => (
                  <div key={x.name}>
                    <i style={{ background: CHART_COLORS[i % CHART_COLORS.length] }} />
                    {x.name}
                    <b>{money(x.value)}</b>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <EmptyState text="Add expenses to see your breakdown." />
          )}
        </Panel>
      </div>

      <Panel
        title="Savings goals"
        subtitle="Small steps toward big plans"
        action={
          <button className="text-btn" onClick={onManageGoals}>
            Manage
          </button>
        }
      >
        {data.goals.length ? (
          <div className="goal-grid">
            {data.goals.map((g) => <GoalCard key={g.id} goal={g} />)}
          </div>
        ) : (
          <EmptyState text="Create a savings goal to start planning." />
        )}
        <button className="text-btn add-inline" onClick={onAdd}>
          <Plus size={15} /> Record a transaction
        </button>
      </Panel>
    </>
  );
}

export function GoalCard({ goal }: { goal: Goal }) {
  const pct = goal.target_amount
    ? Math.min(100, Math.round((goal.saved_amount / goal.target_amount) * 100))
    : 0;
  return (
    <div className="goal">
      <div className="goal-icon">
        <PiggyBank size={20} />
      </div>
      <div className="goal-title">
        <b>{goal.name}</b>
        <span>{pct}%</span>
      </div>
      <ProgressBar pct={pct} />
      <div className="goal-foot">
        <span>
          {money(goal.saved_amount)} saved
        </span>
        <b>of {money(goal.target_amount)}</b>
      </div>
    </div>
  );
}
