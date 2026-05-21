import { useState, useEffect } from 'react';
import { MealData } from '../types';
import { getTodayKST, formatKoreanDate, formatDateKey } from '../utils/dateUtils';

interface HomeTabProps {
  meals: MealData[];
  onTabChange?: (tab: 'home' | 'schedule' | 'nutrition' | 'profile') => void;
}

export default function HomeTab({ meals, onTabChange }: HomeTabProps) {
  const [today, setToday] = useState<Date>(getTodayKST());
  const [lunch, setLunch] = useState<MealData | null>(null);
  const [dinner, setDinner] = useState<MealData | null>(null);
  const [displayDay, setDisplayDay] = useState<Date>(getTodayKST());
  const [isWeekend, setIsWeekend] = useState<boolean>(false);
  const [nextMealDayName, setNextMealDayName] = useState<string>('');

  useEffect(() => {
    const kstToday = getTodayKST();
    setToday(kstToday);
    setDisplayDay(kstToday);

    const day = kstToday.getDay();
    const weekend = day === 0 || day === 6;
    setIsWeekend(weekend);

    let targetDate = new Date(kstToday);
    if (day === 6) { // Saturday -> Show Monday
      targetDate.setDate(kstToday.getDate() + 2);
      setNextMealDayName('월요일');
    } else if (day === 0) { // Sunday -> Show Monday
      targetDate.setDate(kstToday.getDate() + 1);
      setNextMealDayName('월요일');
    }

    const targetKey = formatDateKey(targetDate);
    const dayLunch = meals.find(m => m.dateKey === targetKey && m.mealType === 'lunch');
    const dayDinner = meals.find(m => m.dateKey === targetKey && m.mealType === 'dinner');

    setLunch(dayLunch || null);
    setDinner(dayDinner || null);
  }, [meals]);

  // Use lunch details for top hero card showcase, or fallback
  const heroMeal = lunch;

  return (
    <div className="space-y-6 pb-28">
      {/* Hero Card */}
      <section className="mt-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="bg-surface-container-lowest rounded-lg organic-shadow overflow-hidden">
          <div className="relative h-[220px] w-full">
            <img 
              alt="Delicious golden fried cheese tonkatsu" 
              className="w-full h-full object-cover" 
              src={heroMeal?.heroImage || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAydHbXUtjNzQRDO46MDMgdvvECxfRNw0nivUkehvnHolkonEWIsjSpgXje8aX0F6-dZ9nibm4d_RTos1IrLyP8y6fC-V5J56UxhK0YvaF0WlvD_U22hUgcsNSesdmhjWbaUqL0TAvSZgRbSet6Y9fPJWuu-1N0NRYhHwbk89rjpnzUa63vVEhwIL7r1R2T0DBv4NItAME-3oC5ao1Evk3ufSzrFBIRyoI7aKqW4sQ6sNYhHrDmvXNXuQVWEakOzzqKG4iFssuvqETk'}
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-primary text-on-primary px-4 py-1 rounded-full text-[12px] font-bold shadow-md">
                오늘의 추천 급식
              </span>
              {isWeekend && (
                <span className="bg-error text-on-primary px-3 py-1 rounded-full text-[12px] font-bold shadow-md flex items-center gap-1">
                  <span className="material-symbols-outlined text-[14px]">event_upcoming</span>
                  다음 급식일 ({nextMealDayName}) 식단
                </span>
              )}
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex justify-between items-start mb-2">
              <div>
                <p className="text-primary font-bold text-label-md mb-1 flex items-center gap-1">
                  <span className="material-symbols-outlined text-[16px] text-primary">calendar_today</span>
                  {formatKoreanDate(today)}
                </p>
                <h2 className="text-headline-lg-mobile text-on-surface leading-tight font-gmarket font-bold">
                  {heroMeal ? heroMeal.title : '등록된 급식 없음'}
                </h2>
              </div>
              {heroMeal && (
                <div className="bg-secondary-container text-on-secondary-container px-3 py-2 rounded-2xl flex flex-col items-center select-none shadow-sm shrink-0 border border-secondary-fixed/30">
                  <span className="text-label-sm font-bold">에너지</span>
                  <span className="text-headline-sm font-gmarket font-semibold">{heroMeal.totalCalories}</span>
                  <span className="text-[10px]">kcal</span>
                </div>
              )}
            </div>
            
            {heroMeal?.tags && heroMeal.tags.length > 0 && (
              <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar">
                {heroMeal.tags.map(tag => (
                  <span key={tag} className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-full text-label-sm select-none">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Summary Cards */}
      <section className="space-y-6">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-headline-sm text-on-surface font-semibold flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-[24px]">restaurant_menu</span>
            오늘의 급식 요약
          </h3>
          {isWeekend && (
            <span className="text-xs text-outline font-semibold">
              * 주말에는 다음 급식일 식단을 제공합니다
            </span>
          )}
        </div>

        {/* Lunch Card */}
        {lunch ? (
          <div className="bg-surface-container-lowest p-6 rounded-lg organic-shadow border border-secondary-fixed/20 relative group transition-all duration-200">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <span className="bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full text-label-md font-bold select-none">
                  중식
                </span>
                <span className="text-on-surface-variant text-label-md">12:30 ~ 13:30</span>
              </div>
              <span className="text-primary font-bold text-label-md">{lunch.totalCalories} kcal</span>
            </div>
            <ul className="space-y-2 text-body-md text-on-surface-variant">
              {lunch.dishes.map((dish, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-primary/30 rounded-full shrink-0"></span>
                  <span>{dish}</span>
                </li>
              ))}
            </ul>
            {lunch.allergens && lunch.allergens.length > 0 && (
              <div className="mt-4 pt-4 border-t border-outline-variant/30 flex flex-wrap gap-1">
                <span className="text-[10px] text-outline px-2 py-0.5 rounded border border-outline/30 bg-surface-container-low select-none">
                  알레르기: {lunch.allergens.join(', ')}
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-surface-container-lowest p-6 rounded-lg border border-dashed border-outline-variant flex flex-col items-center justify-center py-10">
            <span className="material-symbols-outlined text-outline text-[40px] mb-2">no_meals</span>
            <p className="text-on-surface-variant font-medium">오늘은 등록된 중식 정보가 없습니다.</p>
          </div>
        )}

        {/* Dinner Card */}
        {dinner ? (
          <div className="bg-surface-container-low p-6 rounded-lg border border-transparent">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <span className="bg-outline-variant text-on-surface-variant px-3 py-1 rounded-full text-label-md font-bold select-none">
                  석식
                </span>
                <span className="text-on-surface-variant text-label-md">18:00 ~ 19:00</span>
              </div>
              <span className="text-on-surface-variant font-bold text-label-md">{dinner.totalCalories} kcal</span>
            </div>
            <ul className="space-y-2 text-body-md text-on-surface-variant opacity-90">
              {dinner.dishes.map((dish, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-tertiary/30 rounded-full shrink-0"></span>
                  <span>{dish}</span>
                </li>
              ))}
            </ul>
            {dinner.allergens && dinner.allergens.length > 0 && (
              <div className="mt-4 pt-4 border-t border-outline-variant/30 flex flex-wrap gap-1">
                <span className="text-[10px] text-outline px-2 py-0.5 rounded border border-outline/30 bg-surface-container-lowest select-none">
                  알레르기: {dinner.allergens.join(', ')}
                </span>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-surface-container-low p-6 rounded-lg border border-dashed border-outline-variant flex flex-col items-center justify-center py-10">
            <span className="material-symbols-outlined text-outline text-[40px] mb-2">no_meals</span>
            <p className="text-on-surface-variant font-medium">오늘은 등록된 석식 정보가 없습니다.</p>
          </div>
        )}
      </section>

      {/* Nutrition Quick View (Using dynamic rates) */}
      {(lunch || dinner) && (
        <section className="mt-6">
          <h3 className="text-headline-sm text-on-surface mb-4 px-1 font-semibold flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary">analytics</span>
            오늘의 권장 영양소 달성도 {(isWeekend && `(${nextMealDayName} 기준)`)}
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {/* Compute aggregate or use main lunch meal metrics */}
            {(() => {
              const activeMeal = lunch || dinner;
              if (!activeMeal) return null;
              
              const nutrients = [
                { label: '탄수화물', pct: activeMeal.nutrition.carbsPercent, text: `${activeMeal.nutrition.carbs}g`, offset: 125.6 - (125.6 * activeMeal.nutrition.carbsPercent) / 100 },
                { label: '단백질', pct: activeMeal.nutrition.proteinPercent, text: `${activeMeal.nutrition.protein}g`, offset: 125.6 - (125.6 * activeMeal.nutrition.proteinPercent) / 100 },
                { label: '지방', pct: activeMeal.nutrition.fatPercent, text: `${activeMeal.nutrition.fat}g`, offset: 125.6 - (125.6 * activeMeal.nutrition.fatPercent) / 100 },
              ];

              return nutrients.map((nut, index) => (
                <div key={index} className="bg-surface-container-lowest p-4 rounded-lg organic-shadow flex flex-col items-center relative group select-none border border-secondary-fixed/10">
                  <div className="relative w-14 h-14 mb-2 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle 
                        className="text-surface-container-high" 
                        cx="28" 
                        cy="28" 
                        fill="transparent" 
                        r="20" 
                        stroke="currentColor" 
                        strokeWidth="4"
                      />
                      <circle 
                        className="text-primary transition-all duration-1000 ease-out" 
                        cx="28" 
                        cy="28" 
                        fill="transparent" 
                        r="20" 
                        stroke="currentColor" 
                        strokeDasharray="125.6" 
                        strokeDashoffset={nut.offset} 
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-primary font-gmarket">
                      {nut.pct}%
                    </span>
                  </div>
                  <span className="text-label-sm font-semibold text-on-surface-variant">{nut.label}</span>
                  <span className="text-[10px] text-outline font-medium mt-0.5">{nut.text}</span>
                </div>
              ));
            })()}
          </div>
        </section>
      )}
    </div>
  );
}
