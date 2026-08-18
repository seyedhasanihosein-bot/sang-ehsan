import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingCart, Users, Clock, CheckCircle2, AlertTriangle, Plus, Boxes } from 'lucide-react';
import { getDashboard } from '../services/adminApi';

function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboard()
      .then(setData)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="admin-loading">در حال بارگذاری...</div>;
  if (!data) return <div className="admin-error">خطا در بارگذاری داشبورد.</div>;

  const { stats, recentOrders, recentProducts } = data;

  const statCards = [
    { label: 'کل محصولات', value: stats.totalProducts, icon: Package, color: 'var(--color-accent)' },
    { label: 'محصولات فعال', value: stats.activeProducts, icon: CheckCircle2, color: 'var(--color-success)' },
    { label: 'کل سفارشات', value: stats.totalOrders, icon: ShoppingCart, color: 'var(--color-accent)' },
    { label: 'سفارشات در انتظار', value: stats.pendingOrders, icon: Clock, color: 'var(--color-warning)' },
    { label: 'سفارشات تکمیل شده', value: stats.completedOrders, icon: CheckCircle2, color: 'var(--color-success)' },
    { label: 'موجودی کم', value: stats.lowStock, icon: AlertTriangle, color: 'var(--color-danger)' },
    { label: 'کاربران', value: stats.totalUsers, icon: Users, color: 'var(--color-accent)' },
  ];

  return (
    <div>
      <div className="admin-page-header">
        <h1>داشبورد مدیریت</h1>
        <div className="admin-page-header__actions">
          <Link to="/admin/products/new" className="button button--primary" style={{ fontSize: '0.83rem', padding: '0 14px', minHeight: '38px' }}>
            <Plus size={16} /> محصول جدید
          </Link>
        </div>
      </div>

      <div className="admin-stats-grid">
        {statCards.map((card) => (
          <div key={card.label} className="admin-stat-card">
            <card.icon size={20} className="admin-stat-card__icon" style={{ color: card.color }} />
            <span className="admin-stat-card__value">{card.value}</span>
            <span className="admin-stat-card__label">{card.label}</span>
          </div>
        ))}
      </div>

      <div className="admin-dashboard-grid">
        <div className="admin-dashboard-section">
          <h3>سفارشات اخیر</h3>
          {recentOrders.length === 0 ? (
            <p className="admin-empty-state" style={{ padding: '20px 0' }}>سفارشی ثبت نشده است.</p>
          ) : (
            recentOrders.map((order) => (
              <div key={order.id} className="admin-dashboard-item">
                <div>
                  <strong>{order.customer?.fullName}</strong>
                  <span style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem', marginRight: 8 }}>
                    {order.items?.length || 0} محصول
                  </span>
                </div>
                <span className={`admin-badge admin-badge--${order.status}`}>
                  {order.status}
                </span>
              </div>
            ))
          )}
          <Link to="/admin/orders" className="admin-quick-action" style={{ marginTop: 12 }}>
            مشاهده همه سفارشات
          </Link>
        </div>

        <div className="admin-dashboard-section">
          <h3>آخرین تغییرات محصولات</h3>
          {recentProducts.length === 0 ? (
            <p className="admin-empty-state" style={{ padding: '20px 0' }}>محصولی ثبت نشده است.</p>
          ) : (
            recentProducts.map((product) => (
              <div key={product.id} className="admin-dashboard-item">
                <span>{product.name}</span>
                <span className={`admin-badge ${product.isActive !== false ? 'admin-badge--active' : 'admin-badge--inactive'}`}>
                  {product.isActive !== false ? 'فعال' : 'غیرفعال'}
                </span>
              </div>
            ))
          )}
          <Link to="/admin/products" className="admin-quick-action" style={{ marginTop: 12 }}>
            مشاهده همه محصولات
          </Link>
        </div>
      </div>

      <div className="admin-quick-actions" style={{ marginTop: 20 }}>
        <Link to="/admin/products/new" className="admin-quick-action"><Plus size={16} /> افزودن محصول</Link>
        <Link to="/admin/orders" className="admin-quick-action"><ShoppingCart size={16} /> مدیریت سفارشات</Link>
        <Link to="/admin/uploads" className="admin-quick-action"><Boxes size={16} /> آپلود تصاویر</Link>
        <Link to="/admin/settings" className="admin-quick-action"><Boxes size={16} /> تنظیمات</Link>
      </div>
    </div>
  );
}

export default AdminDashboardPage;
