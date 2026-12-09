import { useLocale, useTranslations } from 'next-intl';

import ArrowRightIcon from '@/components/icons/ArrowRightIcon';
import ListIcon from '@/components/icons/ListIcon';
import TrashIcon from '@/components/icons/TrashIcon';
import Prices from '@/components/Prices/Prices';
import { classNames } from '@/lib/classNames';
import { formatLongDate, formatShortDate } from '@/lib/format';
import { sumPrices } from '@/lib/price';
import type { OrderWithProducts } from '@/types/order';

import styles from './OrderCard.module.scss';

interface OrderCardProps {
  order: OrderWithProducts;
  isCompact: boolean;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: () => void;
}

export default function OrderCard({ order, isCompact, isSelected, onSelect, onDelete }: OrderCardProps) {
  const t = useTranslations();
  const locale = useLocale();
  const productsCount = order.products.length;

  return (
    <li className={classNames(styles['order-card'], isSelected && styles['order-card--selected'])}>
      <button type="button" className={styles['order-card__open']} aria-expanded={isSelected} onClick={onSelect}>
        {!isCompact && <span className={styles['order-card__title']}>{order.title[locale]}</span>}

        <span className={styles['order-card__icon']}>
          <ListIcon />
        </span>
        <span className={styles['order-card__count']}>
          {productsCount}
          <span className={styles['order-card__count-label']}>{t('common.products', { count: productsCount })}</span>
        </span>

        <time dateTime={order.date} className={styles['order-card__date']}>
          <span className={styles['order-card__date-short']}>{formatShortDate(order.date)}</span>
          {formatLongDate(order.date, locale)}
        </time>

        {!isCompact && <Prices prices={sumPrices(order.products)} className={styles['order-card__totals']} />}

        {isSelected && (
          <span className={styles['order-card__arrow']}>
            <ArrowRightIcon />
          </span>
        )}
      </button>

      {!isCompact && (
        <button
          type="button"
          className={styles['order-card__delete']}
          aria-label={t('orders.delete')}
          onClick={onDelete}
        >
          <TrashIcon />
        </button>
      )}
    </li>
  );
}
