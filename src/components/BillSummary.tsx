'use client';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function BillSummary({ showCheckout = true, useCheckoutItems = false }: { showCheckout?: boolean; useCheckoutItems?: boolean }) {
  const {
    cartItems, subtotal, tax, total, itemCount,
    checkoutItems, checkoutSubtotal, checkoutTax, checkoutTotal, checkoutItemCount,
    isDirectCheckout,
  } = useCart();

  // When used on the checkout page, show checkout items (which may be a direct order)
  const items = useCheckoutItems ? checkoutItems : cartItems;
  const displaySubtotal = useCheckoutItems ? checkoutSubtotal : subtotal;
  const displayTax = useCheckoutItems ? checkoutTax : tax;
  const displayTotal = useCheckoutItems ? checkoutTotal : total;
  const displayCount = useCheckoutItems ? checkoutItemCount : itemCount;

  return (
    <div className="bill-summary">
      <h2 className="bill-summary-title">
        Bill Summary
        {useCheckoutItems && isDirectCheckout && (
          <span style={{ fontSize: 11, fontWeight: 600, background: 'rgba(232,130,42,0.12)', color: 'var(--color-saffron)', padding: '3px 8px', borderRadius: 'var(--radius-full)', marginLeft: 10, verticalAlign: 'middle' }}>
            ⚡ Quick Order
          </span>
        )}
      </h2>

      {items.map((item) => (
        <div key={item.id} className="bill-row">
          <span>
            {item.name} <span style={{ color: 'var(--color-text-muted)', fontSize: 13 }}>x{item.quantity}</span>
          </span>
          <span style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>₹{item.price * item.quantity}</span>
        </div>
      ))}

      <div className="bill-row" style={{ marginTop: 8 }}>
        <span>Subtotal ({displayCount} {displayCount === 1 ? 'item' : 'items'})</span>
        <span style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>₹{displaySubtotal}</span>
      </div>
      <div className="bill-row">
        <span>GST (5%)</span>
        <span style={{ color: 'var(--color-text-primary)', fontWeight: 600 }}>₹{displayTax}</span>
      </div>
      <div className="bill-row">
        <span>Delivery</span>
        <span style={{ color: 'var(--color-success)', fontWeight: 600 }}>FREE</span>
      </div>

      <div className="bill-row grand-total">
        <span>Total Amount</span>
        <span>₹{displayTotal}</span>
      </div>

      <p className="bill-tax-note">* All prices inclusive of GST as applicable</p>

      {showCheckout && (
        <Link href="/checkout">
          <button id="bill-checkout-btn" className="btn btn-primary btn-lg" style={{ width: '100%', marginTop: 8 }}>
            Proceed to Checkout →
          </button>
        </Link>
      )}
    </div>
  );
}
