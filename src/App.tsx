import { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';
import { supabase, configured } from './lib/supabase';
import { useFamilyData } from './hooks/useFamilyData';
import { NAV } from './components/Sidebar';
import { Sidebar, BottomNav } from './components/Sidebar';
import { AuthCard } from './components/AuthCard';
import { TransactionModal } from './components/TransactionModal';
import { GoalModal } from './components/GoalModal';
import { BudgetModal } from './components/BudgetModal';
import { DashboardPage } from './pages/Dashboard';
import { TransactionsPage } from './pages/Transactions';
import { SavingsPage } from './pages/Savings';
import { BudgetsPage } from './pages/Budgets';
import { ReportsPage } from './pages/Reports';
import { SettingsPage } from './pages/Settings';
import type { PageId, TxKind } from './lib/types';

type Family = {
  family_id: string;
  family_name: string;
  invite_code: string;
  role: string;
};

export default function App() {
  const [session, setSession] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState<PageId>('dashboard');
  const [moreOpen, setMoreOpen] = useState(false);
  const [families, setFamilies] = useState<Family[]>([]);
  const [familiesLoaded, setFamiliesLoaded] = useState(false);
  const [familyId, setFamilyId] = useState<string | null>(null);

  // auth form
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [familyName, setFamilyName] = useState('Our Family');
  const [memberName, setMemberName] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  // modals
  const [showAdd, setShowAdd] = useState(false);
  const [showGoals, setShowGoals] = useState(false);
  const [showBudgets, setShowBudgets] = useState(false);

  const data = useFamilyData(session, familyId);
  const demo = !configured || !session;
  const activeFamily = families.find((f) => f.family_id === familyId) || families[0];

  // Capture an invite code from ?join=XXXX before auth, keep it for after sign-in.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const join = params.get('join');
    if (join) {
      sessionStorage.setItem('pending_join', join.toUpperCase());
      params.delete('join');
      const qs = params.toString();
      window.history.replaceState(
        {},
        '',
        window.location.pathname + (qs ? '?' + qs : '')
      );
    }
  }, []);

  // Load/create/join family once a session exists.
  useEffect(() => {
    if (!supabase || !session || !configured || familiesLoaded) return;
    (async () => {
      const fetchFamilies = async () => {
        const { data } = await supabase!.rpc('my_family');
        return (data || []) as Family[];
      };

      let list = await fetchFamilies();

      const pending = sessionStorage.getItem('pending_join');
      let joinedId: string | null = null;
      if (pending) {
        sessionStorage.removeItem('pending_join');
        const { data: joined, error: jerr } = await supabase!.rpc(
          'join_family_by_code',
          { code: pending }
        );
        if (jerr) setError('Could not join family: ' + jerr.message);
        else {
          joinedId = joined as string;
          setNotice('You joined the family. Everyone can now see shared finances.');
          list = await fetchFamilies();
        }
      }

      if (!list.length) {
        const name =
          session.user?.user_metadata?.family_name ||
          session.user?.user_metadata?.full_name ||
          'Our Family';
        const { error: cerr } = await supabase!.rpc('create_my_family', {
          family_name: name,
        });
        if (cerr) setError('Could not create family: ' + cerr.message);
        else list = await fetchFamilies();
      }

      setFamilies(list);
      const saved = localStorage.getItem('active_family_id');
      const pick =
        (joinedId && list.find((f) => f.family_id === joinedId)) ||
        list.find((f) => f.family_id === saved) ||
        list[0];
      if (pick) {
        setFamilyId(pick.family_id);
        localStorage.setItem('active_family_id', pick.family_id);
      }
      setFamiliesLoaded(true);
    })();
  }, [session, familiesLoaded]);

  useEffect(() => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => subscription.unsubscribe();
  }, []);

  async function auth() {
    setError('');
    if (!supabase) {
      setError('Connect Supabase first. Follow SETUP.md in the project folder.');
      return;
    }
    const result =
      authMode === 'signup'
        ? await supabase.auth.signUp({
            email,
            password,
            options: { data: { full_name: memberName, family_name: familyName } },
          })
        : await supabase.auth.signInWithPassword({ email, password });
    if (result.error) setError(result.error.message);
    else if (authMode === 'signup')
      setNotice(
        'Account created. Check your email to confirm, then sign in. Run the database setup SQL before using family data.'
      );
  }

  async function signOut() {
    await supabase?.auth.signOut();
    setSession(null);
  }

  async function addTx(row: {
    kind: TxKind;
    title: string;
    category: string;
    amount: number;
    txn_date: string;
  }) {
    const err = await data.addTx(row);
    if (err) setError(err);
    else setShowAdd(false);
  }

  if (loading)
    return (
      <div className="center">
        <div className="spinner" />
        Loading your family workspace…
      </div>
    );

  if (configured && session && !familiesLoaded)
    return (
      <div className="center">
        <div className="spinner" />
        Setting up your family workspace…
      </div>
    );

  if (configured && !session)
    return (
      <AuthCard
        mode={authMode}
        setMode={setAuthMode}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        familyName={familyName}
        setFamilyName={setFamilyName}
        memberName={memberName}
        setMemberName={setMemberName}
        error={error}
        notice={notice}
        onSubmit={auth}
      />
    );

  const current = NAV.find((n) => n.id === page);

  return (
    <div className="app">
      <Sidebar
        page={page}
        onNavigate={setPage}
        email={session?.user?.email}
        demo={demo}
        onSignOut={signOut}
      />

      <main className="main">
        <header className="topbar">
          <div>
            <div className="eyebrow">FAMILY WORKSPACE / {page.toUpperCase()}</div>
            <h2>{current?.label}</h2>
          </div>
          <div className="top-actions">
            {demo ? (
              <>
                <span className="preview-pill">DEMO PREVIEW</span>
                <button
                  className="primary"
                  onClick={() =>
                    setError('Create a Supabase project and add its keys to .env. See SETUP.md.')
                  }
                >
                  Connect account
                </button>
              </>
            ) : (
              <>
                <span className="live-pill">
                  <span /> LIVE DATA
                </span>
                <button className="primary" onClick={() => setShowAdd(true)}>
                  <Plus size={17} /> Add transaction
                </button>
              </>
            )}
          </div>
        </header>

        {error && (
          <div className="alert banner">
            {error}
            <button onClick={() => setError('')}>
              <X size={15} />
            </button>
          </div>
        )}

        <div className="content">
          {page === 'dashboard' && (
            <DashboardPage
              data={data}
              onAdd={() => setShowAdd(true)}
              onManageGoals={() => setShowGoals(true)}
              onGoTransactions={() => setPage('transactions')}
            />
          )}
          {page === 'transactions' && (
            <TransactionsPage data={data} mode="all" onAdd={() => setShowAdd(true)} />
          )}
          {page === 'income' && (
            <TransactionsPage data={data} mode="income" onAdd={() => setShowAdd(true)} />
          )}
          {page === 'savings' && <SavingsPage data={data} onManage={() => setShowGoals(true)} />}
          {page === 'budgets' && <BudgetsPage data={data} onManage={() => setShowBudgets(true)} />}
          {page === 'reports' && <ReportsPage data={data} />}
          {page === 'settings' && (
            <SettingsPage
              data={data}
              email={session?.user?.email}
              onSignOut={signOut}
              family={activeFamily}
              families={families}
              onSwitchFamily={(id) => {
                setFamilyId(id);
                localStorage.setItem('active_family_id', id);
              }}
            />
          )}
        </div>
      </main>

      <BottomNav
        page={page}
        onNavigate={setPage}
        onAdd={() => setShowAdd(true)}
        moreOpen={moreOpen}
        onToggleMore={() => setMoreOpen(!moreOpen)}
        demo={demo}
        onSignOut={signOut}
      />

      {showAdd && (
        <TransactionModal
          onClose={() => setShowAdd(false)}
          onSave={addTx}
        />
      )}
      {showGoals && (
        <GoalModal
          goals={data.goals}
          onClose={() => setShowGoals(false)}
          onCreate={async (n, t) => {
            const err = await data.addGoal(n, t);
            if (err) setError(err);
          }}
          onContribute={async (g, amt) => {
            const err = await data.contributeGoal(g, amt);
            if (err) setError(err);
          }}
          onDelete={async (id) => {
            const err = await data.deleteGoal(id);
            if (err) setError(err);
          }}
        />
      )}
      {showBudgets && (
        <BudgetModal
          existing={data.budgets}
          onClose={() => setShowBudgets(false)}
          onCreate={async (c, l) => {
            const err = await data.addBudget(c, l);
            if (err) setError(err);
          }}
          onDelete={async (id) => {
            const err = await data.deleteBudget(id);
            if (err) setError(err);
          }}
        />
      )}
    </div>
  );
}
