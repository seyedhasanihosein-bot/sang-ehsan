import { useEffect, useState } from 'react';
import { Search, Eye } from 'lucide-react';
import { getOrders, updateOrderStatus } from '../services/adminApi';

const STATUSES = ['pending', 'contacted', 'priced', 'confirmed', 'cancelled', 'completed'];

function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [expandedId, setExpandedId] = useState('');

  useEffect(() => {
    getOrders().then((data) => setOrders(Array.isArray(data) ? data : [])).finally(() => setLoading(false));
  }, []);

  async function changeStatus(orderId, status) {
    try {
      const updated = await updateOrderStatus(orderId, status);
      setOrders((prev) => prev.map((o) => (o.id === orderId ? updated : o)));
    } catch {}
  }

  const filtered = orders.filter((o) => {
    if (filter && o.status !== filter) return false;
    if (search) {
      const q = search.toLowerCase();
      return (o.customer?.fullName || '').includes(q) || (o.customer?.phone || '').includes(q);
    }
    return true;
  });

  return (
    <div>
      <div className="admin-page-header">
        <h1>مدیریت سفارشات</h1>
      </div>

      <div className="admin-table-wrapper">
        <div className="admin-table-toolbar">
          <div className="admin-table-toolbar__search">
            <Search size={16} />
            <input placeholder="جستجو..." value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{ padding: '6px 12px', border: '1px solid var(--color-border)', borderRadius: 6, background: 'var(--color-surface)', color: 'var(--color-text)', fontSize: '0.83rem' }}>
            <option value="">همه وضعیت‌ها</option>
            {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>{filtered.length} سفارش</span>
        </div>

        {loading ? (
          <div className="admin-loading">در حال بارگذاری...</div>
        ) : filtered.length === 0 ? (
          <div className="admin-empty-state"><p>سفارشی یافت نشد.</p></div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>مشتری</th>
                <th>تلفن</th>
                <th>شهر</th>
                <th>محصولات</th>
                <th>تاریخ</th>
                <th>وضعیت</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((order) => (
                <tr key={order.id}>
                  <td><strong>{order.customer?.fullName}</strong></td>
                  <td dir="ltr" style={{ textAlign: 'left' }}>{order.customer?.phone}</td>
                  <td>{order.customer?.city}</td>
                  <td>{order.items?.length || 0} محصول</td>
                  <td>{new Date(order.createdAt).toLocaleDateString('fa-IR')}</td>
                  <td>
                    <select
                      value={order.status}
                      onChange={(e) => changeStatus(order.id, e.target.value)}
                      className={`admin-badge admin-badge--${order.status}`}
                      style={{ border: 'none', cursor: 'pointer', fontSize: '0.72rem', padding: '3px 8px' }}
                    >
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>
                    <button className="icon-button" onClick={() => setExpandedId(expandedId === order.id ? '' : order.id)}>
                      <Eye size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {expandedId && (
        <div className="admin-modal-overlay" onClick={() => setExpandedId('')}>
          <div className="admin-modal" style={{ maxWidth: 600 }} onClick={(e) => e.stopPropagation()}>
            <h2>جزئیات سفارش</h2>
            {(() => {
              const order = orders.find((o) => o.id === expandedId);
              if (!order) return null;
              return (
                <div>
                  <div className="admin-order-detail__meta">
                    <div><dt>نام مشتری</dt><dd>{order.customer?.fullName}</dd></div>
                    <div><dt>تلفن</dt><dd dir="ltr">{order.customer?.phone}</dd></div>
                    <div><dt>شهر</dt><dd>{order.customer?.city}</dd></div>
                    <div><dt>تاریخ</dt><dd>{new Date(order.createdAt).toLocaleDateString('fa-IR')}</dd></div>
                    <div><dt>وضعیت</dt><dd><span className={`admin-badge admin-badge--${order.status}`}>{order.status}</span></dd></div>
                  </div>
                  <h4 style={{ fontSize: '0.85rem', marginBottom: 8 }}>محصولات</h4>
                  {order.items?.map((item, i) => (
                    <div key={i} className="admin-order-detail__item">
                      <span>{item.name} × {item.quantity}</span>
                      <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                        {item.dimensions && `${item.dimensions} · `}{item.thickness && `${item.thickness} · `}{item.finishType}
                      </span>
                    </div>
                  ))}
                  {order.message && <p style={{ marginTop: 12, color: 'var(--color-text-muted)', fontSize: '0.85rem' }}>{order.message}</p>}
                </div>
              );
            })()}
            <div className="admin-modal__actions" style={{ marginTop: 16 }}>
              <button className="button button--secondary" onClick={() => setExpandedId('')}>بستن</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminOrdersPage;
