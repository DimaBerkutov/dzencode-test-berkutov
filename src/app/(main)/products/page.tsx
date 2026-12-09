import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import Products from '@/components/Products/Products';
import { getOrders, getProducts } from '@/lib/server/mockDb';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();

  return { title: t('products.title') };
}

export default function ProductsPage() {
  return <Products products={getProducts()} orders={getOrders()} />;
}
