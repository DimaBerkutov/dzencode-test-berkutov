import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import Orders from '@/components/Orders/Orders';
import { getOrders, getWarehouses } from '@/lib/server/mockDb';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();

  return { title: t('orders.title') };
}

export default function OrdersPage() {
  return <Orders orders={getOrders()} warehouses={getWarehouses()} />;
}
