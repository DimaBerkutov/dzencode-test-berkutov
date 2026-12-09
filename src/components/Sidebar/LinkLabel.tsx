'use client';

import { useLinkStatus } from 'next/link';
import type { ReactNode } from 'react';

import { classNames } from '@/lib/classNames';

import styles from './Sidebar.module.scss';

export default function LinkLabel({ children }: { children: ReactNode }) {
  const { pending } = useLinkStatus();

  return (
    <span className={classNames(styles['sidebar__link-label'], pending && styles['sidebar__link-label--pending'])}>
      {children}
    </span>
  );
}
