'use client';

import { useTranslations } from 'next-intl';
import { useId } from 'react';

import TrashIcon from '@/components/icons/TrashIcon';
import Modal from '@/components/Modal/Modal';
import ModalActions from '@/components/Modal/ModalActions';
import OrderProduct from '@/components/Orders/OrderProduct';
import type { Product } from '@/types/product';

import styles from './DeleteDialog.module.scss';

interface DeleteDialogProps {
  isOpen: boolean;
  question: string;
  products: Product[];
  onCancel: () => void;
  onConfirm: () => void;
}

export default function DeleteDialog({ isOpen, question, products, onCancel, onConfirm }: DeleteDialogProps) {
  const t = useTranslations();
  const titleId = useId();

  return (
    <Modal isOpen={isOpen} labelledBy={titleId} onClose={onCancel}>
      <h2 id={titleId} className={styles['delete-dialog__title']}>
        {question}
      </h2>

      {products.length > 0 && (
        <ul className={styles['delete-dialog__list']}>
          {products.map((product) => (
            <OrderProduct key={product.id} product={product} />
          ))}
        </ul>
      )}

      <ModalActions
        confirmLabel={t('common.delete')}
        confirmIcon={<TrashIcon />}
        tone="danger"
        onCancel={onCancel}
        onConfirm={onConfirm}
      />
    </Modal>
  );
}
