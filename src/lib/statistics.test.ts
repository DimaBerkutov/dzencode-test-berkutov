import { createProduct } from '@/test/createProduct';

import { countProductsByType } from './statistics';

describe('countProductsByType', () => {
  it('counts available and repair products of every type', () => {
    const products = [
      createProduct({ type: 'Monitors', status: 'available' }),
      createProduct({ type: 'Monitors', status: 'repair' }),
      createProduct({ type: 'Phones', status: 'available' }),
    ];

    expect(countProductsByType(products)).toEqual([
      { type: 'Monitors', available: 1, repair: 1 },
      { type: 'Laptops', available: 0, repair: 0 },
      { type: 'Phones', available: 1, repair: 0 },
    ]);
  });
});
