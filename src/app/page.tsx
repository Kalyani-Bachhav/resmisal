'use client';
import { useState } from 'react';
import { useMenu } from '@/context/MenuContext';
import MisalCard from '@/components/MisalCard';

const FILTERS = ['All', 'Classic', 'Spicy', 'Street Style', 'Mild', 'Special'];

export default function HomePage() {
  const { items, loading } = useMenu();
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All'
    ? items
    : items.filter((item) => item.category === activeFilter);

  return (
    <>
      {/* Hero */}
      <section className="hero">
        <div className="hero-eyebrow">🌶️ Maharashtra's Finest Since 1985</div>
        <h1 className="hero-title">
          The Art of<br />
          <span>Authentic Misal</span>
        </h1>
        <p className="hero-subtitle">
          From fiery Kolhapuri to the mild Nashik — every bowl tells a story of tradition,
          spice, and soul. Crafted fresh, served hot.
        </p>
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-num">5+</span>
            <span className="hero-stat-label">Misal Varieties</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-num">40+</span>
            <span className="hero-stat-label">Years of Legacy</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-num">100%</span>
            <span className="hero-stat-label">Pure Vegetarian</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-num">⭐ 4.9</span>
            <span className="hero-stat-label">Customer Rating</span>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Our Misal Menu</h2>
          <p className="section-subtitle">
            Each Misal is crafted with fresh sprouts, house-ground masalas, and generations of know-how.
          </p>
        </div>

        {/* Filters */}
        <div className="filter-bar">
          {FILTERS.map((f) => (
            <button
              key={f}
              id={`filter-${f.toLowerCase().replace(/\s+/g, '-')}`}
              className={`filter-chip${activeFilter === f ? ' active' : ''}`}
              onClick={() => setActiveFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-grid">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="skeleton skeleton-card" />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--color-text-muted)' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🍽️</div>
            <p>No Misal found in this category.</p>
          </div>
        ) : (
          <div className="menu-grid">
            {filtered.map((item) => (
              <MisalCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
