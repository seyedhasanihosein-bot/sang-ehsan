import { useEffect, useState } from 'react';
import { Search, AlertTriangle, Package, RefreshCw } from 'lucide-react';
import { getProducts } from '../services/adminApi';

const ADJUST_REASONS = [
  { value: 'increase', label: 'افزایش موجودی' },
  { value: 'decrease', label: 'کاهش موجودی' },
  { value: 'correction', label: 'اصلاح' },
  { value: 'reserved', label: 'رزرو سفارش' },
  { value: 'returned', label: 'مرجوعی' },
];

function AdminInventoryPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [adjusting, setAdjusting] = useState(null);
  const [adjustForm, setAdjustForm] = useState({ quantity: 0, reason: 'increase' });
  const [error, setError] = useState('');

  useEffect(() => { loadProducts(); }, []);

  async function loadProducts() {
    try {
      const data = await getProducts();
      setProducts(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }

  function openAdjust(product) {
    setAdjusting(product);
    setAdjustForm({ quantity: 0, reason: 'increase' });
    setError('');
    setShowModal(true);
  }

  async function handleAdjust() {
    if (!adjustForm.quantity || adjustForm.quantity === 0) {
      setError('مقدار تغییر را وارد کنید.');
      return;
    }
    try {
      setError('');
      const { adjustStock } = await import('../services/adminApi');
      await adjustStock(adjusting.id, {
        quantity: Number(adjustForm.quantity),
        reason: adjustForm.reason,
      });
      setShowModal(false);
      loadProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'خطا در ثبت تغییر موجودی.');
    }
  }

  const filtered = products.filter((p) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (p.name || '').includes(q) || (p.englishName || '').toLowerCase().includes(q);
  });

  const lowStock = filtered.filter((p) => {
    const qty = p.stockQuantity != null ? Number(p.stockQuantity) : null;
    const thresh = p.lowStockThreshold != null ? Number(p.lowStockThreshold) : 5;
    return qty != null && qty <= thresh;
  });

  const normalStock = filtered.filter((p) => !lowStock.includes(p));

  if (loading) return <div className="admin-loading">در حال بارگذاری...</div>;

  return (
    <div>
      <div className="admin-page-header">
        <h1>مدیریت موجودی</h1>
        <button className="button button--secondary" onClick={loadProducts} style={{ fontSize: '0.83rem', padding: '0 14px', minHeight: '38px' }}>
          <RefreshCw size={16} /> به‌روزرسانی
        </button>
      </div>

      <div className="admin-table-wrapper" style={{ marginBottom: 24 }}>
        <div className="admin-table-toolbar">
          <div className="admin-table-toolbar__search">
            <Search size={16} />
            <input
              placeholder="جستجوی محصول..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            {filtered.length} محصول · {lowStock.length} موجودی کم
          </span>
        </div>

        {lowStock.length > 0 && (
          <>
            <h3 style={{ fontSize: '0.9rem', margin: '16px 0 10px', color: 'var(--color-danger)' }}>
              <AlertTriangle size={16} style={{ verticalAlign: 'middle', marginInlineEnd: 6 }} />
              هشدار موجودی کم
            </h3>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>محصول</th>
                  <th>موجودی</th>
                  <th>حداقل هشدار</th>
                  <th>وضعیت</th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody>
                {lowStock.map((product) => (
                  <tr key={product.id}>
                    <td><strong>{product.name}</strong></td>
                    <td style={{ color: 'var(--color-danger)', fontWeight: 700 }}>{product.stockQuantity ?? '—'}</td>
                    <td>{product.lowStockThreshold ?? 5}</td>
                    <td><span className="admin-badge admin-badge--inactive">موجودی کم</span></td>
                    <td>
                      <button className="button button--primary" onClick={() => openAdjust(product)} style={{ fontSize: '0.78rem', padding: '4px 12px' }}>
                        تنظیم موجودی
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        <h3 style={{ fontSize: '0.9rem', margin: '24px 0 10px' }}>
          <Package size={16} style={{ verticalAlign: 'middle', marginInlineEnd: 6 }} />
          همه محصولات
        </h3>

        {normalStock.length === 0 && lowStock.length === 0 ? (
          <div className="admin-empty-state"><p>محصولی یافت نشد.</p></div>
        ) : (
          normalStock.length > 0 && (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>محصول</th>
                  <th>موجودی</th>
                  <th>حداقل هشدار</th>
                  <th>واحد</th>
                  <th>وضعیت</th>
                  <th>عملیات</th>
                </tr>
              </thead>
              <tbody>
                {normalStock.map((product) => (
                  <tr key={product.id}>
                    <td><strong>{product.name}</strong></td>
                    <td>{product.stockQuantity ?? '—'}</td>
                    <td>{product.lowStockThreshold ?? 5}</td>
                    <td>{product.unit || 'm2'}</td>
                    <td><span className="admin-badge admin-badge--active">موجود</span></td>
                    <td>
                      <button className="button button--secondary" onClick={() => openAdjust(product)} style={{ fontSize: '0.78rem', padding: '4px 12px' }}>
                        تنظیم موجودی
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        )}
      </div>

      {showModal && (
        <div className="admin-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h2>تنظیم موجودی</h2>
            <p style={{ color: 'var(--color-text-muted)', marginBottom: 16, fontSize: '0.85rem' }}>
              محصول: <strong>{adjusting?.name}</strong> · موجودی فعلی: <strong>{adjusting?.stockQuantity ?? 0}</strong>
            </p>
            {error && <div className="admin-error">{error}</div>}
            <div className="admin-form-grid">
              <div className="admin-form-group">
                <label>مقدار تغییر</label>
                <input
                  type="number"
                  value={adjustForm.quantity}
                  onChange={(e) => setAdjustForm((p) => ({ ...p, quantity: e.target.value }))}
                  placeholder="مثال: +10 یا -5"
                />
              </div>
              <div className="admin-form-group">
                <label>علت</label>
                <select
                  value={adjustForm.reason}
                  onChange={(e) => setAdjustForm((p) => ({ ...p, reason: e.target.value }))}
                >
                  {ADJUST_REASONS.map((r) => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="admin-modal__actions" style={{ marginTop: 20 }}>
              <button className="button button--secondary" onClick={() => setShowModal(false)}>انصراف</button>
              <button className="button button--primary" onClick={handleAdjust}>
                ثبت تغییر
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminInventoryPage;
