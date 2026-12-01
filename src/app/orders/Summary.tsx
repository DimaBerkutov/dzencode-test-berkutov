'use client';

import messages from '@/messages/en.json';
import { useGetOrdersQuery, useGetProductsQuery } from '@/store/api';
import { useHydrateApi } from '@/store/useHydrateApi';
import type { OrderWithProducts } from '@/types/order';
import type { Product } from '@/types/product';

import styles from './Summary.module.scss';

interface SummaryProps {
  orders: OrderWithProducts[];
  products: Product[];
}

export default function Summary({ orders, products }: SummaryProps) {
  useHydrateApi([
    { endpointName: 'getOrders', arg: undefined, value: orders },
    { endpointName: 'getProducts', arg: undefined, value: products },
  ]);

  const ordersCount = useGetOrdersQuery().data?.length ?? 0;
  const productsCount = useGetProductsQuery().data?.length ?? 0;

  return (
    <dl className={styles.summary}>
      <div>
        <dt className={styles.summary__label}>{messages.summary.orders}</dt>
        <dd className={styles.summary__value}>{ordersCount}</dd>
      </div>
      <div>
        <dt className={styles.summary__label}>{messages.summary.products}</dt>
        <dd className={styles.summary__value}>{productsCount}</dd>
      </div>
    </dl>
  );
}
