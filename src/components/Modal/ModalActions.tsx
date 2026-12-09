import { useTranslations } from 'next-intl';
import type { ReactNode } from 'react';

import { classNames } from '@/lib/classNames';

import styles from './ModalActions.module.scss';

interface ModalActionsProps {
  confirmLabel: string;
  confirmIcon?: ReactNode;
  tone: 'accent' | 'danger';
  isDisabled?: boolean;
  onCancel: () => void;
  onConfirm?: () => void;
}

export default function ModalActions({
  confirmLabel,
  confirmIcon,
  tone,
  isDisabled,
  onCancel,
  onConfirm,
}: ModalActionsProps) {
  const t = useTranslations();

  return (
    <div className={styles['modal-actions']}>
      <button type="button" className={styles['modal-actions__cancel']} onClick={onCancel}>
        {t('common.cancel')}
      </button>
      <button
        type={onConfirm ? 'button' : 'submit'}
        className={classNames(styles['modal-actions__confirm'], styles[`modal-actions__confirm--${tone}`])}
        disabled={isDisabled}
        onClick={onConfirm}
      >
        {confirmIcon}
        {confirmLabel}
      </button>
    </div>
  );
}
