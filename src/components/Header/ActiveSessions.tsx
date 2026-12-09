'use client';

import { useTranslations } from 'next-intl';

import { useActiveSessions } from '@/hooks/useActiveSessions';

import styles from './ActiveSessions.module.scss';

export default function ActiveSessions() {
  const t = useTranslations();
  const count = useActiveSessions();

  if (count === null) return null;

  return (
    <p className={styles['active-sessions']} aria-live="polite">
      {t('header.activeSessions', { count })}
    </p>
  );
}
