'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import DeleteDialog from '@/components/DeleteDialog/DeleteDialog';
import { getProductSetKey, getProductSetName, type ProductSetKey } from '@/lib/groupProducts';
import { getTextSlug } from '@/lib/localizedText';
import { matchesSearch } from '@/lib/search';
import { readStorage, writeStorage } from '@/lib/storage';
import { useDeleteProductMutation, useGetOrdersQuery, useGetProductsQuery } from '@/store/api';
import { useAppSelector } from '@/store/hooks';
import { useHydrateApi } from '@/store/useHydrateApi';
import type { OrderWithProducts } from '@/types/order';
import type { Product } from '@/types/product';

import ProductRow from './ProductRow';
import styles from './Products.module.scss';

const TYPE_STORAGE_KEY = 'productType';
const SET_FILTERS: ProductSetKey[] = ['group', 'user'];

interface ProductsProps {
  products: Product[];
  orders: OrderWithProducts[];
}

interface FilterOption {
  value: string;
  label: string;
}

function getUniqueOptions(options: FilterOption[], locale: string): FilterOption[] {
  const uniqueOptions = new Map(options.map((option) => [option.value, option]));
  return [...uniqueOptions.values()].sort((first, second) => first.label.localeCompare(second.label, locale));
}

export default function Products({ products: initialProducts, orders: initialOrders }: ProductsProps) {
  const t = useTranslations();
  const locale = useLocale();

  useHydrateApi([
    { endpointName: 'getProducts', arg: undefined, value: initialProducts },
    { endpointName: 'getOrders', arg: undefined, value: initialOrders },
  ]);

  const { data: products = [] } = useGetProductsQuery();
  const { data: orders = [] } = useGetOrdersQuery();
  const searchText = useAppSelector((state) => state.search.text);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [deleteProduct] = useDeleteProductMutation();

  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const selectedType = searchParams.get('type') ?? '';
  const selectedSpecification = searchParams.get('specification') ?? '';
  const setFilters = SET_FILTERS.flatMap((key) => {
    const value = searchParams.get(key);
    if (!value) return [];

    const productOfSet = products.find((product) => getProductSetKey(product, key) === value);
    const label = (productOfSet && getProductSetName(productOfSet, key, locale)) ?? value;
    return [{ key, value, label }];
  });

  const types = getUniqueOptions(
    products.map((product) => ({ value: product.type, label: t(`productTypes.${product.type}`) })),
    locale,
  );
  const productsOfType = products.filter((product) => !selectedType || product.type === selectedType);
  const specifications = getUniqueOptions(
    productsOfType.map((product) => ({
      value: getTextSlug(product.specification),
      label: product.specification[locale],
    })),
    locale,
  );
  const visibleProducts = productsOfType.filter(
    (product) =>
      (!selectedSpecification || getTextSlug(product.specification) === selectedSpecification) &&
      setFilters.every((filter) => getProductSetKey(product, filter.key) === filter.value) &&
      matchesSearch(product.title, searchText),
  );
  const orderTitles = new Map(orders.map((order) => [order.id, order.title[locale]]));

  useEffect(() => {
    if (searchParams.size > 0) return;

    const storedType = readStorage(TYPE_STORAGE_KEY);
    if (!storedType) return;

    const params = new URLSearchParams(searchParams);
    params.set('type', storedType);
    router.replace(`${pathname}?${params}`, { scroll: false });
  }, [pathname, router, searchParams]);

  function replaceParams(changes: Record<string, string>) {
    const params = new URLSearchParams(searchParams);

    Object.entries(changes).forEach(([name, value]) => {
      if (value) {
        params.set(name, value);
      } else {
        params.delete(name);
      }
    });

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function updateFilters(type: string, specification: string) {
    replaceParams({ type, specification });
  }

  function changeType(type: string) {
    writeStorage(TYPE_STORAGE_KEY, type);
    updateFilters(type, '');
  }

  function confirmDeleteProduct() {
    if (!productToDelete) return;

    deleteProduct(productToDelete.id);
    setProductToDelete(null);
  }

  return (
    <section className={styles.products}>
      <div className={styles.products__header}>
        <h1 className={styles.products__title}>
          {t('common.titleWithCount', { title: t('products.title'), count: visibleProducts.length })}
        </h1>

        <label className={styles.products__filter}>
          <span className={styles.products__label}>{t('products.type')}</span>
          <select
            className={styles.products__select}
            value={selectedType}
            onChange={(event) => changeType(event.target.value)}
          >
            <option value="">{t('products.allTypes')}</option>
            {types.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.products__filter}>
          <span className={styles.products__label}>{t('products.specification')}</span>
          <select
            className={styles.products__select}
            value={selectedSpecification}
            onChange={(event) => updateFilters(selectedType, event.target.value)}
          >
            <option value="">{t('products.allSpecifications')}</option>
            {specifications.map((specification) => (
              <option key={specification.value} value={specification.value}>
                {specification.label}
              </option>
            ))}
          </select>
        </label>

        {setFilters.map((filter) => (
          <button
            key={filter.key}
            type="button"
            className={styles.products__chip}
            aria-label={t('products.removeFilter', { value: filter.label })}
            onClick={() => replaceParams({ [filter.key]: '' })}
          >
            <span className={styles['products__chip-label']}>{t(`products.${filter.key}`)}</span>
            {filter.label}
            <span className={styles['products__chip-remove']} aria-hidden="true" />
          </button>
        ))}
      </div>

      {visibleProducts.length === 0 ? (
        <p className={styles.products__empty}>{products.length === 0 ? t('products.empty') : t('common.notFound')}</p>
      ) : (
        <ul className={styles.products__list}>
          {visibleProducts.map((product, index) => (
            <ProductRow
              key={product.id}
              product={product}
              orderTitle={orderTitles.get(product.orderId)}
              isFirst={index === 0}
              onDelete={() => setProductToDelete(product)}
            />
          ))}
        </ul>
      )}

      <DeleteDialog
        isOpen={productToDelete !== null}
        question={t('products.deleteQuestion')}
        products={productToDelete ? [productToDelete] : []}
        onCancel={() => setProductToDelete(null)}
        onConfirm={confirmDeleteProduct}
      />
    </section>
  );
}
