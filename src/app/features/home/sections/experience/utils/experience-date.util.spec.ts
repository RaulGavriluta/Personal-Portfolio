import { describe, expect, it } from 'vitest';

import { formatExperienceDate, formatExperiencePeriod } from './experience-date.util';

describe('Experience date utilities', () => {
  it('should format a date', () => {
    expect(formatExperienceDate('2026-07')).toBe('Jul 2026');
  });

  it('should format a period within the same year', () => {
    expect(formatExperiencePeriod('2026-07', '2026-08')).toBe('Jul — Aug 2026');
  });

  it('should format a period across different years', () => {
    expect(formatExperiencePeriod('2025-11', '2026-02')).toBe('Nov 2025 — Feb 2026');
  });

  it('should format a single date', () => {
    expect(formatExperiencePeriod('2025-11')).toBe('Nov 2025');
  });

  it('should avoid duplicating identical dates', () => {
    expect(formatExperiencePeriod('2026-07', '2026-07')).toBe('Jul 2026');
  });
});
