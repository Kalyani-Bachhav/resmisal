import fs from 'fs';
import path from 'path';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  spiceLevel: number; // 1-5
  category: string;
  image: string;
  isAvailable: boolean;
  isVeg: boolean;
  badge?: string;
}

const MENU_FILE_PATH = path.join(process.cwd(), 'data', 'menu.json');

export function readMenu(): MenuItem[] {
  try {
    const raw = fs.readFileSync(MENU_FILE_PATH, 'utf-8');
    return JSON.parse(raw) as MenuItem[];
  } catch {
    return [];
  }
}

export function writeMenu(items: MenuItem[]): void {
  fs.writeFileSync(MENU_FILE_PATH, JSON.stringify(items, null, 2), 'utf-8');
}
