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

export type ProductStatus = 'free' | 'repair';

export interface Product {
  id: number;
  serialNumber: number;
  isNew: 0 | 1;
  status: ProductStatus;
  photo: string;
  title: string;
  type: string;
  specification: string;
  guarantee: Guarantee;
  price: Price[];
  group: string | null;
  user: string | null;
  orderId: number;
  date: string;
}
