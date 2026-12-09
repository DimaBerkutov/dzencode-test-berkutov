import type { LocalizedText } from './localizedText';

export interface Warehouse {
  id: number;
  name: LocalizedText;
  lat: number;
  lng: number;
}
