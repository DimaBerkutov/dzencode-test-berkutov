'use client';

import { useLocale, useTranslations } from 'next-intl';

import { groupProducts, type ProductSetKey } from '@/lib/groupProducts';
import { matchesSearch } from '@/lib/search';
import { useGetProductsQuery } from '@/store/api';
import { useAppSelector } from '@/store/hooks';
import { useHydrateApi } from '@/store/useHydrateApi';
import type { Product } from '@/types/product';

import ProductSetCard from './ProductSetCard';
import styles from './ProductSets.module.scss';

interface ProductSetsProps {
  title: string;
  emptyText: string;
  setKey: ProductSetKey;
  products: Product[];
}

export default function ProductSets({ title, emptyText, setKey, products: initialProducts }: ProductSetsProps) {
  const t = useTranslations();
  const locale = useLocale();

  useHydrateApi([{ endpointName: 'getProducts', arg: undefined, value: initialProducts }]);

  const { data: products = [] } = useGetProductsQuery();
  const searchText = useAppSelector((state) => state.search.text);

  const productSets = groupProducts(products, setKey, locale);
  const visibleSets = productSets.filter((productSet) => matchesSearch(productSet.name, searchText));

  return (
    <section className={styles['product-sets']}>
      <h1 className={styles['product-sets__title']}>
        {t('common.titleWithCount', { title, count: visibleSets.length })}
      </h1>

      {visibleSets.length === 0 ? (
        <p className={styles['product-sets__empty']}>{productSets.length === 0 ? emptyText : t('common.notFound')}</p>
      ) : (
        <ul className={styles['product-sets__list']}>
          {visibleSets.map((productSet) => (
            <ProductSetCard key={productSet.key} productSet={productSet} setKey={setKey} />
          ))}
        </ul>
      )}
    </section>
  );
}
