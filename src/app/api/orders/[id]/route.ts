import { NextResponse } from 'next/server';

import { deleteOrder, getOrderById } from '@/lib/server/mockDb';
import { parseId } from '@/lib/server/parseId';

type Context = { params: Promise<{ id: string }> };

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
