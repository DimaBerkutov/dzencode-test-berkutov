import Link from 'next/link';
import { useTranslations } from 'next-intl';

import LogoIcon from '@/components/icons/LogoIcon';
import { classNames } from '@/lib/classNames';

import styles from './Logo.module.scss';

interface LogoProps {
  href?: string;
  isAdaptive?: boolean;
}

export default function Logo({ href, isAdaptive }: LogoProps) {
  const t = useTranslations();
  const className = classNames(styles.logo, isAdaptive && styles['logo--adaptive']);
  const content = (
    <>
      <LogoIcon />
      <span className={styles.logo__title}>{t('common.logo')}</span>
    </>
  );

  return href ? (
    <Link href={href} className={className}>
      {content}
    </Link>
  ) : (
    <span className={className}>{content}</span>
  );
}
