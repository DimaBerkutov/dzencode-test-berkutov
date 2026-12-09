import { useSyncExternalStore } from 'react';

import { readStorage, subscribeStorage } from '@/lib/storage';

export function useStorageValue(key: string): string | null {
  return useSyncExternalStore(
    subscribeStorage,
    () => readStorage(key),
    () => null,
  );
}
