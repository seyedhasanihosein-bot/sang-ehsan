import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminTopbar from './AdminTopbar';
import { useLanguage } from '../../../app/providers/I18nProvider';
import './admin.css';

function AdminLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { t } = useLanguage();
  return (
    <div className="admin-layout">
      {isSidebarOpen && <button className="admin-sidebar-backdrop" aria-label={t('admin.sidebar.menu')} onClick={() => setIsSidebarOpen(false)} />}
      <AdminSidebar isOpen={isSidebarOpen} />
      <div className="admin-main">
        <AdminTopbar onMenuClick={() => setIsSidebarOpen((open) => !open)} sidebarOpen={isSidebarOpen} />
        <main className="admin-content" onClick={() => isSidebarOpen && setIsSidebarOpen(false)}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default AdminLayout;
