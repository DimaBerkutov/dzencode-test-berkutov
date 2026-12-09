import type { OrderWithProducts } from '@/types/order';
import { PRODUCT_TYPES, type Product, type ProductType } from '@/types/product';
import type { Warehouse } from '@/types/warehouse';

export interface TypeStatistics {
  type: ProductType;
  available: number;
  repair: number;
}

export interface WarehouseStatistics extends Warehouse {
  orders: OrderWithProducts[];
  productsCount: number;
}

export function countProductsByType(products: Product[]): TypeStatistics[] {
  return PRODUCT_TYPES.map((type) => {
    const productsOfType = products.filter((product) => product.type === type);

    return {
      type,
      available: productsOfType.filter((product) => product.status === 'available').length,
      repair: productsOfType.filter((product) => product.status === 'repair').length,
    };
  });
}

export function collectWarehouseStatistics(
  warehouses: Warehouse[],
  orders: OrderWithProducts[],
): WarehouseStatistics[] {
  return warehouses.map((warehouse) => {
    const warehouseOrders = orders.filter((order) => order.warehouseId === warehouse.id);

    return {
      ...warehouse,
      orders: warehouseOrders,
      productsCount: warehouseOrders.reduce((count, order) => count + order.products.length, 0),
    };
  });
}
