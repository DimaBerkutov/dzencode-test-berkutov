import { createProduct } from '@/test/createProduct';

import { createPrices, sumPrices } from './price';

describe('price', () => {
  it('sums prices of products by currency', () => {
    const products = [
      createProduct(),
      createProduct({
        price: [
          { value: 100, symbol: 'USD', isDefault: 0 },
          { value: 4400, symbol: 'UAH', isDefault: 1 },
        ],
      }),
    ];

    expect(sumPrices(products)).toEqual([
      { value: 350, symbol: 'USD', isDefault: 0 },
      { value: 15400, symbol: 'UAH', isDefault: 1 },
    ]);
  });

  it('returns an empty list for no products', () => {
    expect(sumPrices([])).toEqual([]);
  });

  it('does not change the prices of the products', () => {
    const product = createProduct();

    sumPrices([product, product]);

    expect(product.price[0]?.value).toBe(250);
  });

  it('creates prices in USD and UAH from a USD price', () => {
    expect(createPrices(10.5)).toEqual([
      { value: 10.5, symbol: 'USD', isDefault: 0 },
      { value: 462, symbol: 'UAH', isDefault: 1 },
    ]);
  });
});
