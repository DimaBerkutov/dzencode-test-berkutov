import { NextResponse } from 'next/server';

import { createOrder, getOrders } from '@/lib/server/mockDb';
import { isRecord, parseOrderInput } from '@/lib/validation';

export function GET() {
  return NextResponse.json(getOrders());
}

export async function POST(request: Request) {
  const body: unknown = await request.json().catch(() => null);
  if (!isRecord(body)) return NextResponse.json({ message: 'Invalid request body' }, { status: 400 });

  const { data, errors } = parseOrderInput(body);
  if (errors) return NextResponse.json({ errors }, { status: 400 });

  return NextResponse.json(createOrder(data), { status: 201 });
}
