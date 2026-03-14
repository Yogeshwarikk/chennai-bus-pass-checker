import { NextResponse } from 'next/server';
import { BUS_STOPS } from '../../../lib/busData';

export async function GET() {
  return NextResponse.json(BUS_STOPS);
}
