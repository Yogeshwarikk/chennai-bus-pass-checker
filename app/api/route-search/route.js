import { NextResponse } from 'next/server';
import { getBusesByRoute } from '../../../lib/busData';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const source = searchParams.get('source') || '';
  const destination = searchParams.get('destination') || '';
  if (!source || !destination) return NextResponse.json({ error: 'Source and destination required' }, { status: 400 });
  const buses = getBusesByRoute(source, destination);
  return NextResponse.json({ source, destination, count: buses.length, buses });
}
