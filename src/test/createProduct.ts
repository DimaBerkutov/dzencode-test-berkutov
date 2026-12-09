import type { Product } from '@/types/product';

export function createProduct(overrides: Partial<Product> = {}): Product {
  return {
    id: 1,
    serialNumber: 123456789,
    isNew: 1,
    status: 'available',
    photo: '/images/products/monitor.png',
    title: 'IRBY 27" IPS QHD',
    type: 'Monitors',
    specification: { en: '27 inch', ru: '27 дюймов' },
    guarantee: { start: '2026-04-06 00:00:00', end: '2029-04-06 00:00:00' },
    price: [
      { value: 250, symbol: 'USD', isDefault: 0 },
      { value: 11000, symbol: 'UAH', isDefault: 1 },
    ],
    group: { en: 'Logistics department', ru: 'Отдел логистики' },
    user: 'Ivan Petrenko',
    orderId: 1,
    date: '2026-04-06 10:15:00',
    ...overrides,
  };
}
