import { Menu } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../../../app/providers/I18nProvider';
import LanguageSelector from '../../../components/layout/LanguageSelector';
import ThemeToggle from '../../../components/layout/ThemeToggle';

function AdminTopbar({ onMenuClick, sidebarOpen = false }) {
  const { user, logout } = useAuth();
  const { t } = useLanguage();

  return (
    <header className="admin-topbar">
      <button className="admin-topbar__menu-btn" aria-label={t('admin.sidebar.menu')} aria-expanded={sidebarOpen} onClick={onMenuClick}>
        <Menu size={20} />
      </button>
      <div className="admin-topbar__right">
        <ThemeToggle />
        <LanguageSelector />
        <span className="admin-topbar__greeting">
          {user?.fullName} {t('admin.sidebar.welcome')}
        </span>
        <button className="admin-topbar__logout-btn" onClick={logout}>
          {t('admin.sidebar.logout')}
        </button>
      </div>
    </header>
  );
}

export default AdminTopbar;
