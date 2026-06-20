'use client';
import { useState } from 'react';
import { MenuItem } from '@/lib/menuStore';
import { useMenu } from '@/context/MenuContext';

interface ItemFormProps {
  item?: MenuItem;
  onClose: () => void;
}

const CATEGORIES = ['Classic', 'Spicy', 'Street Style', 'Mild', 'Special'];
const BADGES = ['', 'Bestseller', 'Fiery Hot', 'Street Style', "Chef's Special", 'Mild & Fresh', 'New'];

const emptyForm = {
  name: '',
  description: '',
  price: '',
  spiceLevel: '3',
  category: 'Special',
  image: '',
  isAvailable: true,
  isVeg: true,
  badge: '',
};

export default function ItemForm({ item, onClose }: ItemFormProps) {
  const { addItem, updateItem } = useMenu();
  const isEdit = !!item;

  const [form, setForm] = useState({
    name: item?.name ?? emptyForm.name,
    description: item?.description ?? emptyForm.description,
    price: item ? String(item.price) : emptyForm.price,
    spiceLevel: item ? String(item.spiceLevel) : emptyForm.spiceLevel,
    category: item?.category ?? emptyForm.category,
    image: item?.image ?? emptyForm.image,
    isAvailable: item?.isAvailable ?? true,
    isVeg: item?.isVeg ?? true,
    badge: item?.badge ?? emptyForm.badge,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setForm((prev) => ({ ...prev, [name]: val }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.description.trim() || !form.price) {
      setError('Name, description, and price are required.');
      return;
    }
    if (isNaN(Number(form.price)) || Number(form.price) <= 0) {
      setError('Price must be a positive number.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        spiceLevel: Number(form.spiceLevel),
        image: form.image || '/tarri_misal.png',
      };
      if (isEdit && item) {
        await updateItem(item.id, payload);
      } else {
        await addItem(payload as Omit<MenuItem, 'id'>);
      }
      onClose();
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-labelledby="item-form-title">
        <div className="modal-header">
          <h2 className="modal-title" id="item-form-title">
            {isEdit ? '✏️ Edit Misal Item' : '➕ Add New Misal'}
          </h2>
          <button className="close-btn" onClick={onClose} aria-label="Close">✕</button>
        </div>

        {error && (
          <div className="login-error" style={{ marginBottom: 16 }}>{error}</div>
        )}

        <form onSubmit={handleSubmit} id="item-form">
          <div className="form-group">
            <label className="form-label" htmlFor="item-name">Misal Name *</label>
            <input
              id="item-name"
              name="name"
              className="form-input"
              placeholder="e.g. Nagpuri Misal"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="item-desc">Description *</label>
            <textarea
              id="item-desc"
              name="description"
              className="form-input"
              placeholder="Describe the flavours, ingredients, and experience…"
              value={form.description}
              onChange={handleChange}
              rows={4}
              style={{ resize: 'vertical' }}
              required
            />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="item-price">Price (₹) *</label>
              <input
                id="item-price"
                name="price"
                type="number"
                min="1"
                className="form-input"
                placeholder="e.g. 150"
                value={form.price}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="item-category">Category</label>
              <select
                id="item-category"
                name="category"
                className="form-input"
                value={form.category}
                onChange={handleChange}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label className="form-label" htmlFor="item-spice">Spice Level (1–5)</label>
              <select
                id="item-spice"
                name="spiceLevel"
                className="form-input"
                value={form.spiceLevel}
                onChange={handleChange}
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? '🌶️ Mild' : n === 2 ? '🌶️🌶️ Medium-mild' : n === 3 ? '🌶️🌶️🌶️ Medium' : n === 4 ? '🌶️🌶️🌶️🌶️ Hot' : '🌶️🌶️🌶️🌶️🌶️ Extra Hot'}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="item-badge">Badge Label</label>
              <select
                id="item-badge"
                name="badge"
                className="form-input"
                value={form.badge}
                onChange={handleChange}
              >
                {BADGES.map((b) => (
                  <option key={b} value={b}>{b || '(none)'}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="item-image">Image URL</label>
            <input
              id="item-image"
              name="image"
              className="form-input"
              placeholder="/custom_misal.png or https://…"
              value={form.image}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'flex', gap: 32, marginBottom: 24 }}>
            <label className="toggle-wrap" style={{ cursor: 'pointer', gap: 12 }}>
              <div className="toggle">
                <input
                  type="checkbox"
                  id="item-available"
                  name="isAvailable"
                  checked={form.isAvailable}
                  onChange={handleChange}
                />
                <div className="toggle-track" />
                <div className="toggle-thumb" />
              </div>
              <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--color-text-secondary)' }}>Available</span>
            </label>
            <label className="toggle-wrap" style={{ cursor: 'pointer', gap: 12 }}>
              <div className="toggle">
                <input
                  type="checkbox"
                  id="item-veg"
                  name="isVeg"
                  checked={form.isVeg}
                  onChange={handleChange}
                />
                <div className="toggle-track" />
                <div className="toggle-thumb" />
              </div>
              <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--color-text-secondary)' }}>Vegetarian</span>
            </label>
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onClose}
              style={{ flex: 1 }}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              id="item-form-submit"
              className="btn btn-primary btn-lg"
              style={{ flex: 2 }}
              disabled={loading}
            >
              {loading ? 'Saving…' : isEdit ? 'Save Changes' : 'Add Misal Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
