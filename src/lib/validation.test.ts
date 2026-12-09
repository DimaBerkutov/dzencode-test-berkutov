import { isRecord, parseLoginInput, parseOrderInput, parseProductInput } from './validation';

const validProduct = {
  orderId: 1,
  title: 'Apple iPhone 15',
  serialNumber: 555,
  type: 'Phones',
  specification: '128 GB',
  status: 'available',
  isNew: 1,
  guaranteeStart: '2026-01-01',
  guaranteeEnd: '2027-01-01',
  price: 900,
  group: '',
  user: '  Ivan Petrenko ',
};

describe('validation', () => {
  it('accepts only plain objects as records', () => {
    expect(isRecord({})).toBe(true);
    expect(isRecord(null)).toBe(false);
    expect(isRecord([])).toBe(false);
  });

  describe('parseOrderInput', () => {
    it('returns trimmed data for valid input', () => {
      expect(parseOrderInput({ title: '  New order ', description: '', warehouseId: 1 })).toEqual({
        data: { title: 'New order', description: '', warehouseId: 1 },
      });
    });

    it('returns errors for an empty title and an unknown warehouse', () => {
      expect(parseOrderInput({ title: ' ', warehouseId: 99 }).errors).toEqual({
        title: 'required',
        description: undefined,
        warehouseId: 'invalidOption',
      });
    });

    it('limits the title length', () => {
      expect(parseOrderInput({ title: 'a'.repeat(101), warehouseId: 1 }).errors?.title).toBe('tooLong');
    });
  });

  describe('parseProductInput', () => {
    it('returns data with optional fields cleaned up', () => {
      const { data } = parseProductInput(validProduct);

      expect(data).toMatchObject({ title: 'Apple iPhone 15', group: null, user: 'Ivan Petrenko' });
    });

    it('checks numbers, options and dates', () => {
      const { errors } = parseProductInput({
        ...validProduct,
        serialNumber: 1.5,
        price: -1,
        type: 'Tablets',
        guaranteeStart: '01.01.2026',
      });

      expect(errors).toMatchObject({
        serialNumber: 'positiveNumber',
        price: 'positiveNumber',
        type: 'invalidOption',
        guaranteeStart: 'invalidDate',
      });
    });

    it('requires the guarantee to end after it starts', () => {
      const { errors } = parseProductInput({ ...validProduct, guaranteeEnd: '2025-12-31' });

      expect(errors?.guaranteeEnd).toBe('dateOrder');
    });
  });

  describe('parseLoginInput', () => {
    it('returns data for a valid email and password', () => {
      expect(parseLoginInput({ email: ' manager@inventory.test ', password: 'secret' })).toEqual({
        data: { email: 'manager@inventory.test', password: 'secret' },
      });
    });

    it('returns errors for a wrong email and an empty password', () => {
      expect(parseLoginInput({ email: 'manager', password: '' }).errors).toEqual({
        email: 'invalidEmail',
        password: 'required',
      });
    });
  });
});
