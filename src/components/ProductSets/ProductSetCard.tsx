import Link from 'next/link';
import { useTranslations } from 'next-intl';

import ListIcon from '@/components/icons/ListIcon';
import Prices from '@/components/Prices/Prices';
import StatusDot from '@/components/StatusDot/StatusDot';
import type { ProductSet, ProductSetKey } from '@/lib/groupProducts';
import { sumPrices } from '@/lib/price';
import { PRODUCT_STATUSES } from '@/types/product';

import styles from './ProductSetCard.module.scss';

interface ProductSetCardProps {
  productSet: ProductSet;
  setKey: ProductSetKey;
}

export default function ProductSetCard({ productSet, setKey }: ProductSetCardProps) {
  const t = useTranslations();
  const productsCount = productSet.products.length;
  const href = `/products?${new URLSearchParams({ [setKey]: productSet.key })}`;

  return (
    <li className={styles['product-set']}>
      <Link href={href} className={styles['product-set__name']}>
        {productSet.name}
      </Link>

      <span className={styles['product-set__icon']} aria-hidden="true">
        <ListIcon />
      </span>
      <p className={styles['product-set__count']}>
        {productsCount}
        <span className={styles['product-set__label']}>{t('common.products', { count: productsCount })}</span>
      </p>

      <ul className={styles['product-set__statuses']}>
        {PRODUCT_STATUSES.map((status) => (
          <li key={status} className={styles['product-set__status']}>
            <StatusDot status={status} />
            {t('common.statusCount', {
              count: productSet.products.filter((product) => product.status === status).length,
              status: t(`common.status.${status}`),
            })}
          </li>
        ))}
      </ul>

      <Prices prices={sumPrices(productSet.products)} className={styles['product-set__totals']} />
    </li>
  );
}
