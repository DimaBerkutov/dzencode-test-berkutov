import { NextResponse } from 'next/server';

import { deleteOrder, getOrderById } from '@/lib/mock-db';

type Context = { params: Promise<{ id: string }> };

function parseId(value: string): number | null {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function GET(_request: Request, { params }: Context) {
  const id = parseId((await params).id);
  if (id === null) return NextResponse.json({ message: 'Invalid order id' }, { status: 400 });

  const order = getOrderById(id);
  if (!order) return NextResponse.json({ message: 'Order not found' }, { status: 404 });

  return NextResponse.json(order);
}

export async function DELETE(_request: Request, { params }: Context) {
  const id = parseId((await params).id);
  if (id === null) return NextResponse.json({ message: 'Invalid order id' }, { status: 400 });

  if (!deleteOrder(id)) return NextResponse.json({ message: 'Order not found' }, { status: 404 });

  return new NextResponse(null, { status: 204 });
}
