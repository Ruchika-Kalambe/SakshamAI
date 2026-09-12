import { TrendingUp, Lightbulb, Landmark, GraduationCap, ArrowRight, ShieldCheck, Target, Wallet } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { generateRecommendation } from '@/services/recommendationService';
import { matchSchemes } from '@/services/schemeService';
import { getAllSchemes } from '@/services/schemeService';
import { LESSONS } from '@/data/lessons';
import { useState, useEffect } from 'react';
import type { Scheme } from '@/types';

export function Dashboard() {
  const { profile, goals, setCurrentPage, learningProgress } = useApp();
  const [schemes, setSchemes] = useState<Scheme[]>([]);

  useEffect(() => {
    getAllSchemes().then(setSchemes);
  }, []);

  if (!profile) return null;

  const greeting = profile.language === 'hindi' ? `नमस्ते, ${profile.name}` : profile.language === 'marathi' ? `नमस्कार, ${profile.name}` : `Namaste, ${profile.name}`;

  const totalSavings = goals.reduce((sum, g) => sum + (g.current_amount || 0), 0);
  const activeGoal = goals[0];
  const progress = activeGoal ? Math.round((activeGoal.current_amount / activeGoal.target_amount) * 100) : 0;
  const recommendation = generateRecommendation('SAVING', profile);
  const matchedSchemes = matchSchemes(profile, schemes);
  const topSchemes = matchedSchemes.slice(0, 2);
  const completedLessons = learningProgress.filter((p) => p.completed).length;
  const nextLesson = LESSONS.find((l) => !learningProgress.some((lp) => lp.topic === l.topic)) || LESSONS[0];

  return (
    <div className="space-y-5 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{greeting} <span className="inline-block">👋</span></h1>
        <p className="mt-1 text-sm text-gray-500">Here is your financial overview.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={<Wallet className="h-5 w-5" />} label="Monthly Income" value={`₹${profile.income.toLocaleString('en-IN')}`} color="emerald" />
        <StatCard icon={<TrendingUp className="h-5 w-5" />} label="Total Savings" value={`₹${totalSavings.toLocaleString('en-IN')}`} color="blue" />
        <StatCard icon={<Target className="h-5 w-5" />} label="Current Goal" value={activeGoal?.goal_type || profile.goal} color="amber" />
        <StatCard icon={<GraduationCap className="h-5 w-5" />} label="Lessons Done" value={`${completedLessons}/${LESSONS.length}`} color="purple" />
      </div>

      {activeGoal && (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Goal Progress</p>
              <p className="text-lg font-bold text-gray-900">{activeGoal.goal_type}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-emerald-600">{progress}%</p>
              <p className="text-xs text-gray-500">₹{activeGoal.current_amount.toLocaleString('en-IN')} / ₹{activeGoal.target_amount.toLocaleString('en-IN')}</p>
            </div>
          </div>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-gray-100">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      {recommendation && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 rounded-xl bg-emerald-100 p-2">
              <Lightbulb className="h-5 w-5 text-emerald-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-emerald-900">Recommended Action</h3>
              <p className="mt-1 text-base font-medium text-emerald-800">{recommendation.text}</p>
              <details className="mt-3">
                <summary className="cursor-pointer text-sm font-medium text-emerald-700 hover:text-emerald-800">
                  Why am I seeing this recommendation?
                </summary>
                <ul className="mt-2 space-y-1">
                  {recommendation.reasons.map((reason, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-emerald-700">
                      <span className="mt-0.5 text-emerald-500">✓</span>
                      {reason}
                    </li>
                  ))}
                </ul>
              </details>
            </div>
          </div>
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <Landmark className="h-5 w-5 text-blue-600" />
            <h3 className="text-sm font-semibold text-gray-900">Potential Scheme Matches</h3>
          </div>
          <div className="mt-3 space-y-2">
            {topSchemes.map((scheme) => (
              <div key={scheme.id} className="rounded-xl border border-gray-100 bg-gray-50 p-3">
                <p className="text-sm font-medium text-gray-900">{scheme.name}</p>
                <p className="mt-0.5 text-xs text-gray-500">{scheme.matchReasons[0]}</p>
              </div>
            ))}
          </div>
          <button
            onClick={() => setCurrentPage('schemes')}
            className="mt-3 flex items-center gap-1 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            See all schemes <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-amber-600" />
            <h3 className="text-sm font-semibold text-gray-900">Continue Learning</h3>
          </div>
          <div className="mt-3 rounded-xl border border-gray-100 bg-gray-50 p-3">
            <p className="text-sm font-medium text-gray-900">{nextLesson.title}</p>
            <p className="mt-0.5 text-xs text-gray-500">{nextLesson.category}</p>
          </div>
          <button
            onClick={() => setCurrentPage('learn')}
            className="mt-3 flex items-center gap-1 text-sm font-medium text-amber-600 hover:text-amber-700"
          >
            Start learning <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 rounded-xl bg-gray-50 px-4 py-3">
        <ShieldCheck className="h-4 w-4 flex-shrink-0 text-emerald-600" />
        <p className="text-xs text-gray-500">
          Recommendations are checked by SakshamAI's safety layer. Always verify with official sources.
        </p>
      </div>
    </div>
  );
}

function StatCard({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color: 'emerald' | 'blue' | 'amber' | 'purple' }) {
  const colorMap = {
    emerald: 'bg-emerald-50 text-emerald-600',
    blue: 'bg-blue-50 text-blue-600',
    amber: 'bg-amber-50 text-amber-600',
    purple: 'bg-purple-50 text-purple-600',
  };
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm">
      <div className={`mb-2 inline-flex rounded-lg p-2 ${colorMap[color]}`}>{icon}</div>
      <p className="text-xs font-medium text-gray-500">{label}</p>
      <p className="text-lg font-bold text-gray-900">{value}</p>
    </div>
  );
}
