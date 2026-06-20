import { NextRequest, NextResponse } from 'next/server';
import { readMenu, writeMenu } from '@/lib/menuStore';

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await request.json();
  const items = readMenu();
  const index = items.findIndex((item) => item.id === id);

  if (index === -1) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  }

  items[index] = {
    ...items[index],
    ...body,
    id: items[index].id, // preserve original id
    price: Number(body.price ?? items[index].price),
    spiceLevel: Number(body.spiceLevel ?? items[index].spiceLevel),
  };

  writeMenu(items);
  return NextResponse.json(items[index]);
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const items = readMenu();
  const filtered = items.filter((item) => item.id !== id);

  if (filtered.length === items.length) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  }

  writeMenu(filtered);
  return NextResponse.json({ success: true });
}
