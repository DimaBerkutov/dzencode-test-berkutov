import { useDeferredValue } from 'react';

import { useAppSelector } from '@/store/hooks';

export function useSearchText(): string {
  const searchText = useAppSelector((state) => state.search.text);

  return useDeferredValue(searchText);
}
