import { NextResponse } from 'next/server';

import { deleteProduct } from '@/lib/server/mockDb';
import { parseId } from '@/lib/server/parseId';

type Context = { params: Promise<{ id: string }> };

export async function DELETE(_request: Request, { params }: Context) {
  const id = parseId((await params).id);
  if (id === null) return NextResponse.json({ message: 'Invalid product id' }, { status: 400 });

  if (!deleteProduct(id)) return NextResponse.json({ message: 'Product not found' }, { status: 404 });

  return new NextResponse(null, { status: 204 });
}
