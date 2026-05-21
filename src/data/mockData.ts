import { MealData, MealItem } from '../types';
import { getWeekDates, formatDateKey, formatKoreanDate, getKoreanDayOfWeek } from '../utils/dateUtils';

// Helper to generate meal items for an active meal
const createDefaultMealItems = (mealType: 'lunch' | 'dinner', dayOfWeek: string): MealItem[] => {
  if (mealType === 'lunch') {
    switch (dayOfWeek) {
      case '월':
        return [
          { id: 'mon-l-1', name: '소불고기덮밥', category: 'rice', kcal: 420, protein: 22, carbs: 65, fat: 8 },
          { id: 'mon-l-2', name: '팽이두부된장국', category: 'soup', kcal: 120, protein: 6, carbs: 12, fat: 3 },
          { id: 'mon-l-3', name: '해물파전', category: 'side', kcal: 180, protein: 8, carbs: 22, fat: 6 },
          { id: 'mon-l-4', name: '석박지', category: 'side', kcal: 25, protein: 1, carbs: 5, fat: 0 },
          { id: 'mon-l-5', name: '요구르트', category: 'dessert', kcal: 45, protein: 1, carbs: 10, fat: 0 }
        ];
      case '화':
        return [
          { id: 'tue-l-1', name: '치킨마요덮밥', category: 'rice', kcal: 460, protein: 18, carbs: 70, fat: 12 },
          { id: 'tue-l-2', name: '가쓰오우동국', category: 'soup', kcal: 110, protein: 4, carbs: 18, fat: 1 },
          { id: 'tue-l-3', name: '문어소시지볶음', category: 'side', kcal: 160, protein: 10, carbs: 5, fat: 11 },
          { id: 'tue-l-4', name: '배추김치', category: 'side', kcal: 20, protein: 1, carbs: 4, fat: 0 },
          { id: 'tue-l-5', name: '방울토마토', category: 'dessert', kcal: 40, protein: 1, carbs: 8, fat: 0 }
        ];
      case '수':
        return [
          { id: 'wed-l-1', name: '토마토스파게티', category: 'rice', kcal: 350, protein: 14, carbs: 60, fat: 6 },
          { id: 'wed-l-2', name: '크림생선까스', category: 'side', kcal: 220, protein: 12, carbs: 18, fat: 10 },
          { id: 'wed-l-3', name: '케이준 치킨 샐러드', category: 'side', kcal: 165, protein: 10, carbs: 12, fat: 9 },
          { id: 'wed-l-4', name: '수제 오이피클', category: 'side', kcal: 15, protein: 0, carbs: 4, fat: 0 },
          { id: 'wed-l-5', name: '레몬에이드', category: 'dessert', kcal: 50, protein: 0, carbs: 12, fat: 0 }
        ];
      case '목': // 치즈돈까스 정식 (이미지 2 매칭)
        return [
          { id: 'thu-l-1', name: '흰밥', category: 'rice', kcal: 300, protein: 5, carbs: 65, fat: 1 },
          { id: 'thu-l-2', name: '가쓰오장국', category: 'soup', kcal: 95, protein: 4, carbs: 12, fat: 1 },
          { id: 'thu-l-3', name: '치즈돈까스', category: 'side', kcal: 380, protein: 24, carbs: 28, fat: 18 },
          { id: 'thu-l-4', name: '양배추샐러드*참깨D', category: 'side', kcal: 120, protein: 2, carbs: 8, fat: 9 },
          { id: 'thu-l-5', name: '깍두기', category: 'side', kcal: 15, protein: 0, carbs: 3, fat: 0 },
          { id: 'thu-l-6', name: '레몬에이드', category: 'dessert', kcal: 35, protein: 0, carbs: 9, fat: 0 }
        ];
      case '금':
        return [
          { id: 'fri-l-1', name: '곤드레나물밥', category: 'rice', kcal: 320, protein: 6, carbs: 62, fat: 2 },
          { id: 'fri-l-2', name: '소고기뭇국', category: 'soup', kcal: 140, protein: 12, carbs: 6, fat: 7 },
          { id: 'fri-l-3', name: '갈치오븐구이', category: 'side', kcal: 180, protein: 18, carbs: 2, fat: 11 },
          { id: 'fri-l-4', name: '무말랭이무침', category: 'side', kcal: 25, protein: 1, carbs: 5, fat: 0 },
          { id: 'fri-l-5', name: '꿀맛 부영사과', category: 'dessert', kcal: 55, protein: 0, carbs: 14, fat: 0 }
        ];
      default:
        return [];
    }
  } else { // 석식
    switch (dayOfWeek) {
      case '월':
        return [
          { id: 'mon-d-1', name: '돈골라멘/차슈', category: 'side', kcal: 480, protein: 20, carbs: 58, fat: 14 },
          { id: 'mon-d-2', name: '수제김말이튀김', category: 'side', kcal: 150, protein: 2, carbs: 22, fat: 6 },
          { id: 'mon-d-3', name: '국물떡볶이(소)', category: 'side', kcal: 160, protein: 4, carbs: 30, fat: 2 },
          { id: 'mon-d-4', name: '단무지', category: 'side', kcal: 10, protein: 0, carbs: 2, fat: 0 },
          { id: 'mon-d-5', name: '요구르트', category: 'dessert', kcal: 45, protein: 1, carbs: 10, fat: 0 }
        ];
      case '화':
        return [
          { id: 'tue-d-1', name: '흰밥', category: 'rice', kcal: 310, protein: 5, carbs: 65, fat: 1 },
          { id: 'tue-d-2', name: '얼큰김치찌개', category: 'soup', kcal: 150, protein: 10, carbs: 8, fat: 9 },
          { id: 'tue-d-3', name: '소금구이삼겹살', category: 'side', kcal: 320, protein: 18, carbs: 1, fat: 26 },
          { id: 'tue-d-4', name: '파채무침/쌈장', category: 'side', kcal: 50, protein: 1, carbs: 4, fat: 3 },
          { id: 'tue-d-5', name: '포기김치', category: 'side', kcal: 15, protein: 0, carbs: 3, fat: 0 }
        ];
      case '수':
        return [
          { id: 'wed-d-1', name: '마파두부덮밥', category: 'rice', kcal: 410, protein: 14, carbs: 66, fat: 8 },
          { id: 'wed-d-2', name: '계란파국', category: 'soup', kcal: 80, protein: 5, carbs: 3, fat: 5 },
          { id: 'wed-d-3', name: '꿔바로우', category: 'side', kcal: 210, protein: 12, carbs: 24, fat: 7 },
          { id: 'wed-d-4', name: '짜사이무침', category: 'side', kcal: 15, protein: 0, carbs: 3, fat: 0 },
          { id: 'wed-d-5', name: '망고주스', category: 'dessert', kcal: 65, protein: 0, carbs: 16, fat: 0 }
        ];
      case '목': // 매콤 닭다리 오븐구이 (이미지 2 매칭)
        return [
          { id: 'thu-d-1', name: '현미밥', category: 'rice', kcal: 320, protein: 6, carbs: 68, fat: 2 },
          { id: 'thu-d-2', name: '어묵탕', category: 'soup', kcal: 110, protein: 7, carbs: 12, fat: 4 },
          { id: 'thu-d-3', name: '매콤닭다리오븐구이', category: 'side', kcal: 240, protein: 18, carbs: 4, fat: 15 },
          { id: 'thu-d-4', name: '푸실리파스타샐러드', category: 'side', kcal: 135, protein: 3, carbs: 20, fat: 5 },
          { id: 'thu-d-5', name: '깍두기/배추김치', category: 'side', kcal: 15, protein: 1, carbs: 3, fat: 0 },
          { id: 'thu-d-6', name: '사과주스', category: 'dessert', kcal: 60, protein: 0, carbs: 15, fat: 0 }
        ];
      case '금':
        return [
          { id: 'fri-d-1', name: '비프카레라이스', category: 'rice', kcal: 450, protein: 12, carbs: 75, fat: 9 },
          { id: 'fri-d-2', name: '맑은계란국', category: 'soup', kcal: 70, protein: 4, carbs: 2, fat: 4 },
          { id: 'fri-d-3', name: '고구마치즈고로케', category: 'side', kcal: 180, protein: 4, carbs: 22, fat: 8 },
          { id: 'fri-d-4', name: '양배추키위샐러드', category: 'side', kcal: 85, protein: 1, carbs: 6, fat: 6 },
          { id: 'fri-d-5', name: '포기김치', category: 'side', kcal: 15, protein: 0, carbs: 3, fat: 0 }
        ];
      default:
        return [];
    }
  }
};

/**
 * Generates mock data dynamic for the week containing the baseDate KST.
 */
export const generateMockMeals = (baseDate: Date): MealData[] => {
  const dates = getWeekDates(baseDate);
  const meals: MealData[] = [];

  const mealTemplates = [
    {
      dayIndex: 0, // 월
      dayName: '월',
      lunchTitle: '소불고기덮밥 정식',
      lunchDishes: ['소불고기덮밥(5.6.8.13.16)', '팽이두부된장국(5.6.13.18)', '해물파전(1.5.6.9.13.17.18)', '석박지(9.13)', '요구르트(2)'],
      lunchKcal: 790,
      lunchProtein: 37, lunchCarbs: 107, lunchFat: 14,
      lunchImg: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=600',
      lunchTags: ['#한식대장', '#달콤짭쪼름', '#소고기폭발'],
      lunchAllergens: ['대두', '밀', '소고기', '우유', '해물'],

      dinnerTitle: '수제 차슈 돈골라면',
      dinnerDishes: ['돈골라멘/차슈고명(1.2.5.6.10.13.15.16)', '수제김말이튀김(1.5.6)', '국물떡볶이(소)(1.5.6.13)', '단무지', '요구르트(2)'],
      dinnerKcal: 810,
      dinnerProtein: 27, dinnerCarbs: 112, dinnerFat: 22,
      dinnerImg: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&q=80&w=600',
      dinnerTags: ['#라멘맛집', '#겉바속촉김말이', '#매콤달콤'],
      dinnerAllergens: ['대두', '밀', '우유', '돼지', '계란']
    },
    {
      dayIndex: 1, // 화
      dayName: '화',
      lunchTitle: '치킨마요덮밥',
      lunchDishes: ['치킨마요덮밥(1.5.6.13.15)', '가쓰오우동국(1.5.6.9.13.18)', '문어소시지볶음(2.5.6.10.15)', '배추김치(9.13)', '방울토마토'],
      lunchKcal: 820,
      lunchProtein: 30, lunchCarbs: 101, lunchFat: 24,
      lunchImg: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=600',
      lunchTags: ['#든든한한끼', '#치킨폭포', '#인기튀김'],
      lunchAllergens: ['대두', '밀', '닭고기', '계란', '우유'],

      dinnerTitle: '오븐 삼겹살 소금구이',
      dinnerDishes: ['흰밥', '얼큰김치찌개(5.6.9.10.13)', '소금구이삼겹살(10)', '파채무침/쌈장(5.6.13)', '포기김치(9.13)'],
      dinnerKcal: 850,
      dinnerProtein: 33, dinnerCarbs: 69, dinnerFat: 38,
      dinnerImg: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=600',
      dinnerTags: ['#삼겹살데이', '#겉바속촉', '#얼큰국물'],
      dinnerAllergens: ['대두', '밀', '돼지고기']
    },
    {
      dayIndex: 2, // 수
      dayName: '수',
      lunchTitle: '토마토 제스트 스파게티',
      lunchDishes: ['토마토스파게티(1.2.5.6.12.13)', '크림생선까스(1.2.5.6.13.15)', '케이준 치킨 샐러드(1.5.6.13.15)', '수제 오이피클', '레몬에이드'],
      lunchKcal: 740,
      lunchProtein: 26, lunchCarbs: 102, lunchFat: 19,
      lunchImg: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600',
      lunchTags: ['#양식Day', '#상큼토마토', '#고소한치즈'],
      lunchAllergens: ['대두', '밀', '우유', '닭고기', '돼지고기', '토마토'],

      dinnerTitle: '마파두부 정통 덮밥',
      dinnerDishes: ['마파두부덮밥(5.6.10.12.13)', '계란파국(1.5.6.13)', '꿔바로우(1.5.6.10.13)', '짜사이무침', '망고주스'],
      dinnerKcal: 710,
      dinnerProtein: 31, dinnerCarbs: 93, dinnerFat: 19,
      dinnerImg: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=600',
      dinnerTags: ['#중화요리', '#정통마파', '#매콤달달'],
      dinnerAllergens: ['대두', '밀', '계란', '돼지고기']
    },
    {
      dayIndex: 3, // 목 (치즈돈까스 정식 - 이미지 2 매칭)
      dayName: '목',
      lunchTitle: '치즈돈까스 정식',
      lunchDishes: [
        '치즈돈까스(1.2.5.6.10.12.13.15.16)',
        '가쓰오장국(1.5.6.7.9.13.18)',
        '양배추샐러드*참깨D(1.2.5.6.12.13)',
        '깍두기(9.13)',
        '흰밥',
        '레몬에이드'
      ],
      lunchKcal: 845,
      lunchProtein: 35, lunchCarbs: 112, lunchFat: 28,
      lunchImg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAydHbXUtjNzQRDO46MDMgdvvECxfRNw0nivUkehvnHolkonEWIsjSpgXje8aX0F6-dZ9nibm4d_RTos1IrLyP8y6fC-V5J56UxhK0YvaF0WlvD_U22hUgcsNSesdmhjWbaUqL0TAvSZgRbSet6Y9fPJWuu-1N0NRYhHwbk89rjpnzUa63vVEhwIL7r1R2T0DBv4NItAME-3oC5ao1Evk3ufSzrFBIRyoI7aKqW4sQ6sNYhHrDmvXNXuQVWEakOzzqKG4iFssuvqETk',
      lunchTags: ['#바삭한', '#치즈폭발', '#인기메뉴'],
      lunchAllergens: ['대두', '밀', '우유', '토마토', '돼지고기'],

      dinnerTitle: '매콤 닭다리 오븐구이',
      dinnerDishes: [
        '얼큰소고기무국(5.6.13.16)',
        '해물파전(1.5.6.9.13.17.18)',
        '콩나물무침(5)',
        '배추김치(9.13)',
        '현미밥',
        '요구르트(2)'
      ],
      dinnerKcal: 720,
      dinnerProtein: 32, dinnerCarbs: 93, dinnerFat: 21,
      dinnerImg: 'https://images.unsplash.com/photo-1598103442097-8b74394b98c6?auto=format&fit=crop&q=80&w=600',
      dinnerTags: ['#오븐구이', '#촉촉한속살', '#단백질최고'],
      dinnerAllergens: ['쇠고기', '조개류', '오징어']
    },
    {
      dayIndex: 4, // 금
      dayName: '금',
      lunchTitle: '곤드레 향긋 나물밥',
      lunchDishes: ['곤드레나물밥(5.6.13)', '소고기뭇국(5.6.13.16)', '갈치오븐구이(5.6.13)', '무말랭이무침', '꿀맛 부영사과'],
      lunchKcal: 780,
      lunchProtein: 36, lunchCarbs: 78, lunchFat: 20,
      lunchImg: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600',
      lunchTags: ['#힐링한식', '#향긋한나물', '#바삭갈치'],
      lunchAllergens: ['대두', '밀', '소고기', '생선'],

      dinnerTitle: '비프 사골 카레 정식',
      dinnerDishes: ['비프카레라이스(2.5.6.10.13.16)', '맑은계란국(1.5.6.13)', '고구마치즈고로케(2.5.6.10)', '양배추키위샐러드(1.2)', '포기김치(9.13)'],
      dinnerKcal: 750,
      dinnerProtein: 21, dinnerCarbs: 105, dinnerFat: 17,
      dinnerImg: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600',
      dinnerTags: ['#카레라이스', '#바삭고로케', '#달콤상콤'],
      dinnerAllergens: ['대두', '밀', '소고기', '우유', '계란']
    }
  ];

  for (const date of dates) {
    const dayOfWeek = getKoreanDayOfWeek(date);
    const template = mealTemplates.find(t => t.dayName === dayOfWeek);

    if (template) {
      // Create lunch meal
      const lunchKstString = formatKoreanDate(date);
      const kstDateKey = formatDateKey(date);
      
      const lunchNutrition = {
        carbs: template.lunchCarbs,
        protein: template.lunchProtein,
        fat: template.lunchFat,
        carbsPercent: Math.round((template.lunchCarbs / 250) * 100),
        proteinPercent: Math.round((template.lunchProtein / 60) * 100),
        fatPercent: Math.round((template.lunchFat / 50) * 100)
      };

      const lunchItems = createDefaultMealItems('lunch', dayOfWeek);

      meals.push({
        id: `lunch-${kstDateKey}`,
        schoolName: '씨마스고등학교',
        date: lunchKstString,
        dateKey: kstDateKey,
        dayOfWeek,
        mealType: 'lunch',
        title: template.lunchTitle,
        dishes: template.lunchDishes,
        totalCalories: template.lunchKcal,
        nutrition: lunchNutrition,
        allergens: template.lunchAllergens,
        heroImage: template.lunchImg,
        tags: template.lunchTags,
        items: lunchItems
      });

      // Create dinner meal
      const dinnerNutrition = {
        carbs: template.dinnerCarbs,
        protein: template.dinnerProtein,
        fat: template.dinnerFat,
        carbsPercent: Math.round((template.dinnerCarbs / 250) * 100),
        proteinPercent: Math.round((template.dinnerProtein / 60) * 100),
        fatPercent: Math.round((template.dinnerFat / 50) * 100)
      };

      const dinnerItems = createDefaultMealItems('dinner', dayOfWeek);

      meals.push({
        id: `dinner-${kstDateKey}`,
        schoolName: '씨마스고등학교',
        date: lunchKstString,
        dateKey: kstDateKey,
        dayOfWeek,
        mealType: 'dinner',
        title: template.dinnerTitle,
        dishes: template.dinnerDishes,
        totalCalories: template.dinnerKcal,
        nutrition: dinnerNutrition,
        allergens: template.dinnerAllergens,
        heroImage: template.dinnerImg,
        tags: template.dinnerTags,
        items: dinnerItems
      });
    }
  }

  return meals;
};
