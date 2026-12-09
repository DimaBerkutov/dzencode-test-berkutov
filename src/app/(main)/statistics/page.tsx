import Statistics from '@/components/Statistics/Statistics';
import { getOrders, getWarehouses } from '@/lib/server/mockDb';

export default function StatisticsPage() {
  return <Statistics orders={getOrders()} warehouses={getWarehouses()} />;
}
