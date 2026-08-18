import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Package, ShoppingCart, Users, ClipboardList,
  Settings, FileText, Image, Boxes, LogOut, ChevronRight
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const navItems = [
  { path: '/admin', icon: LayoutDashboard, label: 'داشبورد', exact: true },
  { path: '/admin/products', icon: Package, label: 'محصولات' },
  { path: '/admin/orders', icon: ShoppingCart, label: 'سفارشات' },
  { path: '/admin/users', icon: Users, label: 'کاربران' },
  { path: '/admin/inventory', icon: Boxes, label: 'موجودی' },
  { path: '/admin/uploads', icon: Image, label: 'آپلود تصاویر' },
  { path: '/admin/logs', icon: ClipboardList, label: 'گزارش فعالیت‌ها' },
  { path: '/admin/settings', icon: Settings, label: 'تنظیمات' },
];

function AdminSidebar() {
  const location = useLocation();
  const { user, logout } = useAuth();

  const isActive = (path, exact) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar__brand">
        <Link to="/admin" className="admin-sidebar__logo">
          <span className="admin-sidebar__logo-mark">E</span>
          <span>سنگ احسان</span>
        </Link>
      </div>
      <nav className="admin-sidebar__nav">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`admin-sidebar__link ${isActive(item.path, item.exact) ? 'is-active' : ''}`}
          >
            <item.icon size={18} />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="admin-sidebar__footer">
        <div className="admin-sidebar__user">
          <div className="admin-sidebar__avatar">
            {user?.fullName?.charAt(0) || 'A'}
          </div>
          <div className="admin-sidebar__user-info">
            <span className="admin-sidebar__user-name">{user?.fullName || 'ادمین'}</span>
            <span className="admin-sidebar__user-role">{user?.role || ''}</span>
          </div>
        </div>
        <button className="admin-sidebar__logout" onClick={logout} title="خروج">
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
