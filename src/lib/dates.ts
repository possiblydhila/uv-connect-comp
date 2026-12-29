/**
 * Mock content is written relative to "now" so the prototype never shows stale dates.
 * Call these at render time, not at module load: the dev server outlives the day it started on.
 */

const en = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString("en-GB", o);

/** The date `n` days from today (negative for the past), at local midnight. */
export function daysFromNow(n: number): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + n);
  return d;
}

/** Next occurrence of a weekday (0 = Sun … 6 = Sat), counting today if it matches. */
export function nextWeekday(weekday: number, from = daysFromNow(0)): Date {
  const d = new Date(from);
  d.setDate(d.getDate() + ((weekday - d.getDay() + 7) % 7));
  return d;
}

/** The most recent weekday strictly before today (e.g. the last working day). */
export function previousWorkday(): Date {
  const d = daysFromNow(-1);
  while (d.getDay() === 0 || d.getDay() === 6) d.setDate(d.getDate() - 1);
  return d;
}

export const monthUpper = (d: Date) => en(d, { month: "short" }).toUpperCase();
export const dayNum = (d: Date) => en(d, { day: "numeric" });
/** "30 Dec" */
export const dayMonth = (d: Date) => en(d, { day: "numeric", month: "short" });
/** "Wed 30 Dec" */
export const weekdayDayMonth = (d: Date) => `${en(d, { weekday: "short" })} ${dayMonth(d)}`;
/** "30 Wed 08:30", the clock widget's stamp format. */
export function clockStamp(d: Date, hours: number, minutes: number) {
  const hh = String(hours).padStart(2, "0");
  const mm = String(minutes).padStart(2, "0");
  return `${d.getDate()} ${en(d, { weekday: "short" })} ${hh}:${mm}`;
}
