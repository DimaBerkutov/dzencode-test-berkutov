'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useTransition } from 'react';

import { setLocale } from '@/i18n/actions';
import { LOCALES } from '@/i18n/config';
import { classNames } from '@/lib/classNames';

import styles from './LanguageSwitch.module.scss';

interface LanguageSwitchProps {
  isCompact?: boolean;
}

export default function LanguageSwitch({ isCompact }: LanguageSwitchProps) {
  const t = useTranslations();
  const currentLocale = useLocale();
  const [isPending, startTransition] = useTransition();

  function changeLocale(locale: string) {
    startTransition(() => setLocale(locale));
  }

  return (
    <div
      role="group"
      aria-label={t('language.label')}
      className={classNames(styles['language-switch'], isCompact && styles['language-switch--compact'])}
    >
      {LOCALES.map((locale) => (
        <button
          key={locale}
          type="button"
          lang={locale}
          className={styles['language-switch__option']}
          aria-label={isCompact ? t(`language.${locale}`) : undefined}
          aria-pressed={locale === currentLocale}
          disabled={isPending}
          onClick={() => changeLocale(locale)}
        >
          {isCompact ? locale : t(`language.${locale}`)}
        </button>
      ))}
    </div>
  );
}
