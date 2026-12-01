import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Save, ArrowRight, X, Upload, Image as ImageIcon } from 'lucide-react';
import { getProduct, createProduct, updateProduct, uploadFile } from '../services/adminApi';

const emptyProduct = {
  name: '', englishName: '', arabicName: '', slug: '',
  category: '', englishCategory: '', arabicCategory: '',
  stoneType: '', englishStoneType: '', arabicStoneType: '',
  color: '', englishColor: '', arabicColor: '',
  origin: '', englishOrigin: '', arabicOrigin: '',
  dimensions: '', englishDimensions: '', arabicDimensions: '',
  thickness: '', englishThickness: '', arabicThickness: '',
  finishType: [], englishFinishType: [], arabicFinishType: [],
  applications: [], englishApplications: [], arabicApplications: [],
  description: '', englishDescription: '', arabicDescription: '',
  technicalSpecs: '', englishTechnicalSpecs: '', arabicTechnicalSpecs: '',
  stockStatus: 'in-stock', priceStatus: 'contact',
  price: '', discountPrice: '', stockQuantity: '', lowStockThreshold: '5',
  unit: 'm2', mainImage: '', images: [], galleryImages: [],
  isFeatured: false, isActive: true,
};

function AdminProductFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;
  const [form, setForm] = useState(emptyProduct);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      getProduct(id).then((data) => {
        setForm({ ...emptyProduct, ...data });
      }).catch(() => setError('محصول پیدا نشد.')).finally(() => setLoading(false));
    }
  }, [id, isEdit]);

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function updateArrayField(field, value) {
    if (typeof value === 'string') {
      setForm((prev) => ({ ...prev, [field]: value.split(',').map((s) => s.trim()).filter(Boolean) }));
    }
  }

  async function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploading(true);
      const result = await uploadFile(file);
      setForm((prev) => ({ ...prev, mainImage: result.url, images: [...prev.images, result.url] }));
    } catch {
      setError('خطا در آپلود تصویر.');
    } finally {
      setUploading(false);
    }
  }

  function removeImage(url) {
    setForm((prev) => ({
      ...prev,
      images: prev.images.filter((img) => img !== url),
      mainImage: prev.mainImage === url ? '' : prev.mainImage,
    }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name) {
      setError('نام محصول الزامی است.');
      return;
    }
    try {
      setError('');
      setSaving(true);
      const payload = {
        ...form,
        price: form.price ? Number(form.price) : null,
        discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
        stockQuantity: form.stockQuantity ? Number(form.stockQuantity) : null,
        lowStockThreshold: form.lowStockThreshold ? Number(form.lowStockThreshold) : null,
        galleryImages: form.images,
      };
      if (isEdit) {
        await updateProduct(id, payload);
      } else {
        await createProduct(payload);
      }
      navigate('/admin/products');
    } catch (err) {
      setError(err.response?.data?.message || 'خطا در ذخیره محصول.');
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <div className="admin-loading">در حال بارگذاری...</div>;

  return (
    <div>
      <div className="admin-page-header">
        <h1>{isEdit ? 'ویرایش محصول' : 'افزودن محصول جدید'}</h1>
        <button className="button button--secondary" onClick={() => navigate('/admin/products')} style={{ fontSize: '0.83rem' }}>
          بازگشت
        </button>
      </div>

      {error && <div className="admin-error">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="admin-form-card" style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: '0.95rem', marginBottom: 16 }}>اطلاعات پایه</h3>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label>نام فارسی *</label>
              <input value={form.name} onChange={(e) => update('name', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>نام انگلیسی</label>
              <input dir="ltr" value={form.englishName} onChange={(e) => update('englishName', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>نام عربی</label>
              <input value={form.arabicName} onChange={(e) => update('arabicName', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>اسلاگ</label>
              <input dir="ltr" value={form.slug} onChange={(e) => update('slug', e.target.value)} placeholder="auto-generated" />
            </div>
            <div className="admin-form-group">
              <label>دسته‌بندی</label>
              <input value={form.category} onChange={(e) => update('category', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>نوع سنگ</label>
              <input value={form.stoneType} onChange={(e) => update('stoneType', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>رنگ</label>
              <input value={form.color} onChange={(e) => update('color', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>مبدا</label>
              <input value={form.origin} onChange={(e) => update('origin', e.target.value)} />
            </div>
          </div>
        </div>

        <div className="admin-form-card" style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: '0.95rem', marginBottom: 16 }}>مشخصات فنی</h3>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label>ابعاد</label>
              <input value={form.dimensions} onChange={(e) => update('dimensions', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>ضخامت</label>
              <input value={form.thickness} onChange={(e) => update('thickness', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>واحد</label>
              <select value={form.unit} onChange={(e) => update('unit', e.target.value)}>
                <option value="m2">متر مربع</option>
                <option value="slab">اسلب</option>
                <option value="piece">عدد</option>
              </select>
            </div>
            <div className="admin-form-group">
              <label>نوع فرآوری (با کاما جدا کنید)</label>
              <input value={Array.isArray(form.finishType) ? form.finishType.join(', ') : ''} onChange={(e) => updateArrayField('finishType', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>کاربردها (با کاما جدا کنید)</label>
              <input value={Array.isArray(form.applications) ? form.applications.join(', ') : ''} onChange={(e) => updateArrayField('applications', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>مشخصات فنی</label>
              <textarea value={form.technicalSpecs} onChange={(e) => update('technicalSpecs', e.target.value)} rows={3} />
            </div>
          </div>
        </div>

        <div className="admin-form-card" style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: '0.95rem', marginBottom: 16 }}>توضیحات</h3>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label>توضیحات فارسی</label>
              <textarea value={form.description} onChange={(e) => update('description', e.target.value)} rows={3} />
            </div>
            <div className="admin-form-group">
              <label>توضیحات انگلیسی</label>
              <textarea dir="ltr" value={form.englishDescription} onChange={(e) => update('englishDescription', e.target.value)} rows={3} />
            </div>
            <div className="admin-form-group">
              <label>توضیحات عربی</label>
              <textarea value={form.arabicDescription} onChange={(e) => update('arabicDescription', e.target.value)} rows={3} />
            </div>
          </div>
        </div>

        <div className="admin-form-card" style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: '0.95rem', marginBottom: 16 }}>تصاویر</h3>
          <div className="admin-image-uploader">
            {form.images.map((url) => (
              <div key={url} className="admin-image-uploader__preview">
                <img src={url} alt="" />
                <button type="button" className="admin-image-uploader__remove" onClick={() => removeImage(url)}>
                  <X size={12} />
                </button>
              </div>
            ))}
            <label className="admin-image-uploader__add">
              <input type="file" accept="image/*" onChange={handleImageUpload} disabled={uploading} />
              <Upload size={20} />
              <span>{uploading ? 'آپلود...' : 'آپلود'}</span>
            </label>
          </div>
          <div className="admin-form-group" style={{ marginTop: 12 }}>
            <label>آدرس تصویر اصلی</label>
            <input dir="ltr" value={form.mainImage} onChange={(e) => update('mainImage', e.target.value)} placeholder="/images/stones/example.svg" />
          </div>
        </div>

        <div className="admin-form-card" style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: '0.95rem', marginBottom: 16 }}>قیمت و موجودی</h3>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label>قیمت (تومان)</label>
              <input type="number" value={form.price} onChange={(e) => update('price', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>قیمت تخفیفی</label>
              <input type="number" value={form.discountPrice} onChange={(e) => update('discountPrice', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>موجودی</label>
              <input type="number" value={form.stockQuantity} onChange={(e) => update('stockQuantity', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>حداقل موجودی هشدار</label>
              <input type="number" value={form.lowStockThreshold} onChange={(e) => update('lowStockThreshold', e.target.value)} />
            </div>
            <div className="admin-form-group">
              <label>وضعیت موجودی</label>
              <select value={form.stockStatus} onChange={(e) => update('stockStatus', e.target.value)}>
                <option value="in-stock">موجود</option>
                <option value="out-of-stock">ناموجود</option>
              </select>
            </div>
            <div className="admin-form-group">
              <label>نوع قیمت</label>
              <select value={form.priceStatus} onChange={(e) => update('priceStatus', e.target.value)}>
                <option value="contact">تماسی</option>
                <option value="fixed">ثابت</option>
              </select>
            </div>
          </div>
        </div>

        <div className="admin-form-card" style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: '0.95rem', marginBottom: 16 }}>تنظیمات نمایش</h3>
          <div className="admin-form-grid">
            <div className="admin-form-group">
              <label>
                <input type="checkbox" checked={form.isFeatured} onChange={(e) => update('isFeatured', e.target.checked)} style={{ marginRight: 8 }} />
                محصول ویژه
              </label>
            </div>
            <div className="admin-form-group">
              <label>
                <input type="checkbox" checked={form.isActive} onChange={(e) => update('isActive', e.target.checked)} style={{ marginRight: 8 }} />
                محصول فعال
              </label>
            </div>
          </div>
        </div>

        <div className="admin-form-actions">
          <button type="submit" className="button button--primary" disabled={saving}>
            <Save size={16} />
            {saving ? 'در حال ذخیره...' : 'ذخیره محصول'}
          </button>
          <button type="button" className="button button--secondary" onClick={() => navigate('/admin/products')}>
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
}

export default AdminProductFormPage;
