'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import BillSummary from '@/components/BillSummary';

type PaymentMethod = 'cash' | 'upi' | 'card';

function generateOrderId() {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `MSL-${ts}-${rand}`;
}

/** Simulates sending an SMS/email notification */
async function sendConfirmationNotification(opts: {
  name: string;
  phone: string;
  email: string;
  orderId: string;
  total: number;
  items: number;
}) {
  // In production: call a real SMS/email API here (e.g. Twilio, SendGrid, etc.)
  // For now we simulate a network request
  await new Promise((res) => setTimeout(res, 800));

  const smsText =
    `Hi ${opts.name}! ✅ Your MisAll order #${opts.orderId} has been placed.\n` +
    `${opts.items} bowl(s) | Total: ₹${opts.total}\n` +
    `Estimated delivery: 25–35 mins. Thank you! 🌶️`;

  const emailSubject = `Your MisAll Order Confirmed – ${opts.orderId}`;
  const emailBody =
    `Dear ${opts.name},\n\nYour order has been successfully placed!\n\n` +
    `Order ID: ${opts.orderId}\nItems: ${opts.items} bowl(s)\nTotal Paid: ₹${opts.total}\n` +
    `Estimated Delivery: 25–35 minutes\n\nThank you for choosing MisAll! 🌶️\n\nWarm regards,\nTeam MisAll`;

  return { smsText, emailSubject, emailBody };
}

export default function CheckoutPage() {
  const {
    checkoutItems, checkoutTotal, checkoutItemCount,
    isDirectCheckout, clearCheckout, clearDirectOrder,
  } = useCart();
  const [step, setStep] = useState<'form' | 'confirming' | 'done'>('form');
  const [orderId, setOrderId] = useState('');
  const [payMethod, setPayMethod] = useState<PaymentMethod>('cash');
  const [notifPreview, setNotifPreview] = useState<{ smsText: string; emailSubject: string; emailBody: string } | null>(null);
  const [sentChannels, setSentChannels] = useState<string[]>([]);
  const [finalTotal, setFinalTotal] = useState(0);
  const [finalCount, setFinalCount] = useState(0);
  const [form, setForm] = useState({
    name: '', phone: '', email: '', address: '', city: '', pincode: '',
    upiId: '', cardNumber: '', cardExpiry: '', cardCvv: '', cardName: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (checkoutItemCount === 0 && step === 'form') {
    return (
      <div style={{ minHeight: 'calc(100vh - var(--navbar-height))', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 24, textAlign: 'center', padding: 'var(--space-xl)' }}>
        <div style={{ fontSize: 64, opacity: 0.4 }}>🛒</div>
        <h1 className="font-display" style={{ fontSize: 28 }}>Nothing to checkout</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>Add items to your cart or use <strong>Order Now ⚡</strong> on any Misal!</p>
        <Link href="/"><button className="btn btn-primary">Browse Menu</button></Link>
      </div>
    );
  }

  if (step === 'done') {
    const channels = sentChannels.join(' and ');
    return (
      <div className="confirmation-page">
        <div className="confirmation-card">
          <div className="confirmation-icon">✅</div>
          <h1 className="confirmation-title font-display">Order Placed!</h1>
          <p className="confirmation-subtitle">
            Your delicious Misal is being prepared with love. Get ready to feast! 🌶️
          </p>
          <div className="order-id-box">{orderId}</div>

          {/* Notification sent banner */}
          {sentChannels.length > 0 && (
            <div className="notif-sent-banner">
              <span className="notif-sent-icon">📨</span>
              <div>
                <div className="notif-sent-title">Confirmation Sent!</div>
                <div className="notif-sent-sub">
                  Message delivered to your {channels}
                </div>
              </div>
            </div>
          )}

          <div className="confirmation-details">
            <div className="confirmation-detail-row">
              <span className="confirmation-detail-label">Customer</span>
              <span>{form.name}</span>
            </div>
            <div className="confirmation-detail-row">
              <span className="confirmation-detail-label">Phone</span>
              <span>{form.phone}</span>
            </div>
            {form.email && (
              <div className="confirmation-detail-row">
                <span className="confirmation-detail-label">Email</span>
                <span style={{ maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis' }}>{form.email}</span>
              </div>
            )}
            <div className="confirmation-detail-row">
              <span className="confirmation-detail-label">Delivery Address</span>
              <span style={{ textAlign: 'right', maxWidth: 200 }}>{form.address}, {form.city} – {form.pincode}</span>
            </div>
            <div className="confirmation-detail-row">
              <span className="confirmation-detail-label">Payment</span>
              <span style={{ textTransform: 'capitalize' }}>{payMethod === 'upi' ? 'UPI' : payMethod === 'card' ? 'Card' : 'Cash on Delivery'}</span>
            </div>
            <div className="confirmation-detail-row">
              <span className="confirmation-detail-label">Items</span>
              <span>{finalCount} bowl{finalCount !== 1 ? 's' : ''}</span>
            </div>
            <div className="confirmation-detail-row">
              <span className="confirmation-detail-label">Total Paid</span>
              <span>₹{finalTotal}</span>
            </div>
          </div>

          {/* Message preview toggle */}
          {notifPreview && (
            <details className="msg-preview-wrap">
              <summary className="msg-preview-toggle">📋 View Confirmation Message</summary>
              <div className="msg-preview-tabs">
                <div className="msg-preview-box">
                  <div className="msg-preview-label">📱 SMS Message</div>
                  <div className="msg-preview-body">{notifPreview.smsText}</div>
                </div>
                {form.email && (
                  <div className="msg-preview-box" style={{ marginTop: 12 }}>
                    <div className="msg-preview-label">📧 Email — {notifPreview.emailSubject}</div>
                    <div className="msg-preview-body" style={{ whiteSpace: 'pre-line' }}>{notifPreview.emailBody}</div>
                  </div>
                )}
              </div>
            </details>
          )}

          <p style={{ fontSize: 14, color: 'var(--color-text-muted)', marginBottom: 24 }}>
            Estimated delivery: <strong style={{ color: 'var(--color-saffron)' }}>25–35 minutes</strong>
          </p>
          <Link href="/">
            <button className="btn btn-primary btn-lg" style={{ width: '100%' }}>
              Order More Misal 🌶️
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!/^\d{10}$/.test(form.phone)) newErrors.phone = 'Enter a valid 10-digit phone number';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Enter a valid email address';
    if (!form.address.trim()) newErrors.address = 'Address is required';
    if (!form.city.trim()) newErrors.city = 'City is required';
    if (!/^\d{6}$/.test(form.pincode)) newErrors.pincode = 'Enter valid 6-digit PIN code';
    if (payMethod === 'upi' && !form.upiId.trim()) newErrors.upiId = 'UPI ID is required';
    if (payMethod === 'card') {
      if (!/^\d{16}$/.test(form.cardNumber.replace(/\s/g, ''))) newErrors.cardNumber = 'Enter valid 16-digit card number';
      if (!form.cardExpiry.trim()) newErrors.cardExpiry = 'Expiry required';
      if (!/^\d{3,4}$/.test(form.cardCvv)) newErrors.cardCvv = 'Enter valid CVV';
      if (!form.cardName.trim()) newErrors.cardName = 'Cardholder name required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStep('confirming');

    // Snapshot totals before clearing
    const snapshotTotal = checkoutTotal;
    const snapshotCount = checkoutItemCount;

    // Simulate payment processing
    await new Promise((res) => setTimeout(res, 2000));
    const oid = generateOrderId();
    setOrderId(oid);
    setFinalTotal(snapshotTotal);
    setFinalCount(snapshotCount);

    // Send confirmation notification (simulated)
    const preview = await sendConfirmationNotification({
      name: form.name,
      phone: form.phone,
      email: form.email,
      orderId: oid,
      total: snapshotTotal,
      items: snapshotCount,
    });
    setNotifPreview(preview);

    // Determine which channels were "sent"
    const channels: string[] = ['phone number'];
    if (form.email) channels.push('email');
    setSentChannels(channels);

    clearCheckout();
    setStep('done');
  };

  return (
    <div className="checkout-page">
      {/* Left: Form */}
      <div>
        <div className="page-breadcrumb">
          <Link href="/">Menu</Link> <span>/</span> {!isDirectCheckout && <><Link href="/cart">Cart</Link> <span>/</span></>} <span>Checkout</span>
        </div>
        <h1 className="page-h1" style={{ marginBottom: 8 }}>Checkout</h1>
        {isDirectCheckout && (
          <div className="quick-checkout-badge">
            ⚡ Quick Order — Skip the cart, straight to checkout!
            <button className="btn btn-ghost btn-sm" onClick={() => { clearDirectOrder(); }} style={{ marginLeft: 8, fontSize: 12 }}>Cancel</button>
          </div>
        )}

        {step === 'confirming' && (
          <div style={{ textAlign: 'center', padding: '60px 0' }}>
            <div style={{ fontSize: 48, marginBottom: 16, animation: 'pulse 1s ease infinite' }}>💳</div>
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 8 }}>Processing Payment…</h2>
            <p style={{ color: 'var(--color-text-secondary)' }}>Please wait while we confirm your order.</p>
          </div>
        )}

        {step === 'form' && (
          <form id="checkout-form" onSubmit={handleSubmit}>

            {/* ── Step 1: Delivery Details ── */}
            <div className="checkout-form-card" style={{ marginBottom: 24 }}>
              <div className="checkout-section-title">
                <div className="checkout-section-number">1</div>
                Delivery Details
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="checkout-name">Full Name</label>
                <input id="checkout-name" name="name" className="form-input" placeholder="e.g. Rajesh Patil" value={form.name} onChange={handleChange} />
                {errors.name && <p style={{ color: 'var(--color-danger)', fontSize: 12, marginTop: 4 }}>{errors.name}</p>}
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="checkout-phone">
                    Phone Number <span style={{ color: 'var(--color-ember)', fontSize: 11 }}>*required</span>
                  </label>
                  <input id="checkout-phone" name="phone" className="form-input" placeholder="10-digit mobile" value={form.phone} onChange={handleChange} maxLength={10} />
                  {errors.phone && <p style={{ color: 'var(--color-danger)', fontSize: 12, marginTop: 4 }}>{errors.phone}</p>}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="checkout-pincode">PIN Code</label>
                  <input id="checkout-pincode" name="pincode" className="form-input" placeholder="6-digit PIN" value={form.pincode} onChange={handleChange} maxLength={6} />
                  {errors.pincode && <p style={{ color: 'var(--color-danger)', fontSize: 12, marginTop: 4 }}>{errors.pincode}</p>}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="checkout-email">
                  Email Address <span style={{ color: 'var(--color-text-muted)', fontSize: 11 }}>optional — for email confirmation</span>
                </label>
                <input
                  id="checkout-email"
                  name="email"
                  type="email"
                  className="form-input"
                  placeholder="e.g. rajesh@gmail.com"
                  value={form.email}
                  onChange={handleChange}
                />
                {errors.email && <p style={{ color: 'var(--color-danger)', fontSize: 12, marginTop: 4 }}>{errors.email}</p>}
              </div>

              {/* Notification preview */}
              <div className="notif-info-box">
                <span>📨</span>
                <span>
                  Order confirmation will be sent to your <strong>phone number</strong>
                  {form.email ? <> and <strong>email ({form.email})</strong></> : null}.
                </span>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="checkout-address">Delivery Address</label>
                <textarea id="checkout-address" name="address" className="form-input" placeholder="Flat/House No., Street, Landmark" value={form.address} onChange={handleChange} rows={2} style={{ resize: 'none' }} />
                {errors.address && <p style={{ color: 'var(--color-danger)', fontSize: 12, marginTop: 4 }}>{errors.address}</p>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="checkout-city">City</label>
                <input id="checkout-city" name="city" className="form-input" placeholder="e.g. Pune" value={form.city} onChange={handleChange} />
                {errors.city && <p style={{ color: 'var(--color-danger)', fontSize: 12, marginTop: 4 }}>{errors.city}</p>}
              </div>
            </div>

            {/* ── Step 2: Payment Method ── */}
            <div className="checkout-form-card" style={{ marginBottom: 24 }}>
              <div className="checkout-section-title">
                <div className="checkout-section-number">2</div>
                Payment Method
              </div>

              <div className="payment-options">
                {(['cash', 'upi', 'card'] as PaymentMethod[]).map((method) => {
                  const labels = {
                    cash: { icon: '💵', label: 'Cash on Delivery', sub: 'Pay when you receive your order' },
                    upi:  { icon: '📱', label: 'UPI', sub: 'PhonePe, GPay, Paytm, etc.' },
                    card: { icon: '💳', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay accepted' },
                  };
                  return (
                    <label key={method} className={`payment-option${payMethod === method ? ' selected' : ''}`} htmlFor={`pay-${method}`}>
                      <input type="radio" id={`pay-${method}`} name="payment" value={method} checked={payMethod === method} onChange={() => setPayMethod(method)} />
                      <span className="payment-option-icon">{labels[method].icon}</span>
                      <div>
                        <div className="payment-option-label">{labels[method].label}</div>
                        <div className="payment-option-sub">{labels[method].sub}</div>
                      </div>
                      <div className="payment-radio-check" />
                    </label>
                  );
                })}
              </div>

              {payMethod === 'upi' && (
                <div className="card-fields">
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label" htmlFor="checkout-upi">UPI ID</label>
                    <input id="checkout-upi" name="upiId" className="form-input" placeholder="yourname@upi" value={form.upiId} onChange={handleChange} />
                    {errors.upiId && <p style={{ color: 'var(--color-danger)', fontSize: 12, marginTop: 4 }}>{errors.upiId}</p>}
                  </div>
                </div>
              )}

              {payMethod === 'card' && (
                <div className="card-fields">
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label" htmlFor="checkout-cardname">Cardholder Name</label>
                    <input id="checkout-cardname" name="cardName" className="form-input" placeholder="As printed on card" value={form.cardName} onChange={handleChange} />
                    {errors.cardName && <p style={{ color: 'var(--color-danger)', fontSize: 12, marginTop: 4 }}>{errors.cardName}</p>}
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label className="form-label" htmlFor="checkout-cardnum">Card Number</label>
                    <input id="checkout-cardnum" name="cardNumber" className="form-input" placeholder="1234 5678 9012 3456" value={form.cardNumber} onChange={handleChange} maxLength={19} />
                    {errors.cardNumber && <p style={{ color: 'var(--color-danger)', fontSize: 12, marginTop: 4 }}>{errors.cardNumber}</p>}
                  </div>
                  <div className="form-grid">
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="checkout-expiry">Expiry</label>
                      <input id="checkout-expiry" name="cardExpiry" className="form-input" placeholder="MM / YY" value={form.cardExpiry} onChange={handleChange} maxLength={7} />
                      {errors.cardExpiry && <p style={{ color: 'var(--color-danger)', fontSize: 12, marginTop: 4 }}>{errors.cardExpiry}</p>}
                    </div>
                    <div className="form-group" style={{ marginBottom: 0 }}>
                      <label className="form-label" htmlFor="checkout-cvv">CVV</label>
                      <input id="checkout-cvv" name="cardCvv" className="form-input" placeholder="•••" value={form.cardCvv} onChange={handleChange} maxLength={4} type="password" />
                      {errors.cardCvv && <p style={{ color: 'var(--color-danger)', fontSize: 12, marginTop: 4 }}>{errors.cardCvv}</p>}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button id="place-order-btn" type="submit" className="btn btn-success btn-lg" style={{ width: '100%' }}>
              ✅ Place Order — ₹{checkoutTotal}
            </button>
          </form>
        )}
      </div>

      {/* Right: Bill */}
      <BillSummary showCheckout={false} useCheckoutItems />
    </div>
  );
}
