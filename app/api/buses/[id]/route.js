import { NextResponse } from 'next/server';
import { updateBusById, deleteBusById, getAllBuses } from '../../../../lib/busData';

export async function PUT(request, { params }) {
  const id = parseInt(params.id);
  const data = await request.json();
  const bus = updateBusById(id, data);
  if (!bus) return NextResponse.json({ error: 'Bus not found' }, { status: 404 });
  return NextResponse.json(bus);
}

export async function DELETE(request, { params }) {
  const id = parseInt(params.id);
  const ok = deleteBusById(id);
  if (!ok) return NextResponse.json({ error: 'Bus not found' }, { status: 404 });
  return NextResponse.json({ success: true });
}
