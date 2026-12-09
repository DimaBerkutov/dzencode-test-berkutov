import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';

import Statistics from '@/components/Statistics/Statistics';
import { getOrders, getWarehouses } from '@/lib/server/mockDb';

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations();

  return { title: t('statistics.title') };
}

export default function StatisticsPage() {
  return <Statistics orders={getOrders()} warehouses={getWarehouses()} />;
}
