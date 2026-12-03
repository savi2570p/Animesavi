import { afterEach, describe, expect, it, vi } from 'vitest';
import { selectSeasonalLogo } from './seasonalLogo';
import originalLogo from '@/assets/animesavi-original-logo.jpeg.asset.json';
import winterLogo from '@/assets/animesavi-winter-logo.jpeg.asset.json';
import { readWinterTheme, saveWinterTheme, WINTER_THEME_KEY } from './winterTheme';

afterEach(() => {
  localStorage.removeItem(WINTER_THEME_KEY);
  document.documentElement.classList.remove('winter-mode');
  vi.useRealTimers();
});

describe('personal seasonal logos', () => {
  it('selects the supplied icy logo when Winter Mode is on', () => {
    expect(selectSeasonalLogo(true)).toBe(winterLogo.url);
  });
  it('selects the supplied neon-green logo when Winter Mode is off', () => {
    expect(selectSeasonalLogo(false)).toBe(originalLogo.url);
  });
  it('retains Winter Mode when a new page reads the saved preference', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-03T06:05:00Z'));
    saveWinterTheme(true);
    expect(selectSeasonalLogo(readWinterTheme())).toBe(winterLogo.url);
    saveWinterTheme(false);
    expect(selectSeasonalLogo(readWinterTheme())).toBe(originalLogo.url);
  });
});