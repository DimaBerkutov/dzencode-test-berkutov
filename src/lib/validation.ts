import warehouses from '@/data/warehouses.json';
import type { OrderInput } from '@/types/order';
import { PRODUCT_STATUSES, PRODUCT_TYPES, type ProductInput, type ProductType } from '@/types/product';
import type { LoginInput } from '@/types/user';

export type FieldError =
  | 'required'
  | 'tooLong'
  | 'positiveNumber'
  | 'invalidOption'
  | 'invalidDate'
  | 'dateOrder'
  | 'serialTaken'
  | 'invalidEmail'
  | 'invalidCredentials';

export type FormErrors = Partial<Record<string, FieldError>>;

export type ParseResult<T> = { data: T; errors?: never } | { data?: never; errors: FormErrors };

type Input = Record<string, unknown>;

const MAX_TEXT_LENGTH = 100;
const MAX_DESCRIPTION_LENGTH = 500;
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isRecord(value: unknown): value is Input {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function hasErrors(errors: FormErrors): boolean {
  return Object.values(errors).some(Boolean);
}

function checkText(value: unknown, isRequired = true, maxLength = MAX_TEXT_LENGTH): FieldError | undefined {
  if (typeof value !== 'string' || value.trim() === '') return isRequired ? 'required' : undefined;
  if (value.trim().length > maxLength) return 'tooLong';
}

function checkPositiveNumber(value: unknown, isInteger = false): FieldError | undefined {
  if (typeof value !== 'number' || Number.isNaN(value)) return 'required';
  if (value <= 0 || (isInteger && !Number.isInteger(value))) return 'positiveNumber';
}

function checkOption(value: unknown, options: readonly unknown[]): FieldError | undefined {
  if (value === '' || value === null || value === undefined) return 'required';
  if (!options.includes(value)) return 'invalidOption';
}

function checkDate(value: unknown): FieldError | undefined {
  if (typeof value !== 'string' || value === '') return 'required';
  if (!DATE_PATTERN.test(value) || Number.isNaN(Date.parse(value))) return 'invalidDate';
}

function checkEmail(value: unknown): FieldError | undefined {
  if (typeof value !== 'string' || value.trim() === '') return 'required';
  if (!EMAIL_PATTERN.test(value.trim())) return 'invalidEmail';
}

function getOptionalText(value: unknown): string | null {
  return typeof value === 'string' && value.trim() !== '' ? value.trim() : null;
}

export function parseOrderInput(input: Input): ParseResult<OrderInput> {
  const errors: FormErrors = {
    title: checkText(input.title),
    description: checkText(input.description, false, MAX_DESCRIPTION_LENGTH),
    warehouseId: checkOption(
      input.warehouseId,
      warehouses.map((warehouse) => warehouse.id),
    ),
  };

  if (hasErrors(errors)) return { errors };

  return {
    data: {
      title: String(input.title).trim(),
      description: getOptionalText(input.description) ?? '',
      warehouseId: Number(input.warehouseId),
    },
  };
}

export function parseProductInput(input: Input): ParseResult<ProductInput> {
  const errors: FormErrors = {
    orderId: checkPositiveNumber(input.orderId, true),
    title: checkText(input.title),
    serialNumber: checkPositiveNumber(input.serialNumber, true),
    type: checkOption(input.type, PRODUCT_TYPES),
    specification: checkText(input.specification),
    status: checkOption(input.status, PRODUCT_STATUSES),
    isNew: checkOption(input.isNew, [0, 1]),
    guaranteeStart: checkDate(input.guaranteeStart),
    guaranteeEnd: checkDate(input.guaranteeEnd),
    price: checkPositiveNumber(input.price),
    group: checkText(input.group, false),
    user: checkText(input.user, false),
  };

  if (!errors.guaranteeStart && !errors.guaranteeEnd && String(input.guaranteeEnd) <= String(input.guaranteeStart)) {
    errors.guaranteeEnd = 'dateOrder';
  }

  if (hasErrors(errors)) return { errors };

  return {
    data: {
      orderId: Number(input.orderId),
      title: String(input.title).trim(),
      serialNumber: Number(input.serialNumber),
      type: input.type as ProductType,
      specification: String(input.specification).trim(),
      status: input.status === 'repair' ? 'repair' : 'available',
      isNew: input.isNew === 1 ? 1 : 0,
      guaranteeStart: String(input.guaranteeStart),
      guaranteeEnd: String(input.guaranteeEnd),
      price: Number(input.price),
      group: getOptionalText(input.group),
      user: getOptionalText(input.user),
    },
  };
}

export function parseLoginInput(input: Input): ParseResult<LoginInput> {
  const errors: FormErrors = {
    email: checkEmail(input.email),
    password: checkText(input.password),
  };

  if (hasErrors(errors)) return { errors };

  return {
    data: {
      email: String(input.email).trim(),
      password: String(input.password),
    },
  };
}
