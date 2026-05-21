import { useState, useEffect } from 'react';
import { MealData, MealItem } from '../types';
import { getTodayKST, getDefaultSelectedDate, formatDateKey, formatKoreanDate } from '../utils/dateUtils';

interface NutritionTabProps {
  meals: MealData[];
}

type FilterCategory = 'all' | 'rice' | 'soup' | 'side' | 'dessert';

export default function NutritionTab({ meals }: NutritionTabProps) {
  const [targetDate, setTargetDate] = useState<Date>(getTodayKST());
  const [activeMeal, setActiveMeal] = useState<MealData | null>(null);
  const [mealItems, setMealItems] = useState<MealItem[]>([]);
  const [selectedItemIds, setSelectedItemIds] = useState<Set<string>>(new Set());
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('all');
  const [showToast, setShowToast] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');

  useEffect(() => {
    // Determine the baseline date (weekday today or next Monday if weekend)
    const today = getTodayKST();
    const defaultDate = getDefaultSelectedDate(today);
    setTargetDate(defaultDate);

    // Get lunch for that target date
    const targetKey = formatDateKey(defaultDate);
    const lunchMeal = meals.find(m => m.dateKey === targetKey && m.mealType === 'lunch');
    
    if (lunchMeal) {
      setActiveMeal(lunchMeal);
      if (lunchMeal.items && lunchMeal.items.length > 0) {
        setMealItems(lunchMeal.items);
        // By default, select all items as pre-population
        setSelectedItemIds(new Set(lunchMeal.items.map(item => item.id)));
      } else {
        // Fallback fallback items if structure lacks them
        setMealItems([]);
        setSelectedItemIds(new Set());
      }
    }
  }, [meals]);

  // Aggregate selected totals
  const totals = mealItems.reduce(
    (acc, item) => {
      if (selectedItemIds.has(item.id)) {
        acc.kcal += item.kcal;
        acc.protein += item.protein;
        acc.carbs += item.carbs;
        acc.fat += item.fat;
      }
      return acc;
    },
    { kcal: 0, protein: 0, carbs: 0, fat: 0 }
  );

  // Benchmarks
  const TARGET_CARBS = 250;
  const TARGET_PROTEIN = 60;
  const TARGET_FAT = 50;

  const carbsPct = Math.min(100, Math.round((totals.carbs / TARGET_CARBS) * 100));
  const proteinPct = Math.min(100, Math.round((totals.protein / TARGET_PROTEIN) * 100));
  const fatPct = Math.min(100, Math.round((totals.fat / TARGET_FAT) * 100));

  const handleToggleSelect = (itemId: string) => {
    const updated = new Set(selectedItemIds);
    if (updated.has(itemId)) {
      updated.delete(itemId);
    } else {
      updated.add(itemId);
    }
    setSelectedItemIds(updated);
  };

  const handleSaveCalculation = () => {
    setToastMessage(`총 ${totals.kcal} kcal 영양 계산 결과가 성공적으로 기록되었습니다!`);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const filterChips: { id: FilterCategory; label: string }[] = [
    { id: 'all', label: '전체' },
    { id: 'rice', label: '밥류' },
    { id: 'soup', label: '국/찌개' },
    { id: 'side', label: '반찬' },
    { id: 'dessert', label: '디저트' },
  ];

  const filteredItems = mealItems.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  // Food generic image matcher based on name & category
  const getFoodImage = (item: MealItem): string => {
    // Specific item image map
    const nameMap: Record<string, string> = {
      '치즈돈까스': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAydHbXUtjNzQRDO46MDMgdvvECxfRNw0nivUkehvnHolkonEWIsjSpgXje8aX0F6-dZ9nibm4d_RTos1IrLyP8y6fC-V5J56UxhK0YvaF0WlvD_U22hUgcsNSesdmhjWbaUqL0TAvSZgRbSet6Y9fPJWuu-1N0NRYhHwbk89rjpnzUa63vVEhwIL7r1R2T0DBv4NItAME-3oC5ao1Evk3ufSzrFBIRyoI7aKqW4sQ6sNYhHrDmvXNXuQVWEakOzzqKG4iFssuvqETk',
      '현미밥': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCGF0L85qXy5JyZca4KNnb6mBN3_6qCqJ2TpUNBvFGsLhIxPSf95QpxxtW7d9Vi7UHcFYwDq3QsqSIQ4Q_emMPBbQEPt2GjpUIiC-q_UGxOg1sXI8N9elPtlZ7gysOnU1zq6BwstGCRhzYXDb6-27eTxttut4RTdpe5kFA115WgQ50d1P9o3AHQZYsb66jftkCR7cRY9G7jqpnPx86zjQ2fHR64zaDIYyg9Fx_WdCAIbsNayWfcGYZnXuLG7xasszIxdUNtALne_NuH',
      '돼지고기 김치찌개': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBnfrYGioVYcdSc2MDkwPRuEMjgFBfJQOs-_dufhm6WLmO1WOb_qMpkwtQama-F-_n864KnQarI3oPDzVTA7PolKQfnUdVpiX05_bjSBankown1iejnfFz05F8w63vUSGNLu0khoWiNU44tizPoxAMnot38uPqvgW4HiOkskI62wBlQ4hfmBXWY_UBGo9V9xJrfO4l9UuGlcXZh5xBxDJBvdHwICcWgt4qIA2BsZ7PQBF-WJSoAH5xvCL0ia1auIm10sqlboQCkgaT5',
      '계절 나물무침': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUx1QL9-blmQ1cveW5g_14H9_FghM7jNcP6Ao3cDANFtR2woprNyRB4nNVMHiH-irmVN46FrgC_E80XEeQR7pkrrJ7roU_Q7Mw3wa6P7VZspKbCwe1rRahpBIvB8vIeyeuw6d4YjYHkNiNpYzeCUGRK-oDJoj4I9zt-tTuQh9EgkKgBKN-wfSShPEc8VS8mAgFQJ3DDIocXXDD0GSk9mttgcdm0AqmAuUGTyODDP7rTJWVv-Kdmz7l1jdwE8Cl48nTtXq46yxmuB__',
      '임연수어구이': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVpE79CQIDQQ9Wirgk1sutEB76i5jzrC2VVlX77aSuuicraf8TxSZ0UGj_HcNWyFdiGjxKW1AdHGCGKipl2zctlhu1Q8jr_p00hGh79hXi7yN8lAcvmhdU-l_pob-bRHfaczSwMBmzeOdZlVYRnVT79-BrsF7fsg88yWwY72UiFoYFDn6YVLI_c-8BRXgOjtP7cNJhqtsrfKYK-T_NuT4_o9y_n7I604BDPk2mr7mqoA8BcL2hl33N5o0NY-uIevClx6dbcDtZ4GPe'
    };

    if (nameMap[item.name]) {
      return nameMap[item.name];
    }

    // Fallbacks
    switch (item.category) {
      case 'rice':
        return 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&q=80&w=200';
      case 'soup':
        return 'https://images.unsplash.com/photo-1547592165-e1d17f1a0655?auto=format&fit=crop&q=80&w=200';
      case 'side':
        return 'https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=200';
      case 'dessert':
        return 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=200';
    }
  };

  return (
    <div className="space-y-6 pb-40 animate-in fade-in duration-500">
      {/* Dynamic Toast Feedback Overlay */}
      {showToast && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 bg-primary text-on-primary px-6 py-3 rounded-full shadow-2lg font-semibold flex items-center gap-2 text-sm max-w-[90%] whitespace-nowrap animate-bounce">
          <span className="material-symbols-outlined text-[18px]">verified</span>
          {toastMessage}
        </div>
      )}

      {/* Target Date Descriptor */}
      <section className="flex justify-between items-center bg-secondary-container/10 px-4 py-2 rounded-xl border border-secondary-fixed/5">
        <span className="text-xs font-semibold text-primary">기준 날짜</span>
        <span className="text-xs font-bold text-on-surface-variant">
          {formatKoreanDate(targetDate)} 중식 기준
        </span>
      </section>

      {/* Nutrition Summary Card */}
      <section className="bg-surface-container-lowest rounded-lg p-6 custom-shadow relative overflow-hidden border border-secondary-fixed/10">
        <div className="relative z-10">
          <h2 className="font-gmarket font-semibold text-headline-md text-primary mb-6">
            오늘의 선택 영양
          </h2>
          
          <div className="flex items-baseline gap-1.5 mb-8">
            <span id="total-kcal" className="font-gmarket text-display-lg font-bold text-on-background leading-normal">
              {totals.kcal}
            </span>
            <span className="font-headline-sm text-headline-sm text-on-surface-variant font-medium">
              kcal
            </span>
          </div>

          <div className="space-y-6">
            {/* Protein Progress */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-label-md text-label-md text-on-surface-variant font-semibold">단백질</span>
                <span className="font-label-md text-label-md text-primary font-bold">
                  {totals.protein}g / {TARGET_PROTEIN}g
                </span>
              </div>
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${proteinPct}%` }}
                ></div>
              </div>
            </div>

            {/* Carbs Progress */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-label-md text-label-md text-on-surface-variant font-semibold">탄수화물</span>
                <span className="font-label-md text-label-md text-primary font-bold">
                  {totals.carbs}g / {TARGET_CARBS}g
                </span>
              </div>
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${carbsPct}%` }}
                ></div>
              </div>
            </div>

            {/* Fat Progress */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="font-label-md text-label-md text-on-surface-variant font-semibold">지방</span>
                <span className="font-label-md text-label-md text-primary font-bold">
                  {totals.fat}g / {TARGET_FAT}g
                </span>
              </div>
              <div className="h-2 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
                  style={{ width: `${fatPct}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Backdrop Graphic */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary-container opacity-20 rounded-full blur-3xl select-none pointer-events-none"></div>
      </section>

      {/* Filter Chips */}
      <section className="mb-6 overflow-x-auto no-scrollbar flex gap-3 pb-2 -mx-5 px-5">
        {filterChips.map((chip) => {
          const isActive = activeCategory === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              onClick={() => setActiveCategory(chip.id)}
              className={`px-5 py-2 rounded-full font-label-md text-label-md cursor-pointer shadow-sm transition-all text-sm select-none shrink-0 ${
                isActive
                  ? 'bg-primary text-on-primary font-bold scale-95'
                  : 'bg-surface-container-low text-on-surface-variant border border-outline-variant/30 hover:bg-surface-container-high'
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </section>

      {/* Menu Selection List */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-card-gap mb-12">
        {filteredItems.map((item) => {
          const isSelected = selectedItemIds.has(item.id);
          return (
            <div
              key={item.id}
              onClick={() => handleToggleSelect(item.id)}
              className={`group cursor-pointer bg-surface-container-lowest rounded-lg p-5 border-2 transition-all relative overflow-hidden flex items-center justify-between organic-shadow ${
                isSelected
                  ? 'border-primary ring-4 ring-primary/5 selected'
                  : 'border-transparent hover:border-outline-variant'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-surface-container shrink-0 select-none">
                  <img 
                    alt={item.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform" 
                    src={getFoodImage(item)}
                  />
                </div>
                <div>
                  <h3 className="font-gmarket font-semibold text-headline-sm text-on-surface">
                    {item.name}
                  </h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mt-1 font-gmarket">
                    {item.kcal} kcal
                  </p>
                </div>
              </div>

              {/* Action Check circle */}
              <div 
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                  isSelected
                    ? 'bg-primary border-primary text-on-primary'
                    : 'border-2 border-outline-variant text-transparent'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  check
                </span>
              </div>
            </div>
          );
        })}

        {filteredItems.length === 0 && (
          <div className="col-span-full py-12 text-center bg-surface-container-lowest rounded-lg border border-dashed border-outline-variant flex flex-col items-center">
            <span className="material-symbols-outlined text-[40px] text-outline mb-2">category_search</span>
            <p className="text-on-surface-variant font-medium">필터링 유형에 맞는 음식이 없습니다.</p>
          </div>
        )}
      </section>

      {/* Fixed Call To Action Button Footer */}
      <div className="fixed bottom-[96px] left-0 w-full px-container-padding-mobile flex justify-center pointer-events-none">
        <button
          type="button"
          onClick={handleSaveCalculation}
          className="pointer-events-auto bg-primary text-on-primary px-12 py-5 rounded-full font-gmarket font-bold text-headline-sm shadow-xl hover:shadow-primary/20 active:scale-95 duration-100 transition-all w-full max-w-md select-none"
        >
          계산 결과 저장하기
        </button>
      </div>
    </div>
  );
}
