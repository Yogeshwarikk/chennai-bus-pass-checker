import { NextResponse } from 'next/server';
import { getBusByNumber } from '../../../lib/busData';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const number = searchParams.get('number');
  if (!number) return NextResponse.json({ error: 'Bus number required' }, { status: 400 });
  const bus = getBusByNumber(number);
  if (!bus) return NextResponse.json({ error: `Bus ${number} not found` }, { status: 404 });
  return NextResponse.json(bus);
}
