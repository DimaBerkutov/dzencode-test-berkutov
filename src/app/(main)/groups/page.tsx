import { useTranslations } from 'next-intl';

import ProductSets from '@/components/ProductSets/ProductSets';
import { getProducts } from '@/lib/server/mockDb';

export default function GroupsPage() {
  const t = useTranslations();

  return (
    <ProductSets title={t('groups.title')} emptyText={t('groups.empty')} setKey="group" products={getProducts()} />
  );
}
