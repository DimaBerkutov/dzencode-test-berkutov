'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react';

import styles from './Modal.module.scss';

interface ModalProps {
  isOpen: boolean;
  labelledBy: string;
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({ isOpen, labelledBy, onClose, children }: ModalProps) {
  const t = useTranslations();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isBackdropPressedRef = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  function handlePointerDown(event: PointerEvent<HTMLDialogElement>) {
    isBackdropPressedRef.current = event.target === event.currentTarget;
  }

  function handlePointerUp(event: PointerEvent<HTMLDialogElement>) {
    if (isBackdropPressedRef.current && event.target === event.currentTarget) onClose();
    isBackdropPressedRef.current = false;
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.modal}
      aria-labelledby={labelledBy}
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      <div className={styles.modal__body}>{children}</div>
      <button type="button" className={styles.modal__close} aria-label={t('common.close')} onClick={onClose} />
    </dialog>
  );
}
