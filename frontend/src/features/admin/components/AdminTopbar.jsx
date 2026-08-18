import { Menu, Bell } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

function AdminTopbar() {
  const { user, logout } = useAuth();

  return (
    <header className="admin-topbar">
      <button className="admin-topbar__menu-btn" aria-label="منو">
        <Menu size={20} />
      </button>
      <div className="admin-topbar__right">
        <span className="admin-topbar__greeting">
          {user?.fullName} خوش آمدید
        </span>
        <button className="admin-topbar__logout-btn" onClick={logout}>
          خروج
        </button>
      </div>
    </header>
  );
}

export default AdminTopbar;
