/**
 * @jest-environment node
 */
import { NextRequest } from 'next/server';

import { createJsonRequest } from '@/test/createJsonRequest';
import type { Product } from '@/types/product';

import { GET, POST } from './route';

const validProduct = {
  orderId: 1,
  title: 'Apple iPhone 15',
  serialNumber: 777000111,
  type: 'Phones',
  specification: '128 GB',
  status: 'available',
  isNew: 1,
  guaranteeStart: '2026-01-01',
  guaranteeEnd: '2027-01-01',
  price: 900,
  group: '',
  user: '',
};

describe('/api/products', () => {
  it('filters products by type', async () => {
    const response = GET(new NextRequest('http://localhost/api/products?type=Phones'));
    const products: Product[] = await response.json();

    expect(products.length).toBeGreaterThan(0);
    expect(products.every((product) => product.type === 'Phones')).toBe(true);
  });

  it('creates a product with prices in both currencies and a photo by type', async () => {
    const response = await POST(createJsonRequest('/api/products', validProduct));
    const product: Product = await response.json();

    expect(response.status).toBe(201);
    expect(product).toMatchObject({
      title: 'Apple iPhone 15',
      photo: '/images/products/phone.avif',
      price: [
        { value: 900, symbol: 'USD', isDefault: 0 },
        { value: 39600, symbol: 'UAH', isDefault: 1 },
      ],
    });
  });

  it('does not allow the same serial number twice', async () => {
    const response = await POST(createJsonRequest('/api/products', validProduct));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ errors: { serialNumber: 'serialTaken' } });
  });

  it('returns 404 for an unknown order', async () => {
    const response = await POST(createJsonRequest('/api/products', { ...validProduct, orderId: 999 }));

    expect(response.status).toBe(404);
  });
});
