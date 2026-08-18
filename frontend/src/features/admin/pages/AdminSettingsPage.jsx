import { useEffect, useState } from 'react';
import { Save, Plus, X, Globe, Phone, MapPin, Share2, Image as ImageIcon } from 'lucide-react';
import { getSettings, updateSettings } from '../services/adminApi';

function AdminSettingsPage() {
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    getSettings()
      .then((data) => setSettings(data))
      .catch(() => setMessage('خطا در بارگذاری تنظیمات.'))
      .finally(() => setLoading(false));
  }, []);

  function updateField(section, field, value) {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  }

  function updateNested(section, field, subfield, value) {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: {
          ...prev[section][field],
          [subfield]: value,
        },
      },
    }));
  }

  async function handleSave(section) {
    try {
      setSaving(true);
      setMessage('');
      await updateSettings({ [section]: settings[section] });
      setMessage('تنظیمات با موفقیت ذخیره شد.');
    } catch {
      setMessage('خطا در ذخیره تنظیمات.');
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(''), 3000);
    }
  }

  if (loading) return <div className="admin-loading">در حال بارگذاری...</div>;
  if (!settings) return <div className="admin-error">خطا در بارگذاری تنظیمات.</div>;

  return (
    <div>
      <div className="admin-page-header">
        <h1>تنظیمات سایت</h1>
      </div>

      {message && (
        <div className={`admin-error ${message.includes('موفقیت') ? '' : ''}`} style={{ background: message.includes('موفقیت') ? 'color-mix(in srgb, var(--color-success) 15%, transparent)' : undefined, color: message.includes('موفقیت') ? 'var(--color-success)' : undefined, borderColor: message.includes('موفقیت') ? 'var(--color-success)' : undefined }}>
          {message}
        </div>
      )}

      {/* Hero Section */}
      <div className="admin-settings-section">
        <h3><Globe size={18} style={{ verticalAlign: 'middle', marginInlineEnd: 6 }} />بخش اصلی (Hero)</h3>
        <div className="admin-form-grid">
          <div className="admin-form-group">
            <label>عنوان اصلی</label>
            <input value={settings.hero?.title || ''} onChange={(e) => updateField('hero', 'title', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>زیرعنوان</label>
            <input value={settings.hero?.subtitle || ''} onChange={(e) => updateField('hero', 'subtitle', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>متن کوتاه (Kicker)</label>
            <input value={settings.hero?.kicker || ''} onChange={(e) => updateField('hero', 'kicker', e.target.value)} />
          </div>
        </div>
        <button className="button button--primary" onClick={() => handleSave('hero')} disabled={saving} style={{ marginTop: 16, fontSize: '0.83rem' }}>
          <Save size={16} /> ذخیره
        </button>
      </div>

      {/* Contact Info */}
      <div className="admin-settings-section">
        <h3><Phone size={18} style={{ verticalAlign: 'middle', marginInlineEnd: 6 }} />اطلاعات تماس</h3>
        <div className="admin-form-grid">
          <div className="admin-form-group">
            <label>تلفن</label>
            <input dir="ltr" value={settings.contact?.phone || ''} onChange={(e) => updateField('contact', 'phone', e.target.value)} />
          </div>
          <div className="admin-form-group">
            <label>ایمیل</label>
            <input dir="ltr" value={settings.contact?.email || ''} onChange={(e) => updateField('contact', 'email', e.target.value)} />
          </div>
          <div className="admin-form-group" style={{ gridColumn: 'span 2' }}>
            <label>آدرس</label>
            <input value={settings.contact?.address || ''} onChange={(e) => updateField('contact', 'address', e.target.value)} />
          </div>
        </div>
        <button className="button button--primary" onClick={() => handleSave('contact')} disabled={saving} style={{ marginTop: 16, fontSize: '0.83rem' }}>
          <Save size={16} /> ذخیره
        </button>
      </div>

      {/* Social Links */}
      <div className="admin-settings-section">
        <h3><Share2 size={18} style={{ verticalAlign: 'middle', marginInlineEnd: 6 }} />شبکه‌های اجتماعی</h3>
        <div className="admin-form-grid">
          <div className="admin-form-group">
            <label>اینستاگرام</label>
            <input dir="ltr" value={settings.socialLinks?.instagram || ''} onChange={(e) => updateField('socialLinks', 'instagram', e.target.value)} placeholder="https://instagram.com/..." />
          </div>
          <div className="admin-form-group">
            <label>تلگرام</label>
            <input dir="ltr" value={settings.socialLinks?.telegram || ''} onChange={(e) => updateField('socialLinks', 'telegram', e.target.value)} placeholder="https://t.me/..." />
          </div>
          <div className="admin-form-group">
            <label>واتساپ</label>
            <input dir="ltr" value={settings.socialLinks?.whatsapp || ''} onChange={(e) => updateField('socialLinks', 'whatsapp', e.target.value)} placeholder="شماره تلفن" />
          </div>
        </div>
        <button className="button button--primary" onClick={() => handleSave('socialLinks')} disabled={saving} style={{ marginTop: 16, fontSize: '0.83rem' }}>
          <Save size={16} /> ذخیره
        </button>
      </div>

      {/* Featured Products */}
      <div className="admin-settings-section">
        <h3><ImageIcon size={18} style={{ verticalAlign: 'middle', marginInlineEnd: 6 }} />محصولات ویژه</h3>
        <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: 12 }}>
          شناسه (ID) محصولات ویژه را وارد کنید. هر شناسه در یک خط.
        </p>
        <textarea
          rows={3}
          dir="ltr"
          value={Array.isArray(settings.featuredProductIds) ? settings.featuredProductIds.join('\n') : ''}
          onChange={(e) => setSettings((prev) => ({ ...prev, featuredProductIds: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean) }))}
          style={{ fontFamily: 'monospace', fontSize: '0.83rem' }}
        />
        <button className="button button--primary" onClick={() => handleSave('featuredProductIds')} disabled={saving} style={{ marginTop: 16, fontSize: '0.83rem' }}>
          <Save size={16} /> ذخیره
        </button>
      </div>
    </div>
  );
}

export default AdminSettingsPage;
