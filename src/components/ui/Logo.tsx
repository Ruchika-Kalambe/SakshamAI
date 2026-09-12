import { Sparkles } from 'lucide-react';

export function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = {
    sm: { icon: 18, text: 'text-lg' },
    md: { icon: 24, text: 'text-xl' },
    lg: { icon: 32, text: 'text-2xl' },
  };
  const s = sizes[size];

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 p-1.5 shadow-sm">
        <Sparkles className={`h-${s.icon / 3} w-${s.icon / 3} text-white`} style={{ width: s.icon, height: s.icon }} />
      </div>
      <span className={`font-bold tracking-tight ${s.text} text-gray-900`}>
        Saksham<span className="text-emerald-600">AI</span>
      </span>
    </div>
  );
}
