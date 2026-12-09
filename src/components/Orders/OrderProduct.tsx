import Image from 'next/image';
import { useTranslations } from 'next-intl';

import TrashIcon from '@/components/icons/TrashIcon';
import StatusDot from '@/components/StatusDot/StatusDot';
import StatusLabel from '@/components/StatusLabel/StatusLabel';
import type { Product } from '@/types/product';

import styles from './OrderProduct.module.scss';

interface OrderProductProps {
  product: Product;
  onDelete?: () => void;
}

export default function OrderProduct({ product, onDelete }: OrderProductProps) {
  const t = useTranslations();

  return (
    <li className={styles['order-product']}>
      <StatusDot status={product.status} />
      <Image src={product.photo} alt="" width={60} height={40} className={styles['order-product__photo']} />
      <div className={styles['order-product__info']}>
        <p className={styles['order-product__title']} title={product.title}>
          {product.title}
        </p>
        <p className={styles['order-product__serial']}>{t('common.serialNumber', { value: product.serialNumber })}</p>
      </div>
      <StatusLabel status={product.status} className={styles['order-product__status']} />
      {onDelete && (
        <button
          type="button"
          className={styles['order-product__delete']}
          aria-label={t('products.delete')}
          onClick={onDelete}
        >
          <TrashIcon />
        </button>
      )}
    </li>
  );
}
