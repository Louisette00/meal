interface BottomNavProps {
  activeTab: 'home' | 'schedule' | 'nutrition' | 'profile';
  setActiveTab: (tab: 'home' | 'schedule' | 'nutrition' | 'profile') => void;
}

export default function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  const navItems = [
    { id: 'home' as const, label: '홈', icon: 'home' },
    { id: 'schedule' as const, label: '식단표', icon: 'calendar_month' },
    { id: 'nutrition' as const, label: '영양계산', icon: 'calculate' },
    { id: 'profile' as const, label: '프로필', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-4 pt-2 bg-surface-container-lowest dark:bg-surface-container-highest shadow-2lg rounded-t-lg border-t border-surface-container-high/30">
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center transition-all duration-150 py-1 px-4 cursor-pointer ${
              isActive
                ? 'bg-primary text-on-primary rounded-xl scale-95 px-6 font-bold'
                : 'text-primary hover:bg-secondary-container/20'
            }`}
          >
            <span 
              className="material-symbols-outlined text-[24px] mb-0.5" 
              style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
            >
              {item.icon}
            </span>
            <span className="font-label-sm text-label-sm">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
