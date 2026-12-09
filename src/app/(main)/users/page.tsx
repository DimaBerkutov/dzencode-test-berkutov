import { useTranslations } from 'next-intl';

import ProductSets from '@/components/ProductSets/ProductSets';
import { getProducts } from '@/lib/server/mockDb';

export default function UsersPage() {
  const t = useTranslations();

  return <ProductSets title={t('users.title')} emptyText={t('users.empty')} setKey="user" products={getProducts()} />;
}
