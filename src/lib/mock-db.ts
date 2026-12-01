import ordersData from '@/data/orders.json';
import productsData from '@/data/products.json';
import type { Order, OrderWithProducts } from '@/types/order';
import type { Product } from '@/types/product';

interface MockDb {
  orders: Order[];
  products: Product[];
}

const globalForDb = globalThis as typeof globalThis & { mockDb?: MockDb };

const db: MockDb = (globalForDb.mockDb ??= {
  orders: structuredClone(ordersData) as Order[],
  products: structuredClone(productsData) as Product[],
});

function withProducts(order: Order): OrderWithProducts {
  return { ...order, products: db.products.filter((product) => product.orderId === order.id) };
}

export function getOrders(): OrderWithProducts[] {
  return db.orders.map(withProducts);
}

export function getOrderById(id: number): OrderWithProducts | undefined {
  const order = db.orders.find((order) => order.id === id);
  return order && withProducts(order);
}

export function deleteOrder(id: number): boolean {
  const index = db.orders.findIndex((order) => order.id === id);
  if (index === -1) return false;

  db.orders.splice(index, 1);
  db.products = db.products.filter((product) => product.orderId !== id);
  return true;
}

export function getProducts(type?: string): Product[] {
  if (!type) return db.products;
  return db.products.filter((product) => product.type === type);
}
