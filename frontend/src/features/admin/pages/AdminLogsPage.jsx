import { useEffect, useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { getLogs } from '../services/adminApi';

const ACTION_LABELS = {
  login: 'ورود',
  logout: 'خروج',
  create_product: 'ایجاد محصول',
  update_product: 'ویرایش محصول',
  delete_product: 'حذف محصول',
  upload_image: 'آپلود تصویر',
  update_order_status: 'تغییر وضعیت سفارش',
  adjust_stock: 'تنظیم موجودی',
  update_user: 'تغییر کاربر',
  update_settings: 'تغییر تنظیمات',
};

const ENTITY_LABELS = {
  product: 'محصول',
  order: 'سفارش',
  user: 'کاربر',
  image: 'تصویر',
  inventory: 'موجودی',
  settings: 'تنظیمات',
};

function AdminLogsPage() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ action: '', entity: '', search: '' });

  useEffect(() => {
    loadLogs();
  }, []);

  async function loadLogs(params = {}) {
    setLoading(true);
    try {
      const data = await getLogs({ limit: 200, ...params });
      setLogs(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }

  function handleFilterChange(key, value) {
    const next = { ...filters, [key]: value };
    setFilters(next);
    const params = {};
    if (next.action) params.action = next.action;
    if (next.entity) params.entity = next.entity;
    loadLogs(params);
  }

  const filtered = logs.filter((log) => {
    if (!filters.search) return true;
    const q = filters.search.toLowerCase();
    return (log.adminName || '').toLowerCase().includes(q) ||
      (log.action || '').toLowerCase().includes(q) ||
      (log.entity || '').toLowerCase().includes(q);
  });

  const uniqueActions = [...new Set(logs.map((l) => l.action).filter(Boolean))];

  if (loading) return <div className="admin-loading">در حال بارگذاری...</div>;

  return (
    <div>
      <div className="admin-page-header">
        <h1>گزارش فعالیت‌ها</h1>
      </div>

      <div className="admin-logs-filter" style={{ marginBottom: 16 }}>
        <div style={{ position: 'relative', flex: '1 1 220px' }}>
          <Search size={14} style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', right: 10, color: 'var(--color-text-muted)' }} />
          <input
            placeholder="جستجو..."
            value={filters.search}
            onChange={(e) => setFilters((p) => ({ ...p, search: e.target.value }))}
            style={{ paddingRight: 32, width: '100%' }}
          />
        </div>
        <select
          value={filters.action}
          onChange={(e) => handleFilterChange('action', e.target.value)}
        >
          <option value="">همه اقدامات</option>
          {uniqueActions.map((a) => (
            <option key={a} value={a}>{ACTION_LABELS[a] || a}</option>
          ))}
        </select>
        <select
          value={filters.entity}
          onChange={(e) => handleFilterChange('entity', e.target.value)}
        >
          <option value="">همه موجودیت‌ها</option>
          {Object.entries(ENTITY_LABELS).map(([k, v]) => (
            <option key={k} value={k}>{v}</option>
          ))}
        </select>
      </div>

      <div className="admin-table-wrapper">
        {filtered.length === 0 ? (
          <div className="admin-empty-state"><p>فعالیتی ثبت نشده است.</p></div>
        ) : (
          <table className="admin-logs-table">
            <thead>
              <tr>
                <th>زمان</th>
                <th>کاربر</th>
                <th>اقدام</th>
                <th>موجودیت</th>
                <th>جزئیات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((log) => (
                <tr key={log.id}>
                  <td style={{ whiteSpace: 'nowrap', fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    {new Date(log.timestamp).toLocaleString('fa-IR')}
                  </td>
                  <td>
                    <strong style={{ fontSize: '0.85rem' }}>{log.adminName}</strong>
                    <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>{log.adminEmail}</div>
                  </td>
                  <td>
                    <span className="admin-badge admin-badge--active" style={{ fontSize: '0.72rem' }}>
                      {ACTION_LABELS[log.action] || log.action}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                    {ENTITY_LABELS[log.entity] || log.entity || '—'}
                  </td>
                  <td style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', maxWidth: 200, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {log.details ? JSON.stringify(log.details) : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminLogsPage;
