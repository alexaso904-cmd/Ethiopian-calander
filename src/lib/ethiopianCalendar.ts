/**
 * Ethiopian Calendar Utility
 * 
 * The Ethiopian calendar has 13 months:
 * 12 months of 30 days each and a 13th month (Pagume) of 5 or 6 days.
 * The year starts on September 11 (or 12 in leap years).
 */

export const ETHIOPIAN_MONTHS = [
  "Meskerem", "Tikimt", "Hidar", "Tahsas", "Tir", "Yakatit", 
  "Magabit", "Miyazya", "Ginbot", "Sene", "Hamle", "Nehasse", "Pagume"
];

export const ETHIOPIAN_MONTHS_AMHARIC = [
  "መስከረም", "ጥቅምት", "ኅዳር", "ታኅሣሥ", "ጥር", "የካቲት", 
  "መጋቢት", "ሚያዝያ", "ግንቦት", "ሰኔ", "ሐምሌ", "ነሐሴ", "ጳጉሜ"
];

export const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
export const WEEKDAYS_AMHARIC = ["እሁድ", "ሰኞ", "ማክሰኞ", "ረቡዕ", "ሐሙስ", "ዓርብ", "ቅዳሜ"];

export interface EthiopianDate {
  year: number;
  month: number; // 1-13
  day: number;
}

/**
 * Converts a Gregorian date to an Ethiopian date.
 * Based on the algorithm: Ethiopian Date = Gregorian Date - 8 years (approx)
 * More precisely, it uses the JDN (Julian Day Number) for conversion.
 */
export function toEthiopian(date: Date): EthiopianDate {
  const jdn = getJDN(date);
  return jdnToEthiopian(jdn);
}

/**
 * Converts an Ethiopian date back to a Gregorian date.
 */
export function toGregorian(year: number, month: number, day: number): Date {
  const jdn = ethiopianToJDN(year, month, day);
  return jdnToGregorian(jdn);
}

function getJDN(date: Date): number {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  
  const a = Math.floor((14 - month) / 12);
  const y = year + 4800 - a;
  const m = month + 12 * a - 3;
  
  return day + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
}

function jdnToGregorian(jdn: number): Date {
  const f = jdn + 1401 + Math.floor((Math.floor((4 * jdn + 274277) / 146097) * 3) / 4) - 38;
  const e = 4 * f + 3;
  const g = Math.floor((e % 1461) / 4);
  const h = 5 * g + 2;
  const day = Math.floor((h % 153) / 5) + 1;
  const month = ((Math.floor(h / 153) + 2) % 12) + 1;
  const year = Math.floor(e / 1461) - 4716 + Math.floor((14 - month) / 12);
  
  return new Date(year, month - 1, day);
}

function ethiopianToJDN(year: number, month: number, day: number): number {
  const era = 1723856;
  return (era + (year - 1) * 365) + Math.floor(year / 4) + (month - 1) * 30 + day - 1;
}

function jdnToEthiopian(jdn: number): EthiopianDate {
  const era = 1723856;
  const r = (jdn - era) % 1461;
  const n = (r % 365) + 365 * Math.floor(r / 1460);
  
  const year = 4 * Math.floor((jdn - era) / 1461) + Math.floor(r / 365) - Math.floor(r / 1460);
  const month = Math.floor(n / 30) + 1;
  const day = (n % 30) + 1;
  
  return { year: year + 1, month, day };
}

export function getDaysInMonth(year: number, month: number): number {
  if (month < 13) return 30;
  // Pagume is 6 days in a leap year, 5 otherwise
  // Ethiopian leap year is when year % 4 == 3 (Wait, let's verify this)
  // Actually, the year after the leap year is the one where Pagume has 6 days?
  // No, year % 4 == 3 is the leap year in the Ethiopian calendar.
  return (year % 4 === 3) ? 6 : 5;
}

export function getMonthStartDay(year: number, month: number): number {
  const jdn = ethiopianToJDN(year, month, 1);
  // JDN % 7: 0=Mon, 1=Tue, 2=Wed, 3=Thu, 4=Fri, 5=Sat, 6=Sun
  // We want 0=Sun, 1=Mon...
  return (jdn + 1) % 7;
}
