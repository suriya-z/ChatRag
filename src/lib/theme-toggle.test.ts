import { describe, it, expect } from 'vitest';
import { nextTheme } from './theme-toggle';

describe('theme toggle', () => {
  it('switches a dark screen to light', () => {
    expect(nextTheme('dark')).toBe('light');
  });

  it('switches a light screen to dark', () => {
    expect(nextTheme('light')).toBe('dark');
  });
});
