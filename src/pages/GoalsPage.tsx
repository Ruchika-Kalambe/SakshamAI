import { useState } from 'react';
import { Target, Plus, X, TrendingUp, Calendar, Edit2, Check } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { saveGoal, deleteGoal } from '@/services/dbService';
import type { Goal } from '@/types';

const GOAL_TYPES = ['Emergency Fund', 'Savings', 'Business Investment', 'Home Purchase', 'Education', 'Debt Repayment', 'Retirement'];

export function GoalsPage() {
  const { profile, goals, updateGoal, addGoal, removeGoal } = useApp();
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newGoal, setNewGoal] = useState({ goal_type: 'Emergency Fund', target_amount: 5000, monthly_target: 1000 });
  const [editValues, setEditValues] = useState<{ current_amount: number; target_amount: number }>({ current_amount: 0, target_amount: 0 });

  if (!profile) return null;

  const handleAdd = () => {
    const goal: Goal = {
      user_id: profile.id,
      goal_type: newGoal.goal_type,
      target_amount: newGoal.target_amount,
      current_amount: 0,
      monthly_target: newGoal.monthly_target,
      status: 'active',
    };
    saveGoal(goal).then((saved) => {
      addGoal(saved || goal);
    });
    setShowAdd(false);
    setNewGoal({ goal_type: 'Emergency Fund', target_amount: 5000, monthly_target: 1000 });
  };

  const handleUpdateProgress = (goal: Goal) => {
    const updated = { ...goal, current_amount: editValues.current_amount, target_amount: editValues.target_amount };
    saveGoal(updated).then((saved) => {
      updateGoal(saved || updated);
    });
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    deleteGoal(id);
    removeGoal(id);
  };

  const startEdit = (goal: Goal) => {
    setEditingId(goal.id || '');
    setEditValues({ current_amount: goal.current_amount, target_amount: goal.target_amount });
  };

  return (
    <div className="space-y-4 p-4 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Goals</h1>
          <p className="mt-1 text-sm text-gray-500">Track your financial goals and progress.</p>
        </div>
        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
        >
          <Plus className="h-4 w-4" />
          Add Goal
        </button>
      </div>

      {showAdd && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 shadow-sm">
          <h3 className="text-sm font-semibold text-emerald-900">New Goal</h3>
          <div className="mt-3 space-y-3">
            <div>
              <label className="text-xs font-medium text-gray-500">Goal Type</label>
              <select
                value={newGoal.goal_type}
                onChange={(e) => setNewGoal({ ...newGoal, goal_type: e.target.value })}
                className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              >
                {GOAL_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-gray-500">Target Amount (₹)</label>
                <input
                  type="number"
                  value={newGoal.target_amount}
                  onChange={(e) => setNewGoal({ ...newGoal, target_amount: Number(e.target.value) })}
                  className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-500">Monthly Target (₹)</label>
                <input
                  type="number"
                  value={newGoal.monthly_target}
                  onChange={(e) => setNewGoal({ ...newGoal, monthly_target: Number(e.target.value) })}
                  className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={handleAdd} className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">
                <Check className="h-4 w-4" /> Create Goal
              </button>
              <button onClick={() => setShowAdd(false)} className="flex items-center gap-1.5 rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-50">
                <X className="h-4 w-4" /> Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {goals.length === 0 && !showAdd ? (
        <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm">
          <Target className="mx-auto h-10 w-10 text-gray-300" />
          <p className="mt-2 text-sm text-gray-500">No goals yet. Tap "Add Goal" to get started.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {goals.map((goal) => {
            const progress = goal.target_amount > 0 ? Math.min(100, Math.round((goal.current_amount / goal.target_amount) * 100)) : 0;
            const weeksLeft = goal.monthly_target > 0 ? Math.ceil((goal.target_amount - goal.current_amount) / (goal.monthly_target / 4)) : 0;
            const weeklyContrib = Math.round(goal.monthly_target / 4);
            const isEditing = editingId === goal.id;

            return (
              <div key={goal.id} className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <div className="rounded-xl bg-emerald-100 p-2">
                      <Target className="h-5 w-5 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-gray-900">{goal.goal_type}</h3>
                      <p className="text-xs text-gray-500">Status: {goal.status}</p>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <button onClick={() => startEdit(goal)} className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600">
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button onClick={() => handleDelete(goal.id || '')} className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-500">
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                  <div className="rounded-xl bg-gray-50 p-2.5">
                    <p className="text-xs text-gray-400">Target</p>
                    <p className="text-sm font-bold text-gray-900">₹{goal.target_amount.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-2.5">
                    <p className="text-xs text-gray-400">Current</p>
                    <p className="text-sm font-bold text-emerald-600">₹{goal.current_amount.toLocaleString('en-IN')}</p>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-2.5">
                    <p className="text-xs text-gray-400">Progress</p>
                    <p className="text-sm font-bold text-gray-900">{progress}%</p>
                  </div>
                </div>

                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-gray-100">
                  <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500" style={{ width: `${progress}%` }} />
                </div>

                {isEditing ? (
                  <div className="mt-4 space-y-3 rounded-xl border border-gray-200 bg-gray-50 p-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-medium text-gray-500">Current Amount (₹)</label>
                        <input
                          type="number"
                          value={editValues.current_amount}
                          onChange={(e) => setEditValues({ ...editValues, current_amount: Number(e.target.value) })}
                          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-500">Target Amount (₹)</label>
                        <input
                          type="number"
                          value={editValues.target_amount}
                          onChange={(e) => setEditValues({ ...editValues, target_amount: Number(e.target.value) })}
                          className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-emerald-500 focus:outline-none"
                        />
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleUpdateProgress(goal)} className="flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-700">
                        <Check className="h-3.5 w-3.5" /> Save
                      </button>
                      <button onClick={() => setEditingId(null)} className="rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50">
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1">
                      <TrendingUp className="h-3.5 w-3.5" />
                      ₹{weeklyContrib}/week suggested
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      ~{weeksLeft} weeks left
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
