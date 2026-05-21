import { useState, useMemo } from 'react';
import AppHeader from './components/AppHeader';
import BottomNav from './components/BottomNav';
import HomeTab from './components/HomeTab';
import PlannerTab from './components/PlannerTab';
import NutritionTab from './components/NutritionTab';
import ProfileTab from './components/ProfileTab';

import { getTodayKST } from './utils/dateUtils';
import { generateMockMeals } from './data/mockData';

type TabType = 'home' | 'schedule' | 'nutrition' | 'profile';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  
  // 1. Memoize target day and mock meals generated from KST Today
  const today = useMemo(() => getTodayKST(), []);
  const meals = useMemo(() => generateMockMeals(today), [today]);

  const handleRightAction = () => {
    if (activeTab === 'profile') {
      alert('설정 메뉴가 실행되었습니다.');
    } else if (activeTab === 'nutrition') {
      alert('영양 계산을 시작합니다.');
    } else {
      alert('새로운 알림이 없습니다.');
    }
  };

  // Determine dynamic header rightIcon based on activeTab
  const headerRightIcon = useMemo(() => {
    switch (activeTab) {
      case 'profile':
        return 'settings';
      case 'nutrition':
        return 'calculate';
      default:
        return 'notifications';
    }
  }, [activeTab]);

  return (
    <div className="bg-background text-on-background min-h-screen pb-32">
      {/* Dynamic Top Appbar */}
      <AppHeader 
        title="씨마스고등학교 급식" 
        rightIcon={headerRightIcon}
        onRightClick={handleRightAction}
      />

      {/* Main Single Screen Router Frame */}
      <main className="max-w-xl mx-auto px-container-padding-mobile">
        {activeTab === 'home' && (
          <HomeTab meals={meals} onTabChange={setActiveTab} />
        )}
        {activeTab === 'schedule' && (
          <PlannerTab meals={meals} />
        )}
        {activeTab === 'nutrition' && (
          <NutritionTab meals={meals} />
        )}
        {activeTab === 'profile' && (
          <ProfileTab />
        )}
      </main>

      {/* Bottom Navigation Control Rail */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
