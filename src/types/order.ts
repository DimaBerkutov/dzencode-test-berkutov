import type { LocalizedText } from './localizedText';
import type { Product } from './product';

export interface Order {
  id: number;
  title: LocalizedText;
  date: string;
  description: LocalizedText;
  warehouseId: number;
}

export interface OrderWithProducts extends Order {
  products: Product[];
}

export interface OrderInput {
  title: string;
  description: string;
  warehouseId: number;
}
