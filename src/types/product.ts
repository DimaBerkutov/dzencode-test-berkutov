import type { LocalizedText } from './localizedText';

export type Currency = 'USD' | 'UAH';

export interface Price {
  value: number;
  symbol: Currency;
  isDefault: 0 | 1;
}

export interface Guarantee {
  start: string;
  end: string;
}

export const PRODUCT_STATUSES = ['available', 'repair'] as const;

export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

export const PRODUCT_TYPES = ['Monitors', 'Laptops', 'Phones'] as const;

export type ProductType = (typeof PRODUCT_TYPES)[number];

export interface Product {
  id: number;
  serialNumber: number;
  isNew: 0 | 1;
  status: ProductStatus;
  photo: string;
  title: string;
  type: ProductType;
  specification: LocalizedText;
  guarantee: Guarantee;
  price: Price[];
  group: LocalizedText | null;
  user: string | null;
  orderId: number;
  date: string;
}

export interface ProductInput {
  orderId: number;
  title: string;
  serialNumber: number;
  type: ProductType;
  specification: string;
  status: ProductStatus;
  isNew: 0 | 1;
  guaranteeStart: string;
  guaranteeEnd: string;
  price: number;
  group: string | null;
  user: string | null;
}
