import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { getTranslations } from 'next-intl/server';

import ProductSets from '@/components/ProductSets/ProductSets';
import { getProducts } from '@/lib/server/mockDb';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();

  return { title: t('groups.title') };
}

export default function GroupsPage() {
  const t = useTranslations();

  return (
    <ProductSets title={t('groups.title')} emptyText={t('groups.empty')} setKey="group" products={getProducts()} />
  );
}
