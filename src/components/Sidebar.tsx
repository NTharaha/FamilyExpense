import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  PiggyBank,
  Target,
  ChartNoAxesCombined,
  Settings,
  LogOut,
  Plus,
  Menu,
} from 'lucide-react';
import type { PageId } from '../lib/types';

export const NAV: { id: PageId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
  { id: 'income', label: 'Income', icon: Wallet },
  { id: 'savings', label: 'Savings', icon: PiggyBank },
  { id: 'budgets', label: 'Budgets', icon: Target },
  { id: 'reports', label: 'Reports', icon: ChartNoAxesCombined },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const BOTTOM_PAGES: PageId[] = ['dashboard', 'transactions', 'savings'];
const MORE_PAGES: PageId[] = ['income', 'budgets', 'reports', 'settings'];

function NavButton({
  id,
  page,
  onNavigate,
}: {
  id: PageId;
  page: PageId;
  onNavigate: (p: PageId) => void;
}) {
  const n = NAV.find((x) => x.id === id)!;
  return (
    <button
      className={'bottom-item' + (page === id ? ' active' : '')}
      onClick={() => onNavigate(id)}
    >
      <n.icon size={21} />
      <span>{n.label}</span>
    </button>
  );
}

export function BottomNav({
  page,
  onNavigate,
  onAdd,
  moreOpen,
  onToggleMore,
  demo,
  onSignOut,
}: {
  page: PageId;
  onNavigate: (p: PageId) => void;
  onAdd: () => void;
  moreOpen: boolean;
  onToggleMore: () => void;
  demo: boolean;
  onSignOut: () => void;
}) {
  const moreActive = MORE_PAGES.includes(page);
  return (
    <>
      <nav className="bottom-nav">
        {BOTTOM_PAGES.slice(0, 2).map((id) => (
          <NavButton key={id} id={id} page={page} onNavigate={onNavigate} />
        ))}
        <button className="bottom-add" onClick={onAdd} aria-label="Add transaction">
          <Plus size={26} />
        </button>
        <NavButton id={BOTTOM_PAGES[2]} page={page} onNavigate={onNavigate} />
        <button
          className={'bottom-item' + (moreActive || moreOpen ? ' active' : '')}
          onClick={onToggleMore}
        >
          <Menu size={21} />
          <span>More</span>
        </button>
      </nav>
      {moreOpen && (
        <div className="more-sheet">
          <div className="more-sheet-head">More</div>
          {MORE_PAGES.map((id) => {
            const n = NAV.find((x) => x.id === id)!;
            return (
              <button
                key={id}
                className={'more-item' + (page === id ? ' active' : '')}
                onClick={() => {
                  onNavigate(id);
                  onToggleMore();
                }}
              >
                <n.icon size={18} />
                {n.label}
              </button>
            );
          })}
          {!demo && (
            <button
              className="more-item danger"
              onClick={() => {
                onToggleMore();
                onSignOut();
              }}
            >
              <LogOut size={18} />
              Sign out
            </button>
          )}
        </div>
      )}
    </>
  );
}

export function Brand() {
  return (
    <div className="brand">
      <div className="brand-icon">
        <Wallet size={21} />
      </div>
      <div>
        <b>
          Family<span>Flow</span>
        </b>
        <small>EXPENSE MANAGER</small>
      </div>
    </div>
  );
}

export function Sidebar({
  page,
  onNavigate,
  email,
  demo,
  onSignOut,
}: {
  page: PageId;
  onNavigate: (p: PageId) => void;
  email?: string;
  demo: boolean;
  onSignOut: () => void;
}) {
  return (
    <aside className="sidebar">
      <Brand />
      <div className="nav-label">WORKSPACE</div>
      <nav>
        {NAV.map((n) => (
          <button
            key={n.id}
            className={'nav-item' + (page === n.id ? ' active' : '')}
            onClick={() => onNavigate(n.id)}
          >
            <n.icon size={18} />
            {n.label}
          </button>
        ))}
      </nav>
      <div className="side-bottom">
        <div className="avatar">{(email || 'F')[0].toUpperCase()}</div>
        <div>
          <b>{demo ? 'Preview mode' : email}</b>
          <small>{demo ? 'Demo data' : 'Family member'}</small>
        </div>
        {!demo && (
          <button className="icon-btn" onClick={onSignOut} title="Sign out">
            <LogOut size={17} />
          </button>
        )}
      </div>
    </aside>
  );
}

