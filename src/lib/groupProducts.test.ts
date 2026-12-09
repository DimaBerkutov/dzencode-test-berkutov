import { createProduct } from '@/test/createProduct';

import { groupProducts } from './groupProducts';

describe('groupProducts', () => {
  const products = [
    createProduct({ id: 1, group: { en: 'Support team', ru: 'Служба поддержки' }, user: 'Olena Kovalenko' }),
    createProduct({ id: 2, group: { en: 'Logistics department', ru: 'Отдел логистики' }, user: null }),
    createProduct({ id: 3, group: { en: 'Support team', ru: 'Служба поддержки' }, user: 'Ivan Petrenko' }),
    createProduct({ id: 4, group: null, user: 'Ivan Petrenko' }),
  ];

  it('groups products by department with slug keys, sorted by name', () => {
    const sets = groupProducts(products, 'group', 'en');

    expect(sets.map((set) => [set.key, set.name, set.products.map((product) => product.id)])).toEqual([
      ['logistics-department', 'Logistics department', [2]],
      ['support-team', 'Support team', [1, 3]],
    ]);
  });

  it('uses names in the given locale', () => {
    expect(groupProducts(products, 'group', 'ru').map((set) => set.name)).toEqual([
      'Отдел логистики',
      'Служба поддержки',
    ]);
  });

  it('groups products by user and skips products without one', () => {
    const sets = groupProducts(products, 'user', 'en');

    expect(sets.map((set) => [set.key, set.products.length])).toEqual([
      ['ivan-petrenko', 2],
      ['olena-kovalenko', 1],
    ]);
  });
});
