import { useState, useEffect } from 'react';
import { MealData } from '../types';
import { 
  getTodayKST, 
  getWeekDates, 
  getWeekOfMonth, 
  getDefaultSelectedDate,
  getKoreanDayOfWeek,
  formatDateKey
} from '../utils/dateUtils';

interface PlannerTabProps {
  meals: MealData[];
}

export default function PlannerTab({ meals }: PlannerTabProps) {
  const [today] = useState<Date>(getTodayKST());
  const [weeklyDates, setWeeklyDates] = useState<Date[]>([]);
  const [selectedDate, setSelectedDate] = useState<Date>(getTodayKST());
  const [weekTitle, setWeekTitle] = useState<string>('');
  
  const [lunch, setLunch] = useState<MealData | null>(null);
  const [dinner, setDinner] = useState<MealData | null>(null);

  useEffect(() => {
    // 1. Get dates from monday to friday for the week containing today's KST date
    const dates = getWeekDates(today);
    setWeeklyDates(dates);

    // 2. Set default selected date
    const defaultDate = getDefaultSelectedDate(today);
    setSelectedDate(defaultDate);

    // 3. Set standard week indicator title (e.g. "5월 3주차") based on today (or active week)
    setWeekTitle(getWeekOfMonth(today));
  }, [today]);

  useEffect(() => {
    // Whenever selectedDate changes, fetch meals matching its dateKey
    const targetKey = formatDateKey(selectedDate);
    const dayLunch = meals.find(m => m.dateKey === targetKey && m.mealType === 'lunch');
    const dayDinner = meals.find(m => m.dateKey === targetKey && m.mealType === 'dinner');

    setLunch(dayLunch || null);
    setDinner(dayDinner || null);
  }, [selectedDate, meals]);

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    // Dynamic week title based on selected date's week context
    setWeekTitle(getWeekOfMonth(date));
  };

  return (
    <div className="space-y-6 pb-28 animate-in fade-in duration-500">
      {/* Header Section */}
      <section>
        <span className="font-label-md text-label-md text-primary font-semibold tracking-wider">
          주간 식단
        </span>
        <div className="flex items-center justify-between mt-1">
          <h2 className="text-headline-lg-mobile font-gmarket font-bold text-headline-lg-mobile text-on-surface">
            {weekTitle}
          </h2>
          <button 
            type="button" 
            className="bg-surface-container-high p-2.5 rounded-full hover:bg-secondary-container transition-colors shadow-sm flex items-center justify-center cursor-pointer active:scale-95 duration-100"
          >
            <span className="material-symbols-outlined text-primary text-[22px]">calendar_month</span>
          </button>
        </div>
      </section>

      {/* Date Selector */}
      <section className="overflow-x-auto no-scrollbar -mx-5 px-5">
        <div className="flex gap-3 justify-between min-w-max pb-2">
          {weeklyDates.map((date, idx) => {
            const isSelected = formatDateKey(date) === formatDateKey(selectedDate);
            const isTodayDate = formatDateKey(date) === formatDateKey(today);
            const dayAbbr = getKoreanDayOfWeek(date);
            const dayNum = date.getDate();

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleDateSelect(date)}
                className={`flex flex-col items-center justify-center w-16 h-20 rounded-2xl transition-all duration-150 active:scale-95 shadow-sm border cursor-pointer ${
                  isSelected
                    ? 'bg-primary text-on-primary border-primary scale-100'
                    : 'bg-surface-container-lowest text-on-surface-variant border-outline-variant/30 hover:border-primary/30'
                }`}
              >
                <span className={`font-label-sm text-label-sm opacity-80 mb-1 ${isSelected ? 'text-on-primary font-semibold' : 'text-on-surface-variant'}`}>
                  {dayAbbr}
                </span>
                <span className="font-headline-md text-headline-md font-bold font-gmarket select-none">
                  {dayNum}
                </span>
                {isTodayDate && (
                  <div className={`w-1 h-1 rounded-full mt-1 ${isSelected ? 'bg-on-primary' : 'bg-primary'}`}></div>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Meal Cards Stack */}
      <div className="space-y-card-gap">
        {/* Lunch Card */}
        {lunch ? (
          <article className="bg-surface-container-lowest rounded-lg p-6 organic-shadow border border-secondary-fixed/10 relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="inline-block bg-secondary-fixed text-on-secondary-fixed-variant font-label-md text-label-md px-3 py-1 rounded-full mb-2 font-bold select-none">
                  중식
                </span>
                <h3 className="font-gmarket font-bold text-headline-lg-mobile text-on-surface leading-tight">
                  {lunch.title}
                </h3>
              </div>
              <div className="text-right shrink-0 select-none">
                <span className="font-gmarket font-semibold text-headline-sm text-primary">{lunch.totalCalories}</span>
                <span className="font-label-sm text-label-sm text-outline ml-0.5">kcal</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <ul className="space-y-2 font-body-md text-body-md text-on-surface-variant">
                  {lunch.dishes.map((dish, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-primary/30 rounded-full shrink-0"></span>
                      <span>{dish}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Nutrition Gauge */}
              <div className="flex flex-col items-center justify-center p-4 bg-surface-container-low rounded-2xl w-full md:w-32 select-none border border-secondary-fixed/5 shrink-0">
                <div className="relative w-16 h-16 mb-2 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <circle 
                      className="stroke-outline-variant opacity-20" 
                      cx="18" cy="18" r="16" 
                      fill="none" 
                      strokeWidth="3.5"
                    />
                    <circle 
                      className="stroke-primary" 
                      cx="18" cy="18" r="16" 
                      fill="none" 
                      strokeDasharray={`${lunch.nutrition.proteinPercent}, 100`} 
                      strokeLinecap="round" 
                      strokeWidth="3.5"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-label-sm text-label-sm font-bold text-primary font-gmarket">
                      {lunch.nutrition.proteinPercent}%
                    </span>
                  </div>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-semibold">
                  단백질 달성
                </span>
              </div>
            </div>

            {lunch.heroImage && (
              <div className="mt-6 rounded-2xl overflow-hidden h-36 relative select-none shadow-sm">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  src={lunch.heroImage} 
                  alt={lunch.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            )}
          </article>
        ) : (
          <div className="bg-surface-container-lowest p-8 rounded-lg border border-dashed border-outline-variant flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-outline text-[40px] mb-2">no_meals</span>
            <p className="text-on-surface-variant font-medium">선택한 날짜에 등록된 중식이 없습니다.</p>
          </div>
        )}

        {/* Dinner Card */}
        {dinner ? (
          <article className="bg-surface-container-lowest rounded-lg p-6 organic-shadow border border-secondary-fixed/10 relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="inline-block bg-tertiary-fixed text-on-tertiary-fixed-variant font-label-md text-label-md px-3 py-1 rounded-full mb-2 font-bold select-none">
                  석식
                </span>
                <h3 className="font-gmarket font-bold text-headline-lg-mobile text-on-surface leading-tight">
                  {dinner.title}
                </h3>
              </div>
              <div className="text-right shrink-0 select-none">
                <span className="font-gmarket font-semibold text-headline-sm text-tertiary">{dinner.totalCalories}</span>
                <span className="font-label-sm text-label-sm text-outline ml-0.5">kcal</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="flex-1">
                <ul className="space-y-2 font-body-md text-body-md text-on-surface-variant">
                  {dinner.dishes.map((dish, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-tertiary/30 rounded-full shrink-0"></span>
                      <span>{dish}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Nutrition Gauge */}
              <div className="flex flex-col items-center justify-center p-4 bg-surface-container-low rounded-2xl w-full md:w-32 select-none border border-secondary-fixed/5 shrink-0">
                <div className="relative w-16 h-16 mb-2 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <circle 
                      className="stroke-outline-variant opacity-20" 
                      cx="18" cy="18" r="16" 
                      fill="none" 
                      strokeWidth="3.5"
                    />
                    <circle 
                      className="stroke-tertiary" 
                      cx="18" cy="18" r="16" 
                      fill="none" 
                      strokeDasharray={`${dinner.nutrition.proteinPercent}, 100`} 
                      strokeLinecap="round" 
                      strokeWidth="3.5"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-label-sm text-label-sm font-bold text-tertiary font-gmarket">
                      {dinner.nutrition.proteinPercent}%
                    </span>
                  </div>
                </div>
                <span className="font-label-sm text-label-sm text-on-surface-variant font-semibold">
                  단백질 달성
                </span>
              </div>
            </div>
          </article>
        ) : (
          <div className="bg-surface-container-lowest p-8 rounded-lg border border-dashed border-outline-variant flex flex-col items-center justify-center text-center">
            <span className="material-symbols-outlined text-outline text-[40px] mb-2">no_meals</span>
            <p className="text-on-surface-variant font-medium">선택한 날짜에 등록된 석식이 없습니다.</p>
          </div>
        )}
      </div>
    </div>
  );
}
