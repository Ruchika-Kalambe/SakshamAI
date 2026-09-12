import { AppProvider, useApp } from '@/context/AppContext';
import { SideNav } from '@/components/ui/SideNav';
import { BottomNav } from '@/components/ui/BottomNav';
import { LandingPage } from '@/pages/LandingPage';
import { ProfileSetup } from '@/pages/ProfileSetup';
import { Dashboard } from '@/pages/Dashboard';
import { ChatAssistant } from '@/pages/ChatAssistant';
import { SchemeMatcher } from '@/pages/SchemeMatcher';
import { LearningHub } from '@/pages/LearningHub';
import { GoalsPage } from '@/pages/GoalsPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { HowItWorks } from '@/pages/HowItWorks';
import { FraudCheck } from '@/pages/FraudCheck';
import { Eye, Sparkles } from 'lucide-react';

function AppContent() {
  const { currentPage, profile, loading, judgeView, setJudgeView, setCurrentPage } = useApp();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-emerald-500 border-t-transparent" />
      </div>
    );
  }

  if (currentPage === 'landing' || !profile) {
    if (currentPage === 'profile') {
      return <ProfileSetup />;
    }
    return <LandingPage />;
  }

  const showChat = currentPage === 'chat';

  return (
    <div className="min-h-screen bg-gray-50">
      <SideNav />

      {/* Mobile header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-gray-200 bg-white/95 px-4 py-3 backdrop-blur-sm md:hidden">
        <button onClick={() => setCurrentPage('dashboard')} className="flex items-center gap-2">
          <div className="flex items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 p-1">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <span className="font-bold text-gray-900">Saksham<span className="text-emerald-600">AI</span></span>
        </button>
        <button
          onClick={() => setJudgeView(!judgeView)}
          className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors ${
            judgeView ? 'bg-amber-100 text-amber-700' : 'text-gray-400'
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          {judgeView ? 'Judge ON' : 'Judge'}
        </button>
      </header>

      <main className={`md:ml-64 ${showChat ? 'h-screen' : 'pb-20 md:pb-6'}`}>
        {showChat ? (
          <div className="flex h-screen flex-col md:h-screen">
            <ChatAssistant />
          </div>
        ) : (
          <div className="mx-auto max-w-4xl">
            {currentPage === 'dashboard' && <Dashboard />}
            {currentPage === 'schemes' && <SchemeMatcher />}
            {currentPage === 'learn' && <LearningHub />}
            {currentPage === 'goals' && <GoalsPage />}
            {currentPage === 'settings' && <SettingsPage />}
            {currentPage === 'howitworks' && <HowItWorks />}
            {currentPage === 'fraud' && <FraudCheck />}
          </div>
        )}
      </main>

      {!showChat && <BottomNav />}
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
