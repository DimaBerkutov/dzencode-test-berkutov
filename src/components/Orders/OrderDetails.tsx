import { useLocale, useTranslations } from 'next-intl';

import type { OrderWithProducts } from '@/types/order';
import type { Product } from '@/types/product';

import OrderProduct from './OrderProduct';
import styles from './OrderDetails.module.scss';

interface OrderDetailsProps {
  order: OrderWithProducts;
  onClose: () => void;
  onAddProduct: () => void;
  onDeleteProduct: (product: Product) => void;
}

export default function OrderDetails({ order, onClose, onAddProduct, onDeleteProduct }: OrderDetailsProps) {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <div className={styles['order-details']}>
      <aside className={styles['order-details__panel']}>
        <div className={styles['order-details__content']}>
          <h2 className={styles['order-details__title']}>{order.title[locale]}</h2>

          <button type="button" className={styles['order-details__add']} onClick={onAddProduct}>
            <span className={styles['order-details__add-icon']} aria-hidden="true" />
            {t('orders.addProduct')}
          </button>

          {order.products.length === 0 ? (
            <p className={styles['order-details__empty']}>{t('orders.noProducts')}</p>
          ) : (
            <ul className={styles['order-details__list']}>
              {order.products.map((product) => (
                <OrderProduct key={product.id} product={product} onDelete={() => onDeleteProduct(product)} />
              ))}
            </ul>
          )}
        </div>
      </aside>

      <button
        type="button"
        className={styles['order-details__close']}
        aria-label={t('common.close')}
        onClick={onClose}
      />
    </div>
  );
}
