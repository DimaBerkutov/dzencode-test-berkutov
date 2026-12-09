import type { Locale } from '@/i18n/config';
import { getTextSlug } from '@/lib/localizedText';
import { createSlug } from '@/lib/slug';
import type { Product } from '@/types/product';

export type ProductSetKey = 'group' | 'user';

export interface ProductSet {
  key: string;
  name: string;
  products: Product[];
}

export function getProductSetKey(product: Product, setKey: ProductSetKey): string | null {
  if (setKey === 'user') return product.user && createSlug(product.user);
  return product.group && getTextSlug(product.group);
}

export function getProductSetName(product: Product, setKey: ProductSetKey, locale: Locale): string | null {
  if (setKey === 'user') return product.user;
  return product.group && product.group[locale];
}

export function groupProducts(products: Product[], setKey: ProductSetKey, locale: Locale): ProductSet[] {
  const sets = new Map<string, ProductSet>();

  products.forEach((product) => {
    const key = getProductSetKey(product, setKey);
    const name = getProductSetName(product, setKey, locale);
    if (!key || !name) return;

    const productSet = sets.get(key) ?? { key, name, products: [] };
    sets.set(key, { ...productSet, products: [...productSet.products, product] });
  });

  return [...sets.values()].sort((first, second) => first.name.localeCompare(second.name, locale));
}
