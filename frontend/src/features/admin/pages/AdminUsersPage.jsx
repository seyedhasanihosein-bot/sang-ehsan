import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { getUsers, createUser, updateUser, deleteUser } from '../services/adminApi';

function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [form, setForm] = useState({ email: '', password: '', fullName: '', role: 'admin', isActive: true });
  const [error, setError] = useState('');
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => { loadUsers(); }, []);

  async function loadUsers() {
    try {
      const data = await getUsers();
      setUsers(Array.isArray(data) ? data : []);
    } finally { setLoading(false); }
  }

  function openNew() {
    setEditUser(null);
    setForm({ email: '', password: '', fullName: '', role: 'admin', isActive: true });
    setError('');
    setShowModal(true);
  }

  function openEdit(user) {
    setEditUser(user);
    setForm({ email: user.email, password: '', fullName: user.fullName, role: user.role, isActive: user.isActive });
    setError('');
    setShowModal(true);
  }

  async function handleSave() {
    if (!form.fullName || (!editUser && !form.password) || (!editUser && !form.email)) {
      setError('فیلدهای الزامی را تکمیل کنید.');
      return;
    }
    try {
      if (editUser) {
        const payload = { fullName: form.fullName, role: form.role, isActive: form.isActive };
        if (form.password) payload.password = form.password;
        await updateUser(editUser.id, payload);
      } else {
        await createUser(form);
      }
      setShowModal(false);
      loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'خطا در ذخیره کاربر.');
    }
  }

  async function handleDelete() {
    if (!deleteId) return;
    try {
      await deleteUser(deleteId);
      setDeleteId(null);
      loadUsers();
    } catch (err) {
      setError(err.response?.data?.message || 'خطا در حذف کاربر.');
    }
  }

  if (loading) return <div className="admin-loading">در حال بارگذاری...</div>;

  return (
    <div>
      <div className="admin-page-header">
        <h1>مدیریت کاربران</h1>
        <button className="button button--primary" onClick={openNew} style={{ fontSize: '0.83rem', padding: '0 14px', minHeight: '38px' }}>
          <Plus size={16} /> افزودن کاربر
        </button>
      </div>

      <div className="admin-table-wrapper">
        {users.length === 0 ? (
          <div className="admin-empty-state"><p>کاربری یافت نشد.</p></div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>نام</th>
                <th>ایمیل</th>
                <th>نقش</th>
                <th>وضعیت</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td><strong>{user.fullName}</strong></td>
                  <td dir="ltr" style={{ textAlign: 'left' }}>{user.email}</td>
                  <td><span className={`admin-badge admin-badge--${user.role}`}>{user.role}</span></td>
                  <td><span className={`admin-badge ${user.isActive ? 'admin-badge--active' : 'admin-badge--inactive'}`}>{user.isActive ? 'فعال' : 'غیرفعال'}</span></td>
                  <td>
                    <div className="admin-table__actions">
                      <button className="icon-button" onClick={() => openEdit(user)}><Edit size={15} /></button>
                      <button className="icon-button icon-button--danger" onClick={() => setDeleteId(user.id)}><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showModal && (
        <div className="admin-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editUser ? 'ویرایش کاربر' : 'افزودن کاربر جدید'}</h2>
            {error && <div className="admin-error">{error}</div>}
            <div className="admin-form-grid" style={{ marginTop: 16 }}>
              <div className="admin-form-group">
                <label>نام کامل *</label>
                <input value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} />
              </div>
              <div className="admin-form-group">
                <label>ایمیل {!editUser && '*'}</label>
                <input dir="ltr" value={form.email} onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))} disabled={!!editUser} />
              </div>
              <div className="admin-form-group">
                <label>رمز عبور {!editUser && '*'}</label>
                <input type="password" dir="ltr" value={form.password} onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))} placeholder={editUser ? 'خالی = بدون تغییر' : ''} />
              </div>
              <div className="admin-form-group">
                <label>نقش</label>
                <select value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))}>
                  <option value="super_admin">مدیر ارشد</option>
                  <option value="admin">مدیر</option>
                  <option value="inventory_manager">مدیر موجودی</option>
                  <option value="sales_manager">مدیر فروش</option>
                </select>
              </div>
              <div className="admin-form-group">
                <label>
                  <input type="checkbox" checked={form.isActive} onChange={(e) => setForm((p) => ({ ...p, isActive: e.target.checked }))} style={{ marginRight: 8 }} />
                  فعال
                </label>
              </div>
            </div>
            <div className="admin-modal__actions" style={{ marginTop: 20 }}>
              <button className="button button--secondary" onClick={() => setShowModal(false)}>انصراف</button>
              <button className="button button--primary" onClick={handleSave}>ذخیره</button>
            </div>
          </div>
        </div>
      )}

      {deleteId && (
        <div className="admin-modal-overlay" onClick={() => setDeleteId(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h2>حذف کاربر</h2>
            <p>آیا از حذف این کاربر اطمینان دارید؟</p>
            <div className="admin-modal__actions">
              <button className="button button--secondary" onClick={() => setDeleteId(null)}>انصراف</button>
              <button className="button button--primary" style={{ background: 'var(--color-danger)', borderColor: 'var(--color-danger)' }} onClick={handleDelete}>حذف</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminUsersPage;
