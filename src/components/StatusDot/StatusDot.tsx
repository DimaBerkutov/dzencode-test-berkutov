import { classNames } from '@/lib/classNames';
import type { ProductStatus } from '@/types/product';

import styles from './StatusDot.module.scss';

interface StatusDotProps {
  status: ProductStatus;
}

export default function StatusDot({ status }: StatusDotProps) {
  return <span className={classNames(styles['status-dot'], styles[`status-dot--${status}`])} aria-hidden="true" />;
}
