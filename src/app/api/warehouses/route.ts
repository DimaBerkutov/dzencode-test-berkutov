import { NextResponse } from 'next/server';

import { getWarehouses } from '@/lib/server/mockDb';

export function GET() {
  return NextResponse.json(getWarehouses());
}
