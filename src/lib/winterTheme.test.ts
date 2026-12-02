import { describe, it, expect } from 'vitest';
import { isWinterThemeAvailable } from './winterTheme';
describe('winter theme availability', () => {
  it('is available on 31 January', () => expect(isWinterThemeAvailable(new Date(2027, 0, 31, 22))).toBe(true));
  it('is hidden from 1 February', () => expect(isWinterThemeAvailable(new Date(2027, 1, 1, 0, 1))).toBe(false));
});
