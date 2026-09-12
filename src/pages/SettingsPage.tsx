import { Settings, Globe, BookOpen, User, Eye, Info, Shield, LogOut, RotateCcw } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { Language, LiteracyLevel } from '@/types';

export function SettingsPage() {
  const { profile, updateProfile, judgeView, setJudgeView, setCurrentPage, resetApp } = useApp();

  if (!profile) return null;

  return (
    <div className="space-y-4 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="mt-1 text-sm text-gray-500">Manage your preferences and profile.</p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <User className="h-5 w-5 text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-900">Profile</h3>
        </div>
        <div className="mt-4 space-y-3">
          <div>
            <label className="text-xs font-medium text-gray-500">Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => updateProfile({ name: e.target.value })}
              className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-500">Age</label>
              <input
                type="number"
                value={profile.age}
                onChange={(e) => updateProfile({ age: Number(e.target.value) })}
                className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500">Monthly Income (₹)</label>
              <input
                type="number"
                value={profile.income}
                onChange={(e) => updateProfile({ income: Number(e.target.value) })}
                className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-500">Occupation</label>
            <input
              type="text"
              value={profile.occupation}
              onChange={(e) => updateProfile({ occupation: e.target.value })}
              className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2.5 text-sm focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <Globe className="h-5 w-5 text-blue-400" />
          <h3 className="text-sm font-semibold text-gray-900">Language</h3>
        </div>
        <div className="mt-3 space-y-2">
          {([
            { value: 'english', label: 'English', native: 'English' },
            { value: 'hindi', label: 'Hindi', native: 'हिन्दी' },
            { value: 'marathi', label: 'Marathi', native: 'मराठी' },
          ] as { value: Language; label: string; native: string }[]).map((lang) => (
            <button
              key={lang.value}
              onClick={() => updateProfile({ language: lang.value })}
              className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 transition-all ${
                profile.language === lang.value
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <span className="text-sm font-medium text-gray-700">{lang.label}</span>
              <span className="text-base font-medium text-gray-500">{lang.native}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-amber-400" />
          <h3 className="text-sm font-semibold text-gray-900">Financial Understanding</h3>
        </div>
        <p className="mt-1 text-xs text-gray-500">SakshamAI adapts explanations to your level.</p>
        <div className="mt-3 space-y-2">
          {([
            { value: 'beginner', label: 'Beginner', desc: 'Simple language, short sentences, local examples' },
            { value: 'intermediate', label: 'Intermediate', desc: 'Basic financial terms with examples' },
            { value: 'advanced', label: 'Advanced', desc: 'Detailed explanations with trade-offs and risk concepts' },
          ] as { value: LiteracyLevel; label: string; desc: string }[]).map((lvl) => (
            <button
              key={lvl.value}
              onClick={() => updateProfile({ literacy_level: lvl.value })}
              className={`w-full rounded-xl border px-4 py-3 text-left transition-all ${
                profile.literacy_level === lvl.value
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              <div className="text-sm font-semibold text-gray-900">{lvl.label}</div>
              <div className="text-xs text-gray-500">{lvl.desc}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-amber-400" />
          <h3 className="text-sm font-semibold text-gray-900">Judge View</h3>
        </div>
        <p className="mt-1 text-xs text-gray-500">Show the AI pipeline panel in chat for demonstrations.</p>
        <button
          onClick={() => setJudgeView(!judgeView)}
          className={`mt-3 flex w-full items-center justify-between rounded-xl border px-4 py-3 transition-all ${
            judgeView ? 'border-amber-500 bg-amber-50' : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <span className="text-sm font-medium text-gray-700">Judge View is {judgeView ? 'ON' : 'OFF'}</span>
          <div className={`relative h-6 w-11 rounded-full transition-colors ${judgeView ? 'bg-amber-500' : 'bg-gray-300'}`}>
            <div className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${judgeView ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </div>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setCurrentPage('howitworks')}
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <Info className="h-4 w-4" />
          How It Works
        </button>
        <button
          onClick={() => setCurrentPage('fraud')}
          className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <Shield className="h-4 w-4" />
          Fraud Check
        </button>
      </div>

      <button
        onClick={() => { resetApp(); setCurrentPage('landing'); }}
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-100"
      >
        <RotateCcw className="h-4 w-4" />
        Reset App
      </button>
    </div>
  );
}
