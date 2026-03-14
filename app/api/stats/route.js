import { NextResponse } from 'next/server';
import { getStats } from '../../../lib/busData';

export async function GET() {
  return NextResponse.json(getStats());
}
