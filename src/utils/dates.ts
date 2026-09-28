import { getMessages } from '@/i18n';

export function startOfDay(date: Date): Date {
  const next = new Date(date);
  next.setHours(0, 0, 0, 0);
  return next;
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isToday(date: Date, now = new Date()): boolean {
  return isSameDay(date, now);
}

export function addDays(date: Date, amount: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + amount);
  return next;
}

export function formatTime(date: Date): string {
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

export function formatMonthYear(date: Date): string {
  const months = getMessages().dates.months;
  const month = months[date.getMonth()] ?? '';
  return `${month} ${date.getFullYear()}`;
}

export function formatDayHeading(date: Date, now = new Date()): string {
  const messages = getMessages();
  const monthsShort = messages.dates.monthsShort;
  const weekdays = messages.dates.weekdays;
  const month = monthsShort[date.getMonth()] ?? '';
  if (isToday(date, now)) {
    return `${messages.dates.today}, ${month} ${date.getDate()}`;
  }
  return `${weekdays[date.getDay()] ?? ''}, ${month} ${date.getDate()}, ${date.getFullYear()}`;
}

export function formatShortDate(date: Date): string {
  const monthsShort = getMessages().dates.monthsShort;
  const month = monthsShort[date.getMonth()] ?? '';
  return `${month} ${date.getDate()}, ${date.getFullYear()}`;
}

export function formatMonthDay(date: Date): string {
  const monthsShort = getMessages().dates.monthsShort;
  const month = monthsShort[date.getMonth()] ?? '';
  return `${month} ${date.getDate()}`;
}

export function formatDuration(seconds: number): string {
  const safe = Math.max(0, Math.round(seconds));
  const minutes = Math.floor(safe / 60);
  const rest = safe % 60;
  return `${minutes}:${rest.toString().padStart(2, '0')}`;
}

export function formatRelativeDay(date: Date, now = new Date()): string {
  const messages = getMessages();
  const startNow = startOfDay(now).getTime();
  const startThen = startOfDay(date).getTime();
  const diffDays = Math.round((startNow - startThen) / 86_400_000);

  if (diffDays === 0) {
    return messages.dates.todayTime.replace('{{time}}', formatTime(date));
  }
  if (diffDays === 1) {
    return messages.dates.yesterday;
  }
  if (diffDays > 1 && diffDays < 30) {
    return messages.dates.daysAgo.replace('{{count}}', String(diffDays));
  }
  return formatShortDate(date);
}

export function formatHistoryStamp(date: Date, now = new Date()): string {
  const messages = getMessages();
  if (isToday(date, now)) {
    return messages.dates.todayDash.replace('{{time}}', formatTime(date));
  }
  if (isSameDay(date, addDays(now, -1))) {
    return messages.dates.yesterdayDash.replace('{{time}}', formatTime(date));
  }
  return `${formatShortDate(date)} — ${formatTime(date)}`;
}

export function getGreeting(now = new Date()): string {
  const messages = getMessages();
  const hour = now.getHours();
  if (hour < 12) {
    return messages.dates.greetingMorning;
  }
  if (hour < 18) {
    return messages.dates.greetingAfternoon;
  }
  return messages.dates.greetingEvening;
}

export function toDateKey(date: Date): string {
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const day = date.getDate().toString().padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

export function parseIso(value: string): Date {
  return new Date(value);
}

export function getMonthGrid(monthDate: Date, weekStartsOn: 0 | 1 = 0): Array<Date | null> {
  const first = new Date(monthDate.getFullYear(), monthDate.getMonth(), 1);
  const lastDay = new Date(monthDate.getFullYear(), monthDate.getMonth() + 1, 0).getDate();
  const leading = weekStartsOn === 1 ? (first.getDay() + 6) % 7 : first.getDay();
  const cells: Array<Date | null> = [];

  for (let i = 0; i < leading; i += 1) {
    cells.push(null);
  }
  for (let day = 1; day <= lastDay; day += 1) {
    cells.push(new Date(monthDate.getFullYear(), monthDate.getMonth(), day));
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
}

export function getWeekdays(weekStartsOn: 0 | 1 = 0): readonly string[] {
  const days = [...getMessages().dates.weekdays];
  if (weekStartsOn === 1) {
    const sunday = days.shift();
    if (sunday) {
      days.push(sunday);
    }
  }
  return days;
}
