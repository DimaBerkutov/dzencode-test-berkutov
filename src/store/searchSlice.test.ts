import { searchSlice, setSearchText } from './searchSlice';

describe('searchSlice', () => {
  it('starts with an empty search text', () => {
    expect(searchSlice.reducer(undefined, { type: 'unknown' })).toEqual({ text: '' });
  });

  it('stores the search text', () => {
    expect(searchSlice.reducer({ text: '' }, setSearchText('iphone'))).toEqual({ text: 'iphone' });
  });
});
