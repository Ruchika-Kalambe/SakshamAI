import { Home, MessageCircle, Target, Landmark, GraduationCap, Settings, Shield, Info, Eye } from 'lucide-react';
import type { Page } from '@/types';
import { useApp } from '@/context/AppContext';
import { Logo } from './Logo';

const NAV_ITEMS: { page: Page; label: string; icon: typeof Home }[] = [
  { page: 'dashboard', label: 'Home', icon: Home },
  { page: 'chat', label: 'Ask AI', icon: MessageCircle },
  { page: 'goals', label: 'Goals', icon: Target },
  { page: 'schemes', label: 'Schemes', icon: Landmark },
  { page: 'learn', label: 'Learn', icon: GraduationCap },
  { page: 'fraud', label: 'Fraud Check', icon: Shield },
  { page: 'settings', label: 'Settings', icon: Settings },
  { page: 'howitworks', label: 'How It Works', icon: Info },
];

export function SideNav() {
  const { currentPage, setCurrentPage, judgeView, setJudgeView } = useApp();

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-full w-64 flex-col border-r border-gray-200 bg-white md:flex">
      <div className="px-5 py-5">
        <Logo size="md" />
      </div>
      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map((item) => {
          const isActive = currentPage === item.page;
          const Icon = item.icon;
          return (
            <button
              key={item.page}
              onClick={() => setCurrentPage(item.page)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Icon className="h-5 w-5" style={{ strokeWidth: isActive ? 2.5 : 2 }} />
              {item.label}
            </button>
          );
        })}
      </nav>
      <div className="border-t border-gray-200 p-3">
        <button
          onClick={() => setJudgeView(!judgeView)}
          className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
            judgeView
              ? 'bg-amber-50 text-amber-700'
              : 'text-gray-600 hover:bg-gray-50'
          }`}
        >
          <Eye className="h-5 w-5" />
          Judge View {judgeView ? 'ON' : 'OFF'}
        </button>
      </div>
    </aside>
  );
}
