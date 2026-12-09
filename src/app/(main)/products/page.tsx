import Products from '@/components/Products/Products';
import { getOrders, getProducts } from '@/lib/server/mockDb';

export default function ProductsPage() {
  return <Products products={getProducts()} orders={getOrders()} />;
}
