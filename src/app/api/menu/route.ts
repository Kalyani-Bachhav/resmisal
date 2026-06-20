import { NextRequest, NextResponse } from 'next/server';
import { readMenu, writeMenu, MenuItem } from '@/lib/menuStore';
import { v4 as uuidv4 } from 'uuid';

export async function GET() {
  const items = readMenu();
  return NextResponse.json(items);
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const items = readMenu();

  const newItem: MenuItem = {
    id: uuidv4(),
    name: body.name,
    description: body.description,
    price: Number(body.price),
    spiceLevel: Number(body.spiceLevel) || 3,
    category: body.category || 'Special',
    image: body.image || '/default_misal.png',
    isAvailable: body.isAvailable !== false,
    isVeg: body.isVeg !== false,
    badge: body.badge || '',
  };

  items.push(newItem);
  writeMenu(items);
  return NextResponse.json(newItem, { status: 201 });
}
