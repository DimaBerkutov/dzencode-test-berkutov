import { matchesSearch } from './search';

describe('matchesSearch', () => {
  it('finds text ignoring case and spaces around the query', () => {
    expect(matchesSearch('Apple iPhone 15', '  iphone ')).toBe(true);
  });

  it('matches everything for an empty query', () => {
    expect(matchesSearch('Apple iPhone 15', '')).toBe(true);
  });

  it('does not match other text', () => {
    expect(matchesSearch('Apple iPhone 15', 'samsung')).toBe(false);
  });
});
