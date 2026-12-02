// Limited-time winter theme: available through 31 January (end of day, local time).
export const WINTER_THEME_KEY = 'animesavi-winter-theme';
export const WINTER_END = { month: 0, day: 31 }; // January 31

export function isWinterThemeAvailable(now: Date = new Date()): boolean {
  const end = new Date(2027, WINTER_END.month, WINTER_END.day, 23, 59, 59, 999);
  return now.getTime() <= end.getTime();
}

export function applyWinterTheme(on: boolean) {
  document.documentElement.classList.toggle('winter-mode', on);
}

export function readWinterTheme(): boolean {
  if (!isWinterThemeAvailable()) return false;
  try { return localStorage.getItem(WINTER_THEME_KEY) === '1'; } catch { return false; }
}

export function saveWinterTheme(on: boolean) {
  try { localStorage.setItem(WINTER_THEME_KEY, on ? '1' : '0'); } catch { /* ignore */ }
  applyWinterTheme(on);
}
