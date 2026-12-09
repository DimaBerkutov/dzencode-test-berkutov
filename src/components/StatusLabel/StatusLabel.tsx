import { useTranslations } from 'next-intl';

import { classNames } from '@/lib/classNames';
import type { ProductStatus } from '@/types/product';

import styles from './StatusLabel.module.scss';

interface StatusLabelProps {
  status: ProductStatus;
  className?: string;
}

export default function StatusLabel({ status, className }: StatusLabelProps) {
  const t = useTranslations();

  return (
    <p className={classNames(styles['status-label'], styles[`status-label--${status}`], className)}>
      {t(`common.status.${status}`)}
    </p>
  );
}
