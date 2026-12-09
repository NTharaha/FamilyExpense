import { TrendingDown, TrendingUp, Trash2 } from 'lucide-react';
import { formatDate, money } from '../lib/format';
import type { Tx } from '../lib/types';
import { EmptyState } from './ui';

export function TxTable({
  tx,
  onDelete,
  compact = false,
}: {
  tx: Tx[];
  onDelete?: (id: string) => void;
  compact?: boolean;
}) {
  if (!tx.length)
    return <EmptyState text="No transactions yet. Add your first record to get started." />;
  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Category</th>
            {!compact && <th>Date</th>}
            <th className="num">Amount</th>
            {onDelete && <th />}
          </tr>
        </thead>
        <tbody>
          {tx.map((x) => (
            <tr key={x.id}>
              <td>
                <div className="tx-name">
                  <div className={'tx-symbol ' + x.kind}>
                    {x.kind === 'income' ? <TrendingUp size={15} /> : <TrendingDown size={15} />}
                  </div>
                  <b>{x.title}</b>
                </div>
              </td>
              <td>
                <span className="category">{x.category}</span>
              </td>
              {!compact && <td className="muted">{formatDate(x.txn_date)}</td>}
              <td className={'num ' + (x.kind === 'income' ? 'positive' : 'negative')}>
                {x.kind === 'income' ? '+' : '−'}
                {money(x.amount)}
              </td>
              {onDelete && (
                <td>
                  <button className="icon-btn danger" onClick={() => onDelete(x.id)} title="Delete">
                    <Trash2 size={15} />
                  </button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
