import { Home, MessageCircle, Target, Landmark, GraduationCap } from 'lucide-react';
import type { Page } from '@/types';
import { useApp } from '@/context/AppContext';

const NAV_ITEMS: { page: Page; label: string; icon: typeof Home }[] = [
  { page: 'dashboard', label: 'Home', icon: Home },
  { page: 'chat', label: 'Ask AI', icon: MessageCircle },
  { page: 'goals', label: 'Goals', icon: Target },
  { page: 'schemes', label: 'Schemes', icon: Landmark },
  { page: 'learn', label: 'Learn', icon: GraduationCap },
];

export function BottomNav() {
  const { currentPage, setCurrentPage } = useApp();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-gray-200 bg-white/95 backdrop-blur-sm md:hidden">
      <div className="flex items-stretch justify-around px-1 py-1">
        {NAV_ITEMS.map((item) => {
          const isActive = currentPage === item.page;
          const Icon = item.icon;
          return (
            <button
              key={item.page}
              onClick={() => setCurrentPage(item.page)}
              className={`flex flex-1 flex-col items-center gap-0.5 rounded-lg py-2 transition-colors ${
                isActive ? 'text-emerald-600' : 'text-gray-400'
              }`}
            >
              <Icon className="h-5 w-5" style={{ strokeWidth: isActive ? 2.5 : 2 }} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
