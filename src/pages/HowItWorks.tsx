import { ArrowDown, User, Brain, Database, Shield, Sparkles, Lightbulb, MessageSquare, Search, Target, CheckCircle2 } from 'lucide-react';

const PIPELINE_STEPS = [
  { icon: User, label: 'User Input', desc: 'Voice or text message from the user' },
  { icon: MessageSquare, label: 'Language Detection', desc: 'Hindi, Marathi, or English detected automatically' },
  { icon: Brain, label: 'Intent Classification', desc: 'AI determines what the user is asking about' },
  { icon: User, label: 'Profile Context', desc: 'User profile loaded: income, occupation, literacy level' },
  { icon: Search, label: 'RAG Retrieval', desc: 'Relevant knowledge documents retrieved from database' },
  { icon: Lightbulb, label: 'Recommendation Engine', desc: 'Personalized recommendation generated from user data' },
  { icon: Shield, label: 'Safety Layer', desc: 'Response checked against 10 safety rules' },
  { icon: Sparkles, label: 'LLM Response', desc: 'Final personalized answer with sources and explanation' },
];

const COMPONENTS = [
  { icon: Brain, label: 'Intent Classifier', desc: 'Classifies messages into 10 financial intents' },
  { icon: User, label: 'Profile Engine', desc: 'Uses user context for personalization' },
  { icon: Search, label: 'RAG Retriever', desc: 'Retrieves trusted financial knowledge' },
  { icon: Lightbulb, label: 'Recommendation Engine', desc: 'Generates deterministic, explainable recommendations' },
  { icon: Shield, label: 'Safety Layer', desc: '10 safety rules prevent harmful advice' },
];

export function HowItWorks() {
  return (
    <div className="space-y-6 p-4 md:p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">How SakshamAI Works</h1>
        <p className="mt-1 text-sm text-gray-500">Ask. Understand. Act. — The AI pipeline behind SakshamAI.</p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">
        <h2 className="text-base font-semibold text-gray-900">AI Pipeline</h2>
        <p className="mt-1 text-sm text-gray-500">Every message goes through these steps:</p>

        <div className="mt-5 space-y-1">
          {PIPELINE_STEPS.map((step, i) => {
            const Icon = step.icon;
            const isLast = i === PIPELINE_STEPS.length - 1;
            return (
              <div key={i}>
                <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3">
                  <div className="flex-shrink-0 rounded-xl bg-emerald-100 p-2">
                    <Icon className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{step.label}</p>
                    <p className="text-xs text-gray-500">{step.desc}</p>
                  </div>
                  <div className="ml-auto text-xs font-mono text-gray-300">{i + 1}</div>
                </div>
                {!isLast && (
                  <div className="flex justify-center py-0.5">
                    <ArrowDown className="h-4 w-4 text-gray-300" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">
        <h2 className="text-base font-semibold text-gray-900">AI Orchestrator Components</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {COMPONENTS.map((comp, i) => {
            const Icon = comp.icon;
            return (
              <div key={i} className="rounded-xl border border-gray-100 bg-gray-50 p-3">
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-emerald-600" />
                  <p className="text-sm font-semibold text-gray-900">{comp.label}</p>
                </div>
                <p className="mt-1 text-xs text-gray-500">{comp.desc}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm md:p-6">
        <h2 className="text-base font-semibold text-gray-900">Architecture</h2>
        <div className="mt-4 space-y-2 text-sm">
          <ArchRow label="Frontend" value="React + Vite + TypeScript + Tailwind CSS" />
          <ArchRow label="Backend" value="Supabase (PostgreSQL + RLS + Vector Store)" />
          <ArchRow label="AI Layer" value="Intent Classifier + RAG Retriever + Recommendation Engine + Safety Layer" />
          <ArchRow label="Voice" value="Web Speech API (Speech Recognition + Speech Synthesis)" />
          <ArchRow label="Knowledge Base" value="Curated financial documents with source tracking" />
        </div>
      </div>

      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-emerald-600" />
          <h2 className="text-base font-semibold text-emerald-900">Saksham Adapt™</h2>
        </div>
        <p className="mt-2 text-sm text-emerald-800">
          Same knowledge. Personalized explanation. The same question gets a different answer based on your financial literacy level — beginner, intermediate, or advanced.
        </p>
      </div>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-amber-600" />
          <h2 className="text-base font-semibold text-amber-900">Safety Layer</h2>
        </div>
        <p className="mt-2 text-sm text-amber-800">
          10 safety rules ensure responsible guidance: no guaranteed returns, no fabricated schemes, clear distinction between education and professional advice, and encouragement to verify with official sources.
        </p>
      </div>
    </div>
  );
}

function ArchRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-gray-100 pb-2 last:border-0">
      <span className="text-xs font-medium text-gray-400">{label}</span>
      <span className="text-sm text-gray-700">{value}</span>
    </div>
  );
}
