'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';

interface CartSidebarProps {
  onClose: () => void;
}

export default function CartSidebar({ onClose }: CartSidebarProps) {
  const { cartItems, updateQuantity, removeFromCart, itemCount, subtotal, tax, total } = useCart();

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <div className="cart-sidebar" role="dialog" aria-label="Shopping cart">
        <div className="cart-sidebar-header">
          <h2 className="cart-sidebar-title">
            🛒 Your Cart
            {itemCount > 0 && (
              <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--color-text-secondary)', marginLeft: 8 }}>
                ({itemCount} {itemCount === 1 ? 'item' : 'items'})
              </span>
            )}
          </h2>
          <button className="close-btn" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty">
            <div className="cart-empty-icon">🍽️</div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontSize: 18 }}>Your cart is empty</h3>
            <p>Add your favourite Misal to get started!</p>
            <button className="btn btn-primary" onClick={onClose}>Browse Menu</button>
          </div>
        ) : (
          <>
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={72}
                    height={72}
                    className="cart-item-img"
                    style={{ objectFit: 'cover', borderRadius: 8 }}
                  />
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-price">₹{item.price} each</div>
                    <div className="cart-item-controls">
                      <div className="qty-control">
                        <button
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          aria-label="Decrease"
                        >−</button>
                        <span className="qty-count">{item.quantity}</span>
                        <button
                          className="qty-btn"
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          aria-label="Increase"
                        >+</button>
                      </div>
                      <span className="cart-item-total">₹{item.price * item.quantity}</span>
                    </div>
                  </div>
                  <button
                    className="btn btn-ghost btn-icon"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.name}`}
                    style={{ fontSize: 16, color: 'var(--color-danger)', flexShrink: 0 }}
                  >
                    🗑
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-sidebar-footer">
              <div className="cart-bill-row">
                <span>Subtotal</span><span>₹{subtotal}</span>
              </div>
              <div className="cart-bill-row">
                <span>GST (5%)</span><span>₹{tax}</span>
              </div>
              <div className="cart-bill-row total">
                <span>Total</span><span>₹{total}</span>
              </div>
              <Link href="/cart" onClick={onClose}>
                <button className="btn btn-outline" style={{ width: '100%' }}>View Full Cart</button>
              </Link>
              <Link href="/checkout" onClick={onClose}>
                <button id="proceed-checkout-btn" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                  Proceed to Checkout →
                </button>
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}
