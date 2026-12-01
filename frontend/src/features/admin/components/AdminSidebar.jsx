import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Package, ShoppingCart, Users, ClipboardList,
  Settings, FileText, Image, Boxes, LogOut, ChevronRight
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../../../app/providers/I18nProvider';

const navItems = [
  { path: '/admin', icon: LayoutDashboard, label: 'dashboard', exact: true },
  { path: '/admin/products', icon: Package, label: 'products' },
  { path: '/admin/orders', icon: ShoppingCart, label: 'orders' },
  { path: '/admin/users', icon: Users, label: 'users' },
  { path: '/admin/inventory', icon: Boxes, label: 'inventory' },
  { path: '/admin/uploads', icon: Image, label: 'uploads' },
  { path: '/admin/logs', icon: ClipboardList, label: 'logs' },
  { path: '/admin/settings', icon: Settings, label: 'settings' },
];

function AdminSidebar({ isOpen = false }) {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  const isActive = (path, exact) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  return (
    <aside className={`admin-sidebar${isOpen ? ' is-open' : ''}`}>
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
            <span>{t(`admin.sidebar.${item.label}`)}</span>
          </Link>
        ))}
      </nav>
      <div className="admin-sidebar__footer">
        <div className="admin-sidebar__user">
          <div className="admin-sidebar__avatar">
            {user?.fullName?.charAt(0) || 'A'}
          </div>
          <div className="admin-sidebar__user-info">
            <span className="admin-sidebar__user-name">{user?.fullName || t('admin.sidebar.admin')}</span>
            <span className="admin-sidebar__user-role">{user?.role || ''}</span>
          </div>
        </div>
        <button className="admin-sidebar__logout" onClick={logout} title={t('admin.sidebar.logout')} aria-label={t('admin.sidebar.logout')}>
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
}

export default AdminSidebar;
