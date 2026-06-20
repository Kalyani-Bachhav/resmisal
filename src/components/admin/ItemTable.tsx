'use client';
import Image from 'next/image';
import { useState } from 'react';
import { MenuItem } from '@/lib/menuStore';
import { useMenu } from '@/context/MenuContext';
import ItemForm from './ItemForm';

export default function ItemTable() {
  const { items, deleteItem } = useMenu();
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const handleDelete = async (id: string) => {
    setDeleting(id);
    await deleteItem(id);
    setDeleting(null);
    setConfirmDelete(null);
  };

  return (
    <>
      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Item</th>
              <th>Price</th>
              <th>Spice</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: 40 }}>
                  No menu items yet. Add your first Misal!
                </td>
              </tr>
            )}
            {items.map((item) => (
              <tr key={item.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={52}
                      height={52}
                      className="admin-item-img"
                      style={{ objectFit: 'cover', borderRadius: 8 }}
                    />
                    <div>
                      <div className="admin-item-name">{item.name}</div>
                      <div className="admin-item-category">{item.category}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--color-saffron)' }}>
                    ₹{item.price}
                  </span>
                </td>
                <td>
                  <div style={{ display: 'flex', gap: 3 }}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <div
                        key={i}
                        style={{
                          width: 8, height: 8, borderRadius: '50%',
                          background: i < item.spiceLevel ? 'var(--color-ember)' : 'var(--color-bg-input)',
                          boxShadow: i < item.spiceLevel ? '0 0 4px rgba(220,38,38,0.5)' : 'none',
                        }}
                      />
                    ))}
                  </div>
                </td>
                <td>
                  <span className={`available-badge ${item.isAvailable ? 'yes' : 'no'}`}>
                    <span className="available-dot" />
                    {item.isAvailable ? 'Available' : 'Unavailable'}
                  </span>
                </td>
                <td>
                  <div className="table-actions" style={{ justifyContent: 'flex-end' }}>
                    <button
                      id={`edit-item-${item.id}`}
                      className="btn btn-outline btn-sm"
                      onClick={() => setEditItem(item)}
                    >
                      ✏️ Edit
                    </button>
                    {confirmDelete === item.id ? (
                      <>
                        <button
                          id={`confirm-delete-${item.id}`}
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(item.id)}
                          disabled={deleting === item.id}
                        >
                          {deleting === item.id ? '…' : 'Confirm'}
                        </button>
                        <button
                          className="btn btn-ghost btn-sm"
                          onClick={() => setConfirmDelete(null)}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <button
                        id={`delete-item-${item.id}`}
                        className="btn btn-danger btn-sm"
                        onClick={() => setConfirmDelete(item.id)}
                      >
                        🗑 Delete
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editItem && (
        <ItemForm item={editItem} onClose={() => setEditItem(null)} />
      )}
    </>
  );
}
