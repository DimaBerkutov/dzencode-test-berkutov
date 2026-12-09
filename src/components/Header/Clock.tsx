'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useMemo, useState } from 'react';

import ClockIcon from '@/components/icons/ClockIcon';
import { toDateString } from '@/lib/format';

import styles from './Clock.module.scss';

export default function Clock() {
  const t = useTranslations();
  const locale = useLocale();
  const [now, setNow] = useState(() => new Date());

  const formats = useMemo(
    () => ({
      day: new Intl.DateTimeFormat(locale, { day: '2-digit' }),
      month: new Intl.DateTimeFormat(locale, { month: 'short' }),
      year: new Intl.DateTimeFormat(locale, { year: 'numeric' }),
      time: new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }),
    }),
    [locale],
  );

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);

    return () => clearInterval(timer);
  }, []);

  const time = formats.time.format(now);
  const date = t('header.date', {
    day: formats.day.format(now),
    month: formats.month.format(now),
    year: formats.year.format(now),
  });

  return (
    <div className={styles.clock}>
      <span className={styles.clock__today}>{t('header.today')}</span>
      <time dateTime={toDateString(now)} className={styles.clock__date} suppressHydrationWarning>
        {date}
      </time>
      <time dateTime={time} className={styles.clock__time} suppressHydrationWarning>
        <ClockIcon className={styles.clock__icon} />
        {time}
      </time>
    </div>
  );
}
