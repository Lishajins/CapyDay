/**
 * Local calendar date helpers (strictly avoids UTC conversions to prevent date shifts).
 */

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/**
 * Formats a Date instance into local YYYY-MM-DD.
 */
export function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Validates that a string is a real YYYY-MM-DD local calendar date.
 */
export function isValidDateString(value) {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) {
    return false;
  }
  const [year, month, day] = value.split('-').map(Number);
  const parsed = new Date(year, month - 1, day);
  return (
    parsed.getFullYear() === year &&
    parsed.getMonth() === month - 1 &&
    parsed.getDate() === day
  );
}

/**
 * Parses a YYYY-MM-DD string into a local Date at midnight.
 */
export function parseLocalDate(dateStr) {
  const [year, month, day] = dateStr.split('-').map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Shifts a YYYY-MM-DD string by a number of local calendar days.
 */
export function shiftDateString(dateStr, deltaDays) {
  const date = parseLocalDate(dateStr);
  date.setDate(date.getDate() + deltaDays);
  return getLocalDateString(date);
}

/**
 * Formats a YYYY-MM-DD date for the Today view header.
 */
export function formatDisplayDate(dateStr, todayStr) {
  if (!isValidDateString(dateStr)) return dateStr;
  const date = parseLocalDate(dateStr);
  const currentYear = parseLocalDate(todayStr).getFullYear();
  const includeYear = date.getFullYear() !== currentYear;

  return date.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    ...(includeYear ? { year: 'numeric' } : {}),
  });
}

/**
 * Formats a YYYY-MM-DD date compactly for the Missed list.
 */
export function formatShortDate(dateStr, todayStr) {
  if (!isValidDateString(dateStr)) return dateStr;
  const date = parseLocalDate(dateStr);
  const currentYear = parseLocalDate(todayStr).getFullYear();
  const includeYear = date.getFullYear() !== currentYear;

  return date.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    ...(includeYear ? { year: 'numeric' } : {}),
  });
}

/**
 * Returns a warm time-of-day greeting.
 */
export function getGreeting(now = new Date()) {
  const hour = now.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}
