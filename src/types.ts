export interface MealNutrition {
  carbs: number;      // 탄수화물 (g)
  protein: number;    // 단백질 (g)
  fat: number;        // 지방 (g)
  carbsPercent: number;
  proteinPercent: number;
  fatPercent: number;
}

export interface MealItem {
  id: string;
  name: string;
  category: 'rice' | 'soup' | 'side' | 'dessert';
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface MealData {
  id: string;
  schoolName: string;      // 씨마스고등학교
  date: string;            // "5월 15일 금요일"
  dateKey: string;         // YYYYMMDD
  dayOfWeek: string;       // "월", "화" 등
  mealType: 'lunch' | 'dinner';
  title: string;           // 대표 메뉴 명
  dishes: string[];        // 메뉴 정보 (예: ["현미밥", "돈까스(1.2)"])
  totalCalories: number;   // 총 칼로리
  nutrition: MealNutrition;
  allergens: string[];     // 알레르기 목록
  heroImage?: string;      // 히어로 이미지 URL
  tags?: string[];         // #바삭한 #치즈폭발 등
  items?: MealItem[];      // 영양소 계산을 위한 개별 요리 항목들
}
