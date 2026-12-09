'use client';

import { useEffect, useState, type ReactNode } from 'react';

import styles from './template.module.scss';

let isInitialLoad = true;

export default function Template({ children }: { children: ReactNode }) {
  const [isAnimated] = useState(() => !isInitialLoad);

  useEffect(() => {
    isInitialLoad = false;
  }, []);

  return <div className={isAnimated ? styles.transition : undefined}>{children}</div>;
}
