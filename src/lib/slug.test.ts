import { createSlug } from './slug';

describe('createSlug', () => {
  it('turns text into a lowercase slug', () => {
    expect(createSlug('Logistics department')).toBe('logistics-department');
  });

  it('replaces any group of other characters with one dash', () => {
    expect(createSlug('15.6 inch')).toBe('15-6-inch');
    expect(createSlug('IRBY 27" IPS')).toBe('irby-27-ips');
  });

  it('removes dashes at the start and at the end', () => {
    expect(createSlug('"Monitor"')).toBe('monitor');
  });
});
