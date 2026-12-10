'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useSyncExternalStore } from 'react';

import ClockIcon from '@/components/icons/ClockIcon';
import { toDateString } from '@/lib/format';

import styles from './Clock.module.scss';

const MINUTE = 60_000;

function subscribe(onTick: () => void) {
  const timer = setInterval(onTick, 1000);

  return () => clearInterval(timer);
}

function getMinute() {
  return Math.floor(Date.now() / MINUTE) * MINUTE;
}

function getServerMinute() {
  return null;
}

export default function Clock() {
  const t = useTranslations();
  const locale = useLocale();
  const minute = useSyncExternalStore(subscribe, getMinute, getServerMinute);

  const formats = {
    day: new Intl.DateTimeFormat(locale, { day: '2-digit' }),
    month: new Intl.DateTimeFormat(locale, { month: 'short' }),
    year: new Intl.DateTimeFormat(locale, { year: 'numeric' }),
    time: new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }),
  };

  const now = minute === null ? null : new Date(minute);
  const time = now ? formats.time.format(now) : '';

  return (
    <div className={styles.clock}>
      <span className={styles.clock__today}>{t('header.today')}</span>
      {now && (
        <>
          <time dateTime={toDateString(now)} className={styles.clock__date}>
            {t('header.date', {
              day: formats.day.format(now),
              month: formats.month.format(now),
              year: formats.year.format(now),
            })}
          </time>
          <time dateTime={time} className={styles.clock__time}>
            <ClockIcon className={styles.clock__icon} />
            {time}
          </time>
        </>
      )}
    </div>
  );
}
