import { NextResponse, type NextRequest } from 'next/server';

import { getProducts } from '@/lib/mock-db';

export function GET(request: NextRequest) {
  const type = request.nextUrl.searchParams.get('type') ?? undefined;
  return NextResponse.json(getProducts(type));
}
