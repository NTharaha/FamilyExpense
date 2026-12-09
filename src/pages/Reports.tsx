import { useMemo } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { money } from '../lib/format';
import type { FamilyData } from '../hooks/useFamilyData';
import type { Tx } from '../lib/types';
import { Panel, StatCard } from '../components/ui';
import { TxTable } from '../components/TxTable';

export function ReportsPage({ data }: { data: FamilyData }) {
  const monthly = useMemo(() => {
    const map = new Map<string, { month: string; income: number; expenses: number }>();
    for (const t of data.tx as Tx[]) {
      const m = t.txn_date.slice(0, 7);
      const entry = map.get(m) || { month: m, income: 0, expenses: 0 };
      if (t.kind === 'income') entry.income += t.amount;
      else entry.expenses += t.amount;
      map.set(m, entry);
    }
    return [...map.values()]
      .sort((a, b) => a.month.localeCompare(b.month))
      .slice(-6)
      .map((e) => ({
        ...e,
        label: new Date(e.month + '-01T00:00:00').toLocaleDateString('en-LK', {
          month: 'short',
        }),
      }));
  }, [data.tx]);

  const savingsRate =
    data.income > 0 ? Math.round(((data.income - data.expenses) / data.income) * 100) : 0;

  return (
    <>
      <div className="stats-grid three">
        <StatCard title="Income" value={money(data.income)} icon="TrendingUp" tone="blue" />
        <StatCard title="Expenses" value={money(data.expenses)} icon="TrendingDown" tone="orange" />
        <StatCard
          title="Net savings"
          value={money(data.balance)}
          icon="PiggyBank"
          tone="green"
          sub={`${savingsRate}% of income`}
        />
      </div>

      <div className="two-col">
        <Panel title="Monthly flow" subtitle="Income vs expenses over recent months">
          {monthly.length > 1 ? (
            <div className="donut" style={{ height: 260 }}>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={monthly}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e7efea" />
                  <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />
                  <YAxis
                    tickLine={false}
                    axisLine={false}
                    fontSize={11}
                    tickFormatter={(v: number) => `${Math.round(v / 1000)}k`}
                  />
                  <Tooltip formatter={(v) => money(Number(v))} />
                  <Bar dataKey="income" fill="#0d9488" radius={[6, 6, 0, 0]} name="Income" />
                  <Bar dataKey="expenses" fill="#f59e0b" radius={[6, 6, 0, 0]} name="Expenses" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <p className="muted pad">
              Add transactions across a few months to see trends here.
            </p>
          )}
        </Panel>

        <Panel title="Top categories" subtitle="Where the money goes">
          <TopCategories data={data} />
        </Panel>
      </div>

      <Panel title="All transactions" subtitle="Full record of family activity">
        <TxTable tx={[...data.tx].sort((a, b) => b.txn_date.localeCompare(a.txn_date))} onDelete={data.deleteTx} />
      </Panel>
    </>
  );
}

function TopCategories({ data }: { data: FamilyData }) {
  const cats = [...data.tx]
    .filter((x) => x.kind === 'expense')
    .reduce<Record<string, number>>((o, x) => {
      o[x.category] = (o[x.category] || 0) + x.amount;
      return o;
    }, {});
  const rows = Object.entries(cats)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);
  const max = rows[0]?.[1] || 1;
  if (!rows.length) return <p className="muted pad">No expenses recorded yet.</p>;
  return (
    <div className="cat-list">
      {rows.map(([name, value]) => (
        <div className="cat-row" key={name}>
          <span className="cat-name">{name}</span>
          <div className="progress slim">
            <i style={{ width: (value / max) * 100 + '%' }} />
          </div>
          <b>{money(value)}</b>
        </div>
      ))}
    </div>
  );
}
