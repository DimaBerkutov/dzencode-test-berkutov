import { NextResponse, type NextRequest } from 'next/server';

import { createProduct, getOrderById, getProducts, isSerialNumberTaken } from '@/lib/server/mockDb';
import { isRecord, parseProductInput } from '@/lib/validation';

export function GET(request: NextRequest) {
  const type = request.nextUrl.searchParams.get('type') ?? undefined;
  return NextResponse.json(getProducts(type));
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!isRecord(body)) return NextResponse.json({ message: 'Invalid request body' }, { status: 400 });

  const { data, errors } = parseProductInput(body);
  if (errors) return NextResponse.json({ errors }, { status: 400 });

  if (!getOrderById(data.orderId)) return NextResponse.json({ message: 'Order not found' }, { status: 404 });
  if (isSerialNumberTaken(data.serialNumber)) {
    return NextResponse.json({ errors: { serialNumber: 'serialTaken' } }, { status: 400 });
  }

  return NextResponse.json(createProduct(data), { status: 201 });
}
