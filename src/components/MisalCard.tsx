'use client';
import Image from 'next/image';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { MenuItem } from '@/lib/menuStore';
import { useCart } from '@/context/CartContext';

interface MisalCardProps {
  item: MenuItem;
}

const BADGE_CLASS: Record<string, string> = {
  'Fiery Hot': 'fiery',
  'Mild & Fresh': 'fresh',
  'Street Style': 'street',
  "Chef's Special": 'special',
};

export default function MisalCard({ item }: MisalCardProps) {
  const { cartItems, addToCart, updateQuantity, buyNow } = useCart();
  const router = useRouter();
  const [adding, setAdding] = useState(false);
  const [showQuickOrder, setShowQuickOrder] = useState(false);
  const [quickQty, setQuickQty] = useState(1);
  const cartItem = cartItems.find((ci) => ci.id === item.id);

  const handleAdd = () => {
    if (!item.isAvailable) return;
    setAdding(true);
    addToCart(item);
    setTimeout(() => setAdding(false), 600);
  };

  const handleBuyNow = () => {
    buyNow(item, quickQty);
    router.push('/checkout');
  };

  const handleOpenQuickOrder = () => {
    setQuickQty(1);
    setShowQuickOrder(true);
  };

  return (
    <>
      <article className="misal-card">
        <div className="misal-card-image">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 360px"
            style={{ objectFit: 'cover' }}
            priority={false}
          />
          {item.badge && (
            <span className={`misal-card-badge ${BADGE_CLASS[item.badge] || ''}`}>
              {item.badge}
            </span>
          )}
          {!item.isAvailable && (
            <div className="unavailable-overlay">CURRENTLY UNAVAILABLE</div>
          )}
        </div>

        <div className="misal-card-body">
          <div className="misal-card-meta">
            <span className="misal-card-category">{item.category}</span>
            <div className="veg-indicator" title="Pure Vegetarian">
              <div className="veg-dot" />
            </div>
          </div>

          <h2 className="misal-card-name">{item.name}</h2>
          <p className="misal-card-desc">{item.description}</p>

          <div className="misal-card-spice">
            <span className="spice-label">Spice</span>
            <div className="spice-dots">
              {Array.from({ length: 5 }).map((_, i) => (
                <div
                  key={i}
                  className={`spice-dot${i < item.spiceLevel ? ' active' : ''}`}
                />
              ))}
            </div>
          </div>

          <div className="misal-card-footer">
            <div className="misal-card-price">
              <sup>₹</sup>{item.price}
            </div>

            {cartItem ? (
              <div className="qty-control">
                <button
                  className="qty-btn"
                  onClick={() => updateQuantity(item.id, cartItem.quantity - 1)}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="qty-count">{cartItem.quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => updateQuantity(item.id, cartItem.quantity + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                id={`order-now-${item.id}`}
                className="btn btn-primary"
                onClick={handleOpenQuickOrder}
                disabled={!item.isAvailable}
              >
                Order Now ⚡
              </button>
            )}
          </div>
        </div>
      </article>

      {/* ── Quick Order Modal ── */}
      {showQuickOrder && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowQuickOrder(false)}>
          <div className="quick-order-modal" role="dialog" aria-label={`Quick order ${item.name}`}>

            {/* Top: Image + Info */}
            <div className="quick-order-header">
              <div className="quick-order-img-wrap">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="400px"
                  style={{ objectFit: 'cover' }}
                />
                {item.badge && (
                  <span className={`misal-card-badge ${BADGE_CLASS[item.badge] || ''}`}>
                    {item.badge}
                  </span>
                )}
              </div>
              <button
                className="close-btn quick-order-close"
                onClick={() => setShowQuickOrder(false)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="quick-order-body">
              <div className="misal-card-meta" style={{ marginBottom: 4 }}>
                <span className="misal-card-category">{item.category}</span>
                <div className="veg-indicator" title="Pure Vegetarian">
                  <div className="veg-dot" />
                </div>
              </div>
              <h2 className="quick-order-name">{item.name}</h2>
              <p className="quick-order-desc">{item.description}</p>

              <div className="misal-card-spice" style={{ marginBottom: 20 }}>
                <span className="spice-label">Spice</span>
                <div className="spice-dots">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className={`spice-dot${i < item.spiceLevel ? ' active' : ''}`} />
                  ))}
                </div>
              </div>

              {/* Quantity picker */}
              <div className="quick-order-qty-section">
                <span className="quick-order-qty-label">How many bowls?</span>
                <div className="quick-order-qty-picker">
                  <button
                    className="quick-qty-btn"
                    onClick={() => setQuickQty(Math.max(1, quickQty - 1))}
                    disabled={quickQty <= 1}
                    aria-label="Decrease"
                  >
                    −
                  </button>
                  <span className="quick-qty-value">{quickQty}</span>
                  <button
                    className="quick-qty-btn"
                    onClick={() => setQuickQty(quickQty + 1)}
                    aria-label="Increase"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Quick preset buttons */}
              <div className="quick-order-presets">
                {[1, 2, 3, 5].map((n) => (
                  <button
                    key={n}
                    className={`quick-preset-chip${quickQty === n ? ' active' : ''}`}
                    onClick={() => setQuickQty(n)}
                  >
                    {n}
                  </button>
                ))}
              </div>

              {/* Price summary */}
              <div className="quick-order-price-box">
                <div className="quick-price-row">
                  <span>{item.name} × {quickQty}</span>
                  <span>₹{item.price * quickQty}</span>
                </div>
                <div className="quick-price-row sub">
                  <span>GST (5%)</span>
                  <span>₹{Math.round(item.price * quickQty * 0.05)}</span>
                </div>
                <div className="quick-price-row total">
                  <span>Total</span>
                  <span>₹{item.price * quickQty + Math.round(item.price * quickQty * 0.05)}</span>
                </div>
              </div>

              {/* Actions */}
              <div className="quick-order-actions">
                <button
                  className="btn btn-outline"
                  onClick={() => {
                    for (let i = 0; i < quickQty; i++) addToCart(item);
                    setShowQuickOrder(false);
                  }}
                  style={{ flex: 1 }}
                >
                  🛒 Add to Cart
                </button>
                <button
                  id={`buy-now-${item.id}`}
                  className="btn btn-primary btn-lg"
                  onClick={handleBuyNow}
                  style={{ flex: 2 }}
                >
                  ⚡ Order Now — ₹{item.price * quickQty + Math.round(item.price * quickQty * 0.05)}
                </button>
              </div>

              <p className="quick-order-hint">
                💡 <strong>Order Now</strong> skips the cart and takes you straight to checkout
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
