import type { ReactNode } from 'react';
import { ArrowLeftRight, PiggyBank, Wallet, TrendingUp, TrendingDown, CalendarDays } from 'lucide-react';
import { money } from '../lib/format';

const ICONS: Record<string, typeof Wallet> = {
  Wallet,
  TrendingUp,
  TrendingDown,
  CalendarDays,
  PiggyBank,
};

export function Panel({
  title,
  subtitle,
  action,
  children,
  className = '',
}: {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={'panel ' + className}>
      {(title || action) && (
        <div className="panel-head">
          <div>
            {title && <h3>{title}</h3>}
            {subtitle && <p>{subtitle}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function StatCard({
  title,
  value,
  sub,
  icon = 'Wallet',
  tone = 'green',
}: {
  title: string;
  value: string;
  sub?: string;
  icon?: keyof typeof ICONS;
  tone?: 'green' | 'blue' | 'orange' | 'purple' | 'teal';
}) {
  const Icon = ICONS[icon] || Wallet;
  return (
    <div className="stat">
      <div className={'stat-icon ' + tone}>
        <Icon size={19} />
      </div>
      <span>{title}</span>
      <strong>{value}</strong>
      <small>{sub || 'Family total'}</small>
    </div>
  );
}

export function EmptyState({ text }: { text: string }) {
  return (
    <div className="empty">
      <div className="empty-icon">
        <ArrowLeftRight />
      </div>
      <b>Nothing here yet</b>
      <p>{text}</p>
    </div>
  );
}

export function ProgressBar({ pct, over = false }: { pct: number; over?: boolean }) {
  return (
    <div className="progress">
      <i className={over ? 'over' : ''} style={{ width: Math.min(100, Math.max(0, pct)) + '%' }} />
    </div>
  );
}

export { money };
