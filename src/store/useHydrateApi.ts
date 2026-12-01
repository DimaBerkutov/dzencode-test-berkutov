'use client';

import { useRef } from 'react';

import { api } from './api';
import { useAppStore } from './hooks';

type ApiEntries = Parameters<typeof api.util.upsertQueryEntries>[0];

export function useHydrateApi(entries: ApiEntries) {
  const store = useAppStore();
  const hydrated = useRef<true | null>(null);

  if (hydrated.current == null) {
    store.dispatch(api.util.upsertQueryEntries(entries));
    hydrated.current = true;
  }
}
