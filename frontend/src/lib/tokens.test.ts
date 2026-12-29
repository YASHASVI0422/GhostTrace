import { describe, expect, it } from 'vitest';
import { COLORS, CORE_SWATCHES } from './tokens';

describe('GHOSTTRACE design tokens', () => {
  it('defines the required core palette hex values', () => {
    expect(COLORS.bgPrimary).toBe('#090D14');
    expect(COLORS.bgSecondary).toBe('#101722');
    expect(COLORS.surface).toBe('#141E2B');
    expect(COLORS.accentPrimary).toBe('#55D6E8');
    expect(COLORS.accentSecondary).toBe('#477BFF');
    expect(COLORS.textPrimary).toBe('#F2F5FA');
    expect(COLORS.textSecondary).toBe('#98A6B8');
    expect(COLORS.borderSubtle).toBe('#253244');
  });

  it('exposes unique CSS token names across all core swatches', () => {
    const tokenNames = CORE_SWATCHES.map((swatch) => swatch.token);
    expect(new Set(tokenNames).size).toBe(CORE_SWATCHES.length);
  });
});
