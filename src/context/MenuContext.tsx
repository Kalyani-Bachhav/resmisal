'use client';
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { MenuItem } from '@/lib/menuStore';

interface MenuContextType {
  items: MenuItem[];
  loading: boolean;
  refreshMenu: () => Promise<void>;
  addItem: (item: Omit<MenuItem, 'id'>) => Promise<void>;
  updateItem: (id: string, updates: Partial<MenuItem>) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
}

const MenuContext = createContext<MenuContextType | null>(null);

export function MenuProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshMenu = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/menu');
      const data = await res.json();
      setItems(data);
    } catch (err) {
      console.error('Failed to load menu:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshMenu();
  }, [refreshMenu]);

  const addItem = async (item: Omit<MenuItem, 'id'>) => {
    await fetch('/api/menu', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(item),
    });
    await refreshMenu();
  };

  const updateItem = async (id: string, updates: Partial<MenuItem>) => {
    await fetch(`/api/menu/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    });
    await refreshMenu();
  };

  const deleteItem = async (id: string) => {
    await fetch(`/api/menu/${id}`, { method: 'DELETE' });
    await refreshMenu();
  };

  return (
    <MenuContext.Provider value={{ items, loading, refreshMenu, addItem, updateItem, deleteItem }}>
      {children}
    </MenuContext.Provider>
  );
}

export function useMenu() {
  const ctx = useContext(MenuContext);
  if (!ctx) throw new Error('useMenu must be used within MenuProvider');
  return ctx;
}
