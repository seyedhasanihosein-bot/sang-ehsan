import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit, Trash2, Eye, Package } from 'lucide-react';
import { getProducts, deleteProduct } from '../services/adminApi';

function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [statusFilter, setStatusFilter] = useState('all');
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      setLoading(true);
      const data = await getProducts();
      setProducts(Array.isArray(data) ? data : []);
      setLoadError(false);
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!deleteId) return;
    try {
      await deleteProduct(deleteId);
      setProducts((prev) => prev.filter((p) => p.id !== deleteId));
      setDeleteId(null);
    } catch {}
  }

  const filtered = products.filter((p) => {
    const matchesSearch = !search || [p.name, p.englishName, p.arabicName, p.category, p.englishCategory]
      .some((value) => value?.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'all' ||
      (statusFilter === 'active' ? p.isActive !== false :
        statusFilter === 'inactive' ? p.isActive === false : p.stockStatus === statusFilter);
    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <div className="admin-page-header">
        <h1>مدیریت محصولات</h1>
        <Link to="/admin/products/new" className="button button--primary" style={{ fontSize: '0.83rem', padding: '0 14px', minHeight: '38px' }}>
          <Plus size={16} /> افزودن محصول
        </Link>
      </div>

      <div className="admin-table-wrapper">
        <div className="admin-table-toolbar">
          <div className="admin-table-toolbar__search">
            <Search size={16} />
            <input
              placeholder="جستجوی محصول..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select aria-label="فیلتر وضعیت محصولات" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="all">همه وضعیت‌ها</option>
            <option value="active">فعال</option>
            <option value="inactive">غیرفعال</option>
            <option value="in-stock">موجود</option>
            <option value="out-of-stock">ناموجود</option>
          </select>
          <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
            {filtered.length} محصول
          </span>
        </div>

        {loading ? (
          <div className="admin-loading">در حال بارگذاری...</div>
        ) : loadError ? (
          <div className="admin-empty-state">
            <p>دریافت محصولات ناموفق بود.</p>
            <button className="button button--secondary" onClick={loadProducts}>تلاش دوباره</button>
          </div>
        ) : filtered.length === 0 ? (
          <div className="admin-empty-state">
            <Package size={40} className="admin-empty-state__icon" />
            <p>محصولی یافت نشد.</p>
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>تصویر</th>
                <th>نام</th>
                <th>دسته‌بندی</th>
                <th>نوع سنگ</th>
                <th>وضعیت</th>
                <th>ویژه</th>
                <th>قیمت</th>
                <th>موجودی</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((product) => (
                <tr key={product.id}>
                  <td>
                    <img
                      src={product.mainImage || product.image || '/images/stones/placeholder-stone.svg'}
                      alt=""
                      style={{ width: 44, height: 44, borderRadius: 4, objectFit: 'cover' }}
                    />
                  </td>
                  <td>
                    <strong style={{ fontSize: '0.85rem' }}>{product.name}</strong>
                    <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>{product.englishName}</div>
                  </td>
                  <td>{product.category}</td>
                  <td>{product.stoneType}</td>
                  <td>
                    <span className={`admin-badge ${product.isActive !== false ? 'admin-badge--active' : 'admin-badge--inactive'}`}>
                      {product.isActive !== false ? 'فعال' : 'غیرفعال'}
                    </span>
                  </td>
                  <td>
                    {product.isFeatured ? <span className="admin-badge admin-badge--active">ویژه</span> : '—'}
                  </td>
                  <td>{product.priceStatus === 'fixed' && Number.isFinite(Number(product.price))
                    ? `${new Intl.NumberFormat('fa-IR').format(Number(product.discountPrice || product.price))} تومان`
                    : 'استعلامی'}</td>
                  <td>{product.stockQuantity == null ? '—' : new Intl.NumberFormat('fa-IR').format(Number(product.stockQuantity))}</td>
                  <td>
                    <div className="admin-table__actions">
                      <Link to={`/products/${product.slug}`} className="icon-button" title="مشاهده" target="_blank">
                        <Eye size={15} />
                      </Link>
                      <Link to={`/admin/products/${product.id}/edit`} className="icon-button" title="ویرایش">
                        <Edit size={15} />
                      </Link>
                      <button className="icon-button icon-button--danger" onClick={() => setDeleteId(product.id)} title="حذف">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {deleteId && (
        <div className="admin-modal-overlay" onClick={() => setDeleteId(null)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <h2>حذف محصول</h2>
            <p>آیا از حذف این محصول اطمینان دارید؟ این عملیات قابل بازگشت نیست.</p>
            <div className="admin-modal__actions">
              <button className="button button--secondary" onClick={() => setDeleteId(null)}>انصراف</button>
              <button className="button button--primary" style={{ background: 'var(--color-danger)', borderColor: 'var(--color-danger)' }} onClick={handleDelete}>
                حذف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminProductsPage;
