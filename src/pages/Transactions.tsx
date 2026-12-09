import { useMemo, useState } from 'react';
import { Plus, Search } from 'lucide-react';
import type { FamilyData } from '../hooks/useFamilyData';
import type { TxKind } from '../lib/types';
import { Panel } from '../components/ui';
import { TxTable } from '../components/TxTable';

export function TransactionsPage({
  data,
  mode = 'all',
  onAdd,
}: {
  data: FamilyData;
  mode?: 'all' | TxKind;
  onAdd: () => void;
}) {
  const [search, setSearch] = useState('');

  const filtered = useMemo(
    () =>
      data.tx.filter(
        (x) =>
          (mode === 'all' || x.kind === mode) &&
          `${x.title} ${x.category}`.toLowerCase().includes(search.toLowerCase())
      ),
    [data.tx, mode, search]
  );

  const title =
    mode === 'income' ? 'Income history' : mode === 'expense' ? 'Expenses' : 'All transactions';
  const subtitle = 'Track every rupee coming in and going out.';

  return (
    <Panel
      title={title}
      subtitle={subtitle}
      action={
        <button className="primary" onClick={onAdd}>
          <Plus size={16} /> Add new
        </button>
      }
    >
      <div className="toolbar">
        <div className="search">
          <Search size={16} />
          <input
            placeholder="Search transactions…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span className="muted">{filtered.length} records</span>
      </div>
      <TxTable tx={filtered} onDelete={data.deleteTx} />
    </Panel>
  );
}
