import ordersData from '@/data/orders.json';
import productsData from '@/data/products.json';
import warehousesData from '@/data/warehouses.json';
import { toDateTimeString } from '@/lib/format';
import { createLocalizedText } from '@/lib/localizedText';
import { createPrices } from '@/lib/price';
import type { Order, OrderInput, OrderWithProducts } from '@/types/order';
import type { Product, ProductInput, ProductType } from '@/types/product';
import type { Warehouse } from '@/types/warehouse';

interface MockDb {
  seed: unknown[];
  orders: Order[];
  products: Product[];
}

const PRODUCT_PHOTOS: Record<ProductType, string> = {
  Monitors: '/images/products/monitor.png',
  Laptops: '/images/products/laptop.webp',
  Phones: '/images/products/phone.avif',
};

const seed = [ordersData, productsData];

const globalForDb = globalThis as typeof globalThis & { inventoryDb?: MockDb };

function createDb(): MockDb {
  return {
    seed,
    orders: structuredClone(ordersData) as Order[],
    products: structuredClone(productsData) as Product[],
  };
}

function isSameSeed(cachedDb: MockDb): boolean {
  return cachedDb.seed.every((data, index) => data === seed[index]);
}

const cachedDb = globalForDb.inventoryDb;
const db = cachedDb && isSameSeed(cachedDb) ? cachedDb : createDb();
globalForDb.inventoryDb = db;

function withProducts(order: Order): OrderWithProducts {
  return { ...order, products: db.products.filter((product) => product.orderId === order.id) };
}

function getNextId(items: { id: number }[]): number {
  return Math.max(0, ...items.map((item) => item.id)) + 1;
}

export function getOrders(): OrderWithProducts[] {
  return db.orders.map(withProducts);
}

export function getOrderById(id: number): OrderWithProducts | undefined {
  const order = db.orders.find((order) => order.id === id);
  return order && withProducts(order);
}

export function createOrder(input: OrderInput): OrderWithProducts {
  const order: Order = {
    id: getNextId(db.orders),
    title: createLocalizedText(input.title),
    date: toDateTimeString(new Date()),
    description: createLocalizedText(input.description),
    warehouseId: input.warehouseId,
  };

  db.orders.push(order);
  return withProducts(order);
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

export function isSerialNumberTaken(serialNumber: number): boolean {
  return db.products.some((product) => product.serialNumber === serialNumber);
}

export function createProduct(input: ProductInput): Product {
  const product: Product = {
    id: getNextId(db.products),
    serialNumber: input.serialNumber,
    isNew: input.isNew,
    status: input.status,
    photo: PRODUCT_PHOTOS[input.type],
    title: input.title,
    type: input.type,
    specification: createLocalizedText(input.specification),
    guarantee: {
      start: `${input.guaranteeStart} 00:00:00`,
      end: `${input.guaranteeEnd} 00:00:00`,
    },
    price: createPrices(input.price),
    group: input.group ? createLocalizedText(input.group) : null,
    user: input.user,
    orderId: input.orderId,
    date: toDateTimeString(new Date()),
  };

  db.products.push(product);
  return product;
}

export function deleteProduct(id: number): boolean {
  const index = db.products.findIndex((product) => product.id === id);
  if (index === -1) return false;

  db.products.splice(index, 1);
  return true;
}

export function getWarehouses(): Warehouse[] {
  return warehousesData;
}
