import type { Currency, Price, Product } from '@/types/product';

export function sumPrices(products: Product[]): Price[] {
  const totals = new Map<Currency, Price>();

  products.forEach((product) => {
    product.price.forEach((price) => {
      const total = totals.get(price.symbol);

      if (total) {
        total.value += price.value;
      } else {
        totals.set(price.symbol, { ...price });
      }
    });
  });

  return [...totals.values()];
}

const UAH_PER_USD = 44;

export function createPrices(usd: number): Price[] {
  return [
    { value: usd, symbol: 'USD', isDefault: 0 },
    { value: Math.round(usd * UAH_PER_USD), symbol: 'UAH', isDefault: 1 },
  ];
}
