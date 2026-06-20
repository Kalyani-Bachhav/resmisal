'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import CartSidebar from './CartSidebar';

export default function Navbar() {
  const { itemCount } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const pathname = usePathname();

  const isAdmin = pathname.startsWith('/admin');

  return (
    <>
      <nav className="navbar">
        <div className="navbar-inner">
          <Link href="/" className="navbar-logo">
            <div className="navbar-logo-icon">🌶️</div>
            <span className="navbar-logo-text">
              Mis<span>All</span>
            </span>
          </Link>

          {!isAdmin && (
            <div className="navbar-nav">
              <Link
                href="/"
                className={`nav-link${pathname === '/' ? ' active' : ''}`}
              >
                🍽️ Menu
              </Link>
              <Link href="/admin" className="nav-link">
                ⚙️ Admin
              </Link>
              <button
                id="open-cart-btn"
                className="nav-cart-btn"
                onClick={() => setCartOpen(true)}
              >
                🛒 Cart
                {itemCount > 0 && (
                  <span className="cart-badge" key={itemCount}>{itemCount}</span>
                )}
              </button>
            </div>
          )}

          {isAdmin && (
            <div className="navbar-nav">
              <Link href="/" className="nav-link">
                ← Back to Menu
              </Link>
            </div>
          )}
        </div>
      </nav>

      {cartOpen && <CartSidebar onClose={() => setCartOpen(false)} />}
    </>
  );
}
