/** 日報の「今日」を決めるタイムゾーン（利用者が日本国内である前提） */
export const APP_TIME_ZONE = "Asia/Tokyo";

/** 指定したタイムゾーンでの日付を YYYY-MM-DD で返す */
export function formatDateInTimeZone(date: Date, timeZone: string): string {
  // sv-SE ロケールは日付を YYYY-MM-DD 形式で出力する
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
