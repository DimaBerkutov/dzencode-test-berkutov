import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';

import TrashIcon from '@/components/icons/TrashIcon';
import Prices from '@/components/Prices/Prices';
import StatusDot from '@/components/StatusDot/StatusDot';
import StatusLabel from '@/components/StatusLabel/StatusLabel';
import { classNames } from '@/lib/classNames';
import { formatLongDate, formatShortDate } from '@/lib/format';
import type { Product } from '@/types/product';

import styles from './ProductRow.module.scss';

interface ProductRowProps {
  product: Product;
  orderTitle?: string;
  isFirst: boolean;
  onDelete: () => void;
}

function LinkText({ value, className }: { value?: string | null; className?: string }) {
  const t = useTranslations();

  return (
    <span className={classNames(styles['product-row__link'], !value && styles['product-row__link--empty'], className)}>
      {value || t('common.none')}
    </span>
  );
}

export default function ProductRow({ product, orderTitle, isFirst, onDelete }: ProductRowProps) {
  const t = useTranslations();
  const locale = useLocale();

  return (
    <li className={styles['product-row']}>
      <StatusDot status={product.status} />
      <Image
        src={product.photo}
        alt=""
        width={60}
        height={40}
        preload={isFirst}
        className={styles['product-row__photo']}
      />

      <div className={styles['product-row__info']}>
        <p className={styles['product-row__title']} title={product.title}>
          {product.title}
        </p>
        <p className={styles['product-row__type']}>{t(`productTypes.${product.type}`)}</p>
        <p className={styles['product-row__serial']}>{t('common.serialNumber', { value: product.serialNumber })}</p>
      </div>

      <StatusLabel status={product.status} className={styles['product-row__status']} />

      <div className={styles['product-row__guarantee']}>
        <p className={styles['product-row__guarantee-date']}>
          <span className={styles['product-row__label']}>{t('products.guaranteeFrom')}</span>
          <time dateTime={product.guarantee.start} className={styles['product-row__guarantee-time']}>
            <span className={styles['product-row__date-short']}>{formatShortDate(product.guarantee.start)}</span>
            {formatLongDate(product.guarantee.start, locale)}
          </time>
        </p>
        <p className={styles['product-row__guarantee-date']}>
          <span className={styles['product-row__label']}>{t('products.guaranteeTo')}</span>
          <time dateTime={product.guarantee.end} className={styles['product-row__guarantee-time']}>
            <span className={styles['product-row__date-short']}>{formatShortDate(product.guarantee.end)}</span>
            {formatLongDate(product.guarantee.end, locale)}
          </time>
        </p>
      </div>

      <p className={styles['product-row__condition']}>
        {product.isNew ? t('products.condition.new') : t('products.condition.used')}
      </p>

      <Prices prices={product.price} className={styles['product-row__price']} />

      <LinkText value={product.group?.[locale]} className={styles['product-row__group']} />
      <LinkText value={product.user} />
      <LinkText value={orderTitle} />

      <time dateTime={product.date} className={styles['product-row__date']}>
        <span className={styles['product-row__date-short']}>{formatShortDate(product.date)}</span>
        {formatLongDate(product.date, locale)}
      </time>

      <button
        type="button"
        className={styles['product-row__delete']}
        aria-label={t('products.delete')}
        onClick={onDelete}
      >
        <TrashIcon />
      </button>
    </li>
  );
}
