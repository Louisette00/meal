/**
 * KST (Asia/Seoul) Date Utilities
 */

/**
 * Returns today's date in KST (Timezone Asia/Seoul), normalized to 00:00:00.000
 */
export function getTodayKST(): Date {
  const now = new Date();
  // Get system's UTC milliseconds and add 9 hours for KST
  const utcMillis = now.getTime() + (now.getTimezoneOffset() * 60000);
  const kst = new Date(utcMillis + (3600000 * 9));
  // Normalize time to midnight to make calculations and comparison consistent
  kst.setHours(0, 0, 0, 0);
  return kst;
}

/**
 * Formats a Date object to "M월 D일 요요일" (e.g. "5월 15일 금요일")
 */
export function formatKoreanDate(date: Date): string {
  const month = date.getMonth() + 1;
  const dayNameList = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];
  const dayName = dayNameList[date.getDay()];
  return `${month}월 ${date.getDate()}일 ${dayName}`;
}

/**
 * Formats a Date object to "YYYYMMDD" format (e.g. "20260515")
 */
export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}${month}${day}`;
}

/**
 * Returns an array of five Date objects representing Monday to Friday
 * of the week containing the specified date.
 */
export function getWeekDates(date: Date): Date[] {
  const current = new Date(date);
  const day = current.getDay(); // 0 is Sunday, 1 is Monday, ...
  
  // Calculate difference to Monday
  // If it's Sunday (0), Monday is 6 days ago.
  // If it's Saturday (6), Monday is 5 days ago.
  // Otherwise, Monday is (1 - day) days from today.
  const diffToMonday = day === 0 ? -6 : 1 - day;
  
  const monday = new Date(current);
  monday.setDate(current.getDate() + diffToMonday);
  monday.setHours(0, 0, 0, 0);
  
  const weeklyDates: Date[] = [];
  for (let i = 0; i < 5; i++) {
    const nextDate = new Date(monday);
    nextDate.setDate(monday.getDate() + i);
    weeklyDates.push(nextDate);
  }
  return weeklyDates;
}

/**
 * Calculates which week of the month the date corresponds to (e.g. "5월 3주차")
 */
export function getWeekOfMonth(date: Date): string {
  const year = date.getFullYear();
  const month = date.getMonth();
  const currentDate = date.getDate();
  
  // 1st day of the month
  const firstDay = new Date(year, month, 1);
  const firstDayOfWeek = firstDay.getDay(); // 0 is Sunday, ...
  
  // Korean standard week calculation: Usually, the 1st week of the month is the week containing 1st of the month.
  // A simple, very robust calendar week calculation:
  // Math.ceil((currentDate + firstDayOfWeek) / 7)
  // For standard KST logic, if firstDayOfWeek is Sunday(0), we treat Sunday as index 7 or adjust.
  // If we set Sunday as the 7th day, the offset is:
  const dayOffset = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;
  const weekNumber = Math.ceil((currentDate + dayOffset) / 7);
  
  return `${month + 1}월 ${weekNumber}주차`;
}

/**
 * Returns the default selected date based on today's KST date.
 * If today is a weekday, returns today.
 * If today is Saturday or Sunday, returns the next Monday (or Friday if preferred, here next Monday is logical for upcoming meals).
 */
export function getDefaultSelectedDate(today: Date): Date {
  const day = today.getDay();
  if (day === 6) { // Saturday
    const nextMonday = new Date(today);
    nextMonday.setDate(today.getDate() + 2);
    return nextMonday;
  } else if (day === 0) { // Sunday
    const nextMonday = new Date(today);
    nextMonday.setDate(today.getDate() + 1);
    return nextMonday;
  }
  return today;
}

/**
 * Helper to get Korean abbreviated day of week ("월", "화", etc.)
 */
export function getKoreanDayOfWeek(date: Date): string {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  return days[date.getDay()];
}
