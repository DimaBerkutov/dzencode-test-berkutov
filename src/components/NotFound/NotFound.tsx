import Link from 'next/link';
import { useTranslations } from 'next-intl';

import Logo from '@/components/Logo/Logo';
import { HOME_PAGE } from '@/lib/routes';

import styles from './NotFound.module.scss';

export default function NotFound() {
  const t = useTranslations();

  return (
    <main className={styles['not-found']}>
      <div className={styles['not-found__card']}>
        <Logo href={HOME_PAGE} />
        <p className={styles['not-found__code']}>404</p>
        <h1 className={styles['not-found__title']}>{t('notFound.title')}</h1>
        <p className={styles['not-found__text']}>{t('notFound.text')}</p>
        <Link href={HOME_PAGE} className={styles['not-found__link']}>
          {t('notFound.link')}
        </Link>
      </div>
    </main>
  );
}
