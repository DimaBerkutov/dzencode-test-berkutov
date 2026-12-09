/**
 * @jest-environment node
 */
import type { Warehouse } from '@/types/warehouse';

import { GET } from './route';

describe('/api/warehouses', () => {
  it('returns all warehouses with coordinates', async () => {
    const warehouses: Warehouse[] = await GET().json();

    expect(warehouses).toHaveLength(4);
    expect(warehouses[0]).toMatchObject({ id: 1, lat: expect.any(Number), lng: expect.any(Number) });
  });
});
