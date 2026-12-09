import type { ReactNode } from 'react';

import Header from '@/components/Header/Header';
import Sidebar from '@/components/Sidebar/Sidebar';

import styles from './layout.module.scss';

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.layout}>
      <div className={styles.layout__header}>
        <Header />
      </div>
      <div className={styles.layout__sidebar}>
        <Sidebar />
      </div>
      <main className={styles.layout__content}>{children}</main>
    </div>
  );
}
