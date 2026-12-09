import Orders from '@/components/Orders/Orders';
import { getOrders, getWarehouses } from '@/lib/server/mockDb';

export default function OrdersPage() {
  return <Orders orders={getOrders()} warehouses={getWarehouses()} />;
}
