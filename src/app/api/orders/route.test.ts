/**
 * @jest-environment node
 */
import { createJsonRequest } from '@/test/createJsonRequest';
import type { OrderWithProducts } from '@/types/order';

import { GET, POST } from './route';

describe('/api/orders', () => {
  it('returns all orders with their products', async () => {
    const response = GET();
    const orders: OrderWithProducts[] = await response.json();

    expect(response.status).toBe(200);
    expect(orders.length).toBeGreaterThan(0);
    expect(orders[0]?.products).toEqual(expect.any(Array));
  });

  it('creates an order', async () => {
    const response = await POST(
      createJsonRequest('/api/orders', { title: 'Test order', description: '', warehouseId: 1 }),
    );
    const order: OrderWithProducts = await response.json();

    expect(response.status).toBe(201);
    expect(order).toMatchObject({ title: { en: 'Test order', ru: 'Test order' }, warehouseId: 1, products: [] });
  });

  it('returns validation errors for wrong data', async () => {
    const response = await POST(createJsonRequest('/api/orders', { title: '', warehouseId: 99 }));

    expect(response.status).toBe(400);
    expect(await response.json()).toEqual({ errors: { title: 'required', warehouseId: 'invalidOption' } });
  });

  it('rejects a body that is not JSON', async () => {
    const response = await POST(createJsonRequest('/api/orders', 'not json'));

    expect(response.status).toBe(400);
  });
});
