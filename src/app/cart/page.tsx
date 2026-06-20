'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import BillSummary from '@/components/BillSummary';
import type { Metadata } from 'next';

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, itemCount } = useCart();

  if (itemCount === 0) {
    return (
      <div style={{ minHeight: 'calc(100vh - var(--navbar-height))', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 24, padding: 'var(--space-xl)', textAlign: 'center' }}>
        <div style={{ fontSize: 72, opacity: 0.4 }}>🛒</div>
        <h1 className="font-display" style={{ fontSize: 32 }}>Your cart is empty</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>Looks like you haven&#39;t added any Misal yet!</p>
        <Link href="/">
          <button className="btn btn-primary btn-lg">Browse Our Menu</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      {/* Left: Items */}
      <div>
        <div className="page-breadcrumb">
          <Link href="/">Menu</Link> <span>/</span> <span>Cart</span>
        </div>
        <h1 className="page-h1" style={{ marginBottom: 24 }}>
          🛒 Your Order ({itemCount} {itemCount === 1 ? 'item' : 'items'})
        </h1>

        <div className="cart-page-items">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-page-item">
              <Image
                src={item.image}
                alt={item.name}
                width={100}
                height={100}
                className="cart-page-item-img"
                style={{ objectFit: 'cover', borderRadius: 12 }}
              />
              <div className="cart-page-item-body">
                <div className="cart-page-item-name">{item.name}</div>
                <div className="cart-page-item-price-unit">₹{item.price} per bowl</div>
                <div className="cart-page-item-footer">
                  <div className="qty-control">
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      aria-label="Decrease quantity"
                    >−</button>
                    <span className="qty-count">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      aria-label="Increase quantity"
                    >+</button>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div className="cart-page-item-subtotal">₹{item.price * item.quantity}</div>
                    <button
                      id={`remove-${item.id}`}
                      className="btn btn-danger btn-sm"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 24 }}>
          <Link href="/">
            <button className="btn btn-outline">← Continue Shopping</button>
          </Link>
        </div>
      </div>

      {/* Right: Bill Summary */}
      <BillSummary showCheckout />
    </div>
  );
}
