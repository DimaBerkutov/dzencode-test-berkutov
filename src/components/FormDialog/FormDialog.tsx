'use client';

import { useId, type FormEvent, type ReactNode } from 'react';

import Modal from '@/components/Modal/Modal';
import ModalActions from '@/components/Modal/ModalActions';

import styles from './FormDialog.module.scss';

interface FormDialogProps {
  isOpen: boolean;
  title: string;
  submitLabel: string;
  error?: string;
  isSubmitting: boolean;
  onCancel: () => void;
  onSubmit: () => void;
  children: ReactNode;
}

export default function FormDialog({
  isOpen,
  title,
  submitLabel,
  error,
  isSubmitting,
  onCancel,
  onSubmit,
  children,
}: FormDialogProps) {
  const titleId = useId();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit();
  }

  return (
    <Modal isOpen={isOpen} labelledBy={titleId} onClose={onCancel}>
      <form noValidate onSubmit={handleSubmit}>
        <h2 id={titleId} className={styles['form-dialog__title']}>
          {title}
        </h2>

        <div className={styles['form-dialog__fields']}>{children}</div>

        {error && (
          <p role="alert" className={styles['form-dialog__error']}>
            {error}
          </p>
        )}

        <ModalActions confirmLabel={submitLabel} tone="accent" isDisabled={isSubmitting} onCancel={onCancel} />
      </form>
    </Modal>
  );
}
