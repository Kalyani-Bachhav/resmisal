'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useMenu } from '@/context/MenuContext';
import ItemTable from '@/components/admin/ItemTable';
import ItemForm from '@/components/admin/ItemForm';

export default function AdminPage() {
  const router = useRouter();
  const { items, loading } = useMenu();
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [activeSection, setActiveSection] = useState('menu');

  useEffect(() => {
    const isAdmin = localStorage.getItem('misall-admin') === 'true';
    if (!isAdmin) {
      router.push('/admin/login');
    } else {
      setAuthed(true);
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('misall-admin');
    router.push('/admin/login');
  };

  if (authed === null || loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', flexDirection: 'column', gap: 16 }}>
        <div style={{ fontSize: 40, animation: 'pulse 1s ease infinite' }}>🌶️</div>
        <p style={{ color: 'var(--color-text-secondary)' }}>Loading admin panel…</p>
      </div>
    );
  }

  const availableCount = items.filter((i) => i.isAvailable).length;
  const categories = [...new Set(items.map((i) => i.category))].length;
  const avgPrice = items.length > 0 ? Math.round(items.reduce((s, i) => s + i.price, 0) / items.length) : 0;

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-logo">
          🌶️ MisAll Admin
          <span>Management Panel</span>
        </div>

        <nav>
          <div className="admin-nav-items">
            <button
              id="admin-nav-menu"
              className={`admin-nav-link${activeSection === 'menu' ? ' active' : ''}`}
              onClick={() => setActiveSection('menu')}
              style={{ width: '100%', textAlign: 'left' }}
            >
              🍽️ Menu Items
            </button>
          </div>
        </nav>

        <div style={{ marginTop: 'auto', paddingTop: 24, borderTop: '1px solid var(--color-border)', marginTop: 40 }}>
          <button
            id="admin-logout-btn"
            className="admin-nav-link"
            onClick={handleLogout}
            style={{ width: '100%', textAlign: 'left', color: 'var(--color-danger)' }}
          >
            🚪 Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <div className="admin-page-header">
          <div>
            <h1 className="admin-page-title">Menu Management</h1>
            <p className="admin-page-subtitle">
              Add, edit, or remove Misal items. Changes are reflected instantly on the customer menu.
            </p>
          </div>
          <button
            id="add-misal-btn"
            className="btn btn-primary"
            onClick={() => setShowAddForm(true)}
          >
            ➕ Add New Misal
          </button>
        </div>

        {/* Stats */}
        <div className="admin-stats">
          <div className="stat-card">
            <div className="stat-card-icon">🍽️</div>
            <div>
              <div className="stat-card-value">{items.length}</div>
              <div className="stat-card-label">Total Items</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-card-icon">✅</div>
            <div>
              <div className="stat-card-value">{availableCount}</div>
              <div className="stat-card-label">Available Now</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-card-icon">🗂️</div>
            <div>
              <div className="stat-card-value">{categories}</div>
              <div className="stat-card-label">Categories</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-card-icon">💰</div>
            <div>
              <div className="stat-card-value">₹{avgPrice}</div>
              <div className="stat-card-label">Avg. Price</div>
            </div>
          </div>
        </div>

        {/* Table */}
        <ItemTable />
      </main>

      {/* Add Form Modal */}
      {showAddForm && <ItemForm onClose={() => setShowAddForm(false)} />}
    </div>
  );
}
