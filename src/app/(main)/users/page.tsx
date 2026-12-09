import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import ProductSets from '@/components/ProductSets/ProductSets';
import { getProducts } from '@/lib/server/mockDb';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();

  return { title: t('users.title') };
}

export default function UsersPage() {
  const t = useTranslations();

  return <ProductSets title={t('users.title')} emptyText={t('users.empty')} setKey="user" products={getProducts()} />;
}
