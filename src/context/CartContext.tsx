'use client';
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { MenuItem } from '@/lib/menuStore';

export interface CartItem extends MenuItem {
  quantity: number;
}

interface CartContextType {
  // Regular cart
  cartItems: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, qty: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  tax: number;
  total: number;

  // Direct order (single-item "Buy Now" flow)
  directOrder: CartItem | null;
  buyNow: (item: MenuItem, qty: number) => void;
  updateDirectQty: (qty: number) => void;
  clearDirectOrder: () => void;

  // Computed: the active checkout items (direct order OR cart)
  checkoutItems: CartItem[];
  checkoutSubtotal: number;
  checkoutTax: number;
  checkoutTotal: number;
  checkoutItemCount: number;
  isDirectCheckout: boolean;
  clearCheckout: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

const GST_RATE = 0.05;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [directOrder, setDirectOrder] = useState<CartItem | null>(null);

  // Load cart from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('misall-cart');
      if (stored) setCartItems(JSON.parse(stored));
    } catch {}
  }, []);

  // Persist cart to localStorage
  useEffect(() => {
    localStorage.setItem('misall-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  // ── Regular cart operations ──

  const addToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((ci) => ci.id === item.id);
      if (existing) {
        return prev.map((ci) =>
          ci.id === item.id ? { ...ci, quantity: ci.quantity + 1 } : ci
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems((prev) => prev.filter((ci) => ci.id !== id));
  };

  const updateQuantity = (id: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setCartItems((prev) =>
      prev.map((ci) => (ci.id === id ? { ...ci, quantity: qty } : ci))
    );
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('misall-cart');
  };

  // ── Direct order (Buy Now) ──

  const buyNow = useCallback((item: MenuItem, qty: number) => {
    setDirectOrder({ ...item, quantity: Math.max(1, qty) });
  }, []);

  const updateDirectQty = useCallback((qty: number) => {
    setDirectOrder((prev) => prev ? { ...prev, quantity: Math.max(1, qty) } : null);
  }, []);

  const clearDirectOrder = useCallback(() => {
    setDirectOrder(null);
  }, []);

  // ── Regular cart totals ──

  const itemCount = cartItems.reduce((sum, ci) => sum + ci.quantity, 0);
  const subtotal = cartItems.reduce((sum, ci) => sum + ci.price * ci.quantity, 0);
  const tax = Math.round(subtotal * GST_RATE);
  const total = subtotal + tax;

  // ── Checkout totals: use directOrder if present, else cart ──

  const isDirectCheckout = directOrder !== null;
  const checkoutItems = isDirectCheckout ? [directOrder] : cartItems;
  const checkoutItemCount = isDirectCheckout ? directOrder.quantity : itemCount;
  const checkoutSubtotal = isDirectCheckout
    ? directOrder.price * directOrder.quantity
    : subtotal;
  const checkoutTax = Math.round(checkoutSubtotal * GST_RATE);
  const checkoutTotal = checkoutSubtotal + checkoutTax;

  const clearCheckout = useCallback(() => {
    if (isDirectCheckout) {
      setDirectOrder(null);
    } else {
      setCartItems([]);
      localStorage.removeItem('misall-cart');
    }
  }, [isDirectCheckout]);

  return (
    <CartContext.Provider
      value={{
        cartItems, addToCart, removeFromCart, updateQuantity, clearCart,
        itemCount, subtotal, tax, total,
        directOrder, buyNow, updateDirectQty, clearDirectOrder,
        checkoutItems, checkoutSubtotal, checkoutTax, checkoutTotal,
        checkoutItemCount, isDirectCheckout, clearCheckout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
