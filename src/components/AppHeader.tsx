import { LucideIcon } from 'lucide-react';

interface AppHeaderProps {
  title?: string;
  rightIcon?: string;
  onRightClick?: () => void;
  leftIcon?: string;
}

export default function AppHeader({ title = '씨마스고등학교 급식', rightIcon = 'notifications', onRightClick }: AppHeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-surface-container-high/40 flex justify-between items-center w-full px-container-padding-mobile py-4 max-w-7xl mx-auto">
      <div className="flex items-center gap-2">
        <span className="material-symbols-outlined text-primary text-[24px]" style={{ fontVariationSettings: "'FILL' 1" }}>
          restaurant
        </span>
        <h1 className="font-gmarket font-bold text-headline-sm text-primary">
          {title}
        </h1>
      </div>
      <div className="flex items-center gap-3">
        {rightIcon && (
          <button 
            type="button"
            onClick={onRightClick} 
            className="material-symbols-outlined text-primary hover:opacity-80 transition-all active:scale-95 flex items-center justify-center p-1"
          >
            {rightIcon}
          </button>
        )}
      </div>
    </header>
  );
}
