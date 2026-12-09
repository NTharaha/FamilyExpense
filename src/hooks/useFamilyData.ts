import { useCallback, useEffect, useState } from 'react';
import { supabase, configured } from '../lib/supabase';
import { demoBudgets, demoGoals, demoTx } from '../lib/demo';
import { currentMonth } from '../lib/format';
import type { Budget, Goal, Tx } from '../lib/types';

type Session = { user?: { id?: string } } | null;

export function useFamilyData(session: Session, familyId: string | null) {
  const live = Boolean(supabase && session && configured);
  const [tx, setTx] = useState<Tx[]>(demoTx);
  const [goals, setGoals] = useState<Goal[]>(demoGoals);
  const [budgets, setBudgets] = useState<Budget[]>(demoBudgets);

  const reload = useCallback(async () => {
    if (!supabase || !session || !familyId) return;
    const [t, g, b] = await Promise.all([
      supabase
        .from('transactions')
        .select('*')
        .eq('family_id', familyId)
        .order('txn_date', { ascending: false }),
      supabase.from('savings_goals').select('*').eq('family_id', familyId),
      supabase.from('budgets').select('*').eq('family_id', familyId),
    ]);
    if (!t.error && t.data) setTx(t.data as Tx[]);
    if (!g.error && g.data) setGoals(g.data as Goal[]);
    if (!b.error && b.data) setBudgets(b.data as Budget[]);
  }, [session, familyId]);

  useEffect(() => {
    if (live && familyId) {
      reload();
    } else if (!live) {
      setTx(demoTx);
      setGoals(demoGoals);
      setBudgets(demoBudgets);
    }
  }, [live, familyId, reload]);

  const addTx = useCallback(
    async (row: Omit<Tx, 'id'>): Promise<string | null> => {
      if (live && familyId) {
        const { data, error } = await supabase!
          .from('transactions')
          .insert({ ...row, family_id: familyId })
          .select()
          .single();
        if (error) return error.message;
        if (data) setTx((prev) => [data as Tx, ...prev]);
        return null;
      }
      setTx((prev) => [{ ...row, id: `local-${Date.now()}` }, ...prev]);
      return null;
    },
    [live, familyId]
  );

  const deleteTx = useCallback(
    async (id: string): Promise<string | null> => {
      if (live) {
        const { error } = await supabase!.from('transactions').delete().eq('id', id);
        if (error) return error.message;
      }
      setTx((prev) => prev.filter((t) => t.id !== id));
      return null;
    },
    [live]
  );

  const addGoal = useCallback(
    async (name: string, target: number): Promise<string | null> => {
      const row = { name, target_amount: target, saved_amount: 0 };
      if (live && familyId) {
        const { data, error } = await supabase!
          .from('savings_goals')
          .insert({ ...row, family_id: familyId })
          .select()
          .single();
        if (error) return error.message;
        if (data) setGoals((prev) => [...prev, data as Goal]);
        return null;
      }
      setGoals((prev) => [...prev, { ...row, id: `local-g-${Date.now()}` }]);
      return null;
    },
    [live, familyId]
  );

  const contributeGoal = useCallback(
    async (goal: Goal, amount: number): Promise<string | null> => {
      const saved = goal.saved_amount + amount;
      if (live) {
        const { error } = await supabase!
          .from('savings_goals')
          .update({ saved_amount: saved })
          .eq('id', goal.id);
        if (error) return error.message;
      }
      setGoals((prev) => prev.map((g) => (g.id === goal.id ? { ...g, saved_amount: saved } : g)));
      return null;
    },
    [live]
  );

  const deleteGoal = useCallback(
    async (id: string): Promise<string | null> => {
      if (live) {
        const { error } = await supabase!.from('savings_goals').delete().eq('id', id);
        if (error) return error.message;
      }
      setGoals((prev) => prev.filter((g) => g.id !== id));
      return null;
    },
    [live]
  );

  const addBudget = useCallback(
    async (category: string, limit: number): Promise<string | null> => {
      const row = { category, limit_amount: limit, month: currentMonth() };
      if (live && familyId) {
        const { data, error } = await supabase!
          .from('budgets')
          .insert({ ...row, family_id: familyId })
          .select()
          .single();
        if (error) return error.message;
        if (data) setBudgets((prev) => [...prev, data as Budget]);
        return null;
      }
      setBudgets((prev) => [...prev, { ...row, id: `local-b-${Date.now()}` }]);
      return null;
    },
    [live, familyId]
  );

  const deleteBudget = useCallback(
    async (id: string): Promise<string | null> => {
      if (live) {
        const { error } = await supabase!.from('budgets').delete().eq('id', id);
        if (error) return error.message;
      }
      setBudgets((prev) => prev.filter((b) => b.id !== id));
      return null;
    },
    [live]
  );

  // convenience totals
  const income = tx.filter((x) => x.kind === 'income').reduce((s, x) => s + x.amount, 0);
  const expenses = tx.filter((x) => x.kind === 'expense').reduce((s, x) => s + x.amount, 0);
  const balance = income - expenses;
  const monthExpenses = tx
    .filter((x) => x.kind === 'expense' && x.txn_date.startsWith(currentMonth()))
    .reduce((s, x) => s + x.amount, 0);

  return {
    tx,
    goals,
    budgets,
    income,
    expenses,
    balance,
    monthExpenses,
    demo: !live,
    addTx,
    deleteTx,
    addGoal,
    contributeGoal,
    deleteGoal,
    addBudget,
    deleteBudget,
    reload,
  };
}

export type FamilyData = ReturnType<typeof useFamilyData>;
