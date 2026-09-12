import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, User, Calendar, IndianRupee, Briefcase, Languages, Target, BookOpen } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { Language, LiteracyLevel } from '@/types';
import { Logo } from '@/components/ui/Logo';

const STEPS = [
  { label: 'Name', icon: User },
  { label: 'Age', icon: Calendar },
  { label: 'Income', icon: IndianRupee },
  { label: 'Occupation', icon: Briefcase },
  { label: 'Language', icon: Languages },
  { label: 'Goal', icon: Target },
  { label: 'Level', icon: BookOpen },
];

const OCCUPATIONS = ['Farmer', 'Small Business', 'Daily Wage', 'Student', 'Homemaker', 'Salaried', 'Other'];
const LANGUAGES: { value: Language; label: string; native: string }[] = [
  { value: 'english', label: 'English', native: 'English' },
  { value: 'hindi', label: 'Hindi', native: 'हिन्दी' },
  { value: 'marathi', label: 'Marathi', native: 'मराठी' },
];
const GOALS = ['Save Money', 'Emergency Fund', 'Learn Finance', 'Government Schemes', 'Manage Debt', 'Start a Business'];
const LEVELS: { value: LiteracyLevel; label: string; desc: string }[] = [
  { value: 'beginner', label: 'Beginner', desc: 'I am new to financial concepts' },
  { value: 'intermediate', label: 'Intermediate', desc: 'I know some financial basics' },
  { value: 'advanced', label: 'Advanced', desc: 'I understand most financial concepts' },
];

export function ProfileSetup() {
  const { setProfile, setCurrentPage } = useApp();
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [income, setIncome] = useState('');
  const [occupation, setOccupation] = useState('');
  const [language, setLanguage] = useState<Language>('english');
  const [goal, setGoal] = useState('');
  const [level, setLevel] = useState<LiteracyLevel>('beginner');

  const canProceed = () => {
    switch (step) {
      case 0: return name.trim().length > 0;
      case 1: return age && Number(age) > 0;
      case 2: return income && Number(income) > 0;
      case 3: return occupation.length > 0;
      case 4: return true;
      case 5: return goal.length > 0;
      case 6: return true;
      default: return false;
    }
  };

  const handleFinish = () => {
    setProfile({
      name: name.trim(),
      age: Number(age) || 25,
      income: Number(income) || 0,
      occupation: occupation || 'Other',
      location: 'Rural Maharashtra',
      language,
      literacy_level: level,
      goal: goal || 'Save Money',
    });
    setCurrentPage('dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <header className="flex items-center justify-between px-5 py-5 md:px-12">
        <button onClick={() => setCurrentPage('landing')}>
          <Logo size="md" />
        </button>
        <span className="text-sm font-medium text-gray-500">
          Step {step + 1} of {STEPS.length}
        </span>
      </header>

      <div className="mx-auto max-w-2xl px-5 pb-20 md:px-12">
        <div className="mb-8 flex gap-1.5">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                i <= step ? 'bg-emerald-500' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          {step === 0 && (
            <StepWrapper title="What should we call you?" subtitle="Tell us your name to personalize your experience.">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-lg focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                autoFocus
              />
            </StepWrapper>
          )}

          {step === 1 && (
            <StepWrapper title="How old are you?" subtitle="This helps us suggest age-relevant schemes.">
              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="32"
                className="w-full rounded-xl border border-gray-300 px-4 py-3.5 text-lg focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                autoFocus
              />
            </StepWrapper>
          )}

          {step === 2 && (
            <StepWrapper title="What is your monthly income?" subtitle="This helps us suggest realistic saving targets.">
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-lg font-medium text-gray-400">₹</span>
                <input
                  type="number"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  placeholder="12,000"
                  className="w-full rounded-xl border border-gray-300 py-3.5 pl-8 pr-4 text-lg focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-100"
                  autoFocus
                />
              </div>
            </StepWrapper>
          )}

          {step === 3 && (
            <StepWrapper title="What do you do?" subtitle="This helps us match relevant schemes and recommendations.">
              <div className="grid gap-2 sm:grid-cols-2">
                {OCCUPATIONS.map((occ) => (
                  <button
                    key={occ}
                    onClick={() => setOccupation(occ)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all ${
                      occupation === occ
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {occ}
                  </button>
                ))}
              </div>
            </StepWrapper>
          )}

          {step === 4 && (
            <StepWrapper title="Which language do you prefer?" subtitle="SakshamAI speaks your language.">
              <div className="space-y-2">
                {LANGUAGES.map((lang) => (
                  <button
                    key={lang.value}
                    onClick={() => setLanguage(lang.value)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 transition-all ${
                      language === lang.value
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <span className="text-sm font-medium text-gray-700">{lang.label}</span>
                    <span className="text-lg font-medium text-gray-500">{lang.native}</span>
                  </button>
                ))}
              </div>
            </StepWrapper>
          )}

          {step === 5 && (
            <StepWrapper title="What is your main financial goal?" subtitle="We will personalize recommendations based on this.">
              <div className="grid gap-2 sm:grid-cols-2">
                {GOALS.map((g) => (
                  <button
                    key={g}
                    onClick={() => setGoal(g)}
                    className={`rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all ${
                      goal === g
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                        : 'border-gray-200 bg-white text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </StepWrapper>
          )}

          {step === 6 && (
            <StepWrapper title="How well do you understand finances?" subtitle="We will adapt our explanations to your level.">
              <div className="space-y-2">
                {LEVELS.map((lvl) => (
                  <button
                    key={lvl.value}
                    onClick={() => setLevel(lvl.value)}
                    className={`w-full rounded-xl border px-4 py-3.5 text-left transition-all ${
                      level === lvl.value
                        ? 'border-emerald-500 bg-emerald-50'
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="text-sm font-semibold text-gray-900">{lvl.label}</div>
                    <div className="text-xs text-gray-500">{lvl.desc}</div>
                  </button>
                ))}
              </div>
            </StepWrapper>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <button
            onClick={() => (step === 0 ? setCurrentPage('landing') : setStep(step - 1))}
            className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-700"
          >
            <ArrowLeft className="h-4 w-4" />
            {step === 0 ? 'Back' : 'Previous'}
          </button>
          {step < STEPS.length - 1 ? (
            <button
              onClick={() => canProceed() && setStep(step + 1)}
              disabled={!canProceed()}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-emerald-700"
            >
              <Check className="h-4 w-4" />
              Get Started
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function StepWrapper({ title, subtitle, children }: { title: string; subtitle: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-xl font-bold text-gray-900 md:text-2xl">{title}</h2>
      <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}
