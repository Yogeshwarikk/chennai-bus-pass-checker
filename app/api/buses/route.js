import { NextResponse } from 'next/server';
import { getAllBuses, addBus } from '../../../lib/busData';

export async function GET() {
  return NextResponse.json(getAllBuses());
}

export async function POST(request) {
  const data = await request.json();
  if (!data.bus_number) return NextResponse.json({ error: 'Bus number required' }, { status: 400 });
  const bus = addBus(data);
  return NextResponse.json(bus, { status: 201 });
}
