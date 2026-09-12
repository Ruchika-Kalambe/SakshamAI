import { Wallet, Landmark, GraduationCap, ShieldCheck, ArrowRight, Play } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Logo } from '@/components/ui/Logo';

export function LandingPage() {
  const { setCurrentPage, loadDemo } = useApp();

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-white">
      <header className="flex items-center justify-between px-5 py-5 md:px-12">
        <Logo size="md" />
        <button
          onClick={() => setCurrentPage('profile')}
          className="text-sm font-medium text-gray-600 hover:text-emerald-600"
        >
          Sign in
        </button>
      </header>

      <section className="px-5 pt-8 pb-16 md:px-12 md:pt-16 md:pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            <span className="text-sm font-medium text-emerald-700">Built for responsible financial guidance</span>
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 md:text-6xl">
            Saksham<span className="text-emerald-600">AI</span>
          </h1>
          <p className="mt-3 text-xl font-medium text-gray-700 md:text-2xl">
            Your AI Financial Companion
          </p>
          <p className="mt-4 text-base text-gray-500 md:text-lg">
            Understand money. Make informed decisions. Build a better financial future.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={() => setCurrentPage('profile')}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-all hover:bg-emerald-700 hover:shadow-md sm:w-auto"
            >
              Start with SakshamAI
              <ArrowRight className="h-5 w-5" />
            </button>
            <button
              onClick={loadDemo}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3.5 text-base font-semibold text-gray-700 transition-all hover:bg-gray-50 sm:w-auto"
            >
              <Play className="h-5 w-5" />
              Try Demo
            </button>
          </div>
        </div>
      </section>

      <section className="px-5 pb-16 md:px-12">
        <div className="mx-auto grid max-w-4xl gap-4 md:grid-cols-3">
          <FeatureCard
            icon={<Wallet className="h-7 w-7" />}
            title="Manage Money"
            description="Create simple budgets and savings plans."
            color="emerald"
          />
          <FeatureCard
            icon={<Landmark className="h-7 w-7" />}
            title="Discover Schemes"
            description="Find government schemes relevant to you."
            color="blue"
          />
          <FeatureCard
            icon={<GraduationCap className="h-7 w-7" />}
            title="Learn Easily"
            description="Understand financial concepts in simple language."
            color="amber"
          />
        </div>
      </section>

      <section className="px-5 pb-20 md:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
            <p className="text-lg font-medium text-gray-700">
              "Your money. Your language. Your level."
            </p>
            <p className="mt-2 text-sm text-gray-500">
              Built for simple, transparent and responsible financial guidance.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-200 px-5 py-6 md:px-12">
        <p className="text-center text-sm text-gray-400">
          SakshamAI is a prototype designed to demonstrate responsible AI-assisted financial literacy and guidance.
        </p>
      </footer>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: 'emerald' | 'blue' | 'amber';
}) {
  const colorMap = {
    emerald: 'bg-emerald-50 text-emerald-600',
    blue: 'bg-blue-50 text-blue-600',
    amber: 'bg-amber-50 text-amber-600',
  };
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-all hover:shadow-md">
      <div className={`mb-4 inline-flex rounded-xl p-3 ${colorMap[color]}`}>
        {icon}
      </div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
  );
}
