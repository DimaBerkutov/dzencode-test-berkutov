import { NextResponse } from 'next/server';

import { getOrders } from '@/lib/mock-db';

export function GET() {
  return NextResponse.json(getOrders());
}
