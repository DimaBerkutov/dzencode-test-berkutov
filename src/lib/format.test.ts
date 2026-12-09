import { formatAmount, formatLongDate, formatShortDate, toDateString, toDateTimeString } from './format';

describe('format', () => {
  it('formats a short date as day / month', () => {
    expect(formatShortDate('2026-04-06 10:15:00')).toBe('06 / 04');
  });

  it('formats a long date with the month name in the given locale', () => {
    expect(formatLongDate('2026-09-06 10:15:00', 'en')).toBe('06 / Sep / 2026');
    expect(formatLongDate('2026-09-06 10:15:00', 'ru')).toBe('06 / сент. / 2026');
  });

  it('formats amounts with locale separators', () => {
    expect(formatAmount(250000.5, 'en')).toBe('250,000.5');
    expect(formatAmount(250000.5, 'ru')).toMatch(/^250\s000,5$/);
  });

  it('converts a date to date and date-time strings', () => {
    const date = new Date(2026, 3, 6, 9, 5, 7);

    expect(toDateString(date)).toBe('2026-04-06');
    expect(toDateTimeString(date)).toBe('2026-04-06 09:05:07');
  });
});
