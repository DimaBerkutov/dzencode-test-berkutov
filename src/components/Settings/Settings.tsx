import { useLocale, useTranslations } from 'next-intl';

import LanguageSwitch from '@/components/LanguageSwitch/LanguageSwitch';
import LogoutButton from '@/components/LogoutButton/LogoutButton';
import type { User } from '@/types/user';

import styles from './Settings.module.scss';

interface SettingsProps {
  user: User | null;
}

export default function Settings({ user }: SettingsProps) {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <section className={styles.settings}>
      <h1 className={styles.settings__title}>{t('settings.title')}</h1>

      <div className={styles.settings__panels}>
        <section className={styles.settings__panel}>
          <h2 className={styles['settings__panel-title']}>{t('settings.language')}</h2>
          <p className={styles.settings__hint}>{t('settings.languageHint')}</p>
          <LanguageSwitch />
        </section>

        {user && (
          <section className={styles.settings__panel}>
            <h2 className={styles['settings__panel-title']}>{t('settings.account')}</h2>
            <p className={styles.settings__user}>{user.name[locale]}</p>
            <p className={styles.settings__hint}>{user.email}</p>
            <LogoutButton />
          </section>
        )}
      </div>
    </section>
  );
}
