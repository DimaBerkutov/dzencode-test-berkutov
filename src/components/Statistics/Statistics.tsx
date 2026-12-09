'use client';

import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';

import Prices from '@/components/Prices/Prices';
import { sumPrices } from '@/lib/price';
import { collectWarehouseStatistics, countProductsByType } from '@/lib/statistics';
import { useGetOrdersQuery, useGetWarehousesQuery } from '@/store/api';
import { useHydrateApi } from '@/store/useHydrateApi';
import type { OrderWithProducts } from '@/types/order';
import type { Warehouse } from '@/types/warehouse';

import styles from './Statistics.module.scss';

function ChartPlaceholder() {
  const t = useTranslations();

  return <p className={styles.statistics__loading}>{t('statistics.loading')}</p>;
}

const ProductsChart = dynamic(() => import('./ProductsChart'), { ssr: false, loading: ChartPlaceholder });
const WarehouseMap = dynamic(() => import('./WarehouseMap'), { ssr: false, loading: ChartPlaceholder });

interface StatisticsProps {
  orders: OrderWithProducts[];
  warehouses: Warehouse[];
}

export default function Statistics({ orders: initialOrders, warehouses: initialWarehouses }: StatisticsProps) {
  const t = useTranslations();

  useHydrateApi([
    { endpointName: 'getOrders', arg: undefined, value: initialOrders },
    { endpointName: 'getWarehouses', arg: undefined, value: initialWarehouses },
  ]);

  const { data: orders = [] } = useGetOrdersQuery();
  const { data: warehouses = [] } = useGetWarehousesQuery();
  const products = orders.flatMap((order) => order.products);

  return (
    <section className={styles.statistics}>
      <h1 className={styles.statistics__title}>{t('statistics.title')}</h1>

      <dl className={styles.statistics__totals}>
        <div className={styles.statistics__total}>
          <dt className={styles.statistics__label}>{t('statistics.orders')}</dt>
          <dd className={styles.statistics__value}>{orders.length}</dd>
        </div>
        <div className={styles.statistics__total}>
          <dt className={styles.statistics__label}>{t('statistics.products')}</dt>
          <dd className={styles.statistics__value}>{products.length}</dd>
        </div>
        <div className={styles.statistics__total}>
          <dt className={styles.statistics__label}>{t('statistics.totalValue')}</dt>
          <dd className={styles.statistics__value}>
            <Prices prices={sumPrices(products)} />
          </dd>
        </div>
      </dl>

      <div className={styles.statistics__panels}>
        <section className={styles.statistics__panel}>
          <h2 className={styles['statistics__panel-title']}>{t('statistics.productsByType')}</h2>
          <p className={styles.statistics__hint}>{t('statistics.productsByTypeHint')}</p>
          <ProductsChart data={countProductsByType(products)} />
        </section>

        <section className={styles.statistics__panel}>
          <h2 className={styles['statistics__panel-title']}>{t('statistics.warehouses')}</h2>
          <p className={styles.statistics__hint}>{t('statistics.warehousesHint')}</p>
          <WarehouseMap warehouses={collectWarehouseStatistics(warehouses, orders)} />
        </section>
      </div>
    </section>
  );
}
