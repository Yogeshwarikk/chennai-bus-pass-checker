import { NextResponse } from 'next/server';
import { getBusesByPass } from '../../../lib/busData';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type');
  if (!['1000', '2000'].includes(type)) return NextResponse.json({ error: 'Pass type must be 1000 or 2000' }, { status: 400 });
  const buses = getBusesByPass(type);
  return NextResponse.json({ pass_type: type, count: buses.length, buses });
}
