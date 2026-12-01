import { useState, useRef } from 'react';
import { Upload, X, CheckCircle2, Image as ImageIcon, Copy } from 'lucide-react';
import { uploadFile } from '../services/adminApi';

function AdminUploadsPage() {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [results, setResults] = useState([]);
  const [copied, setCopied] = useState('');
  const fileInputRef = useRef(null);

  function handleFileSelect(e) {
    const selected = Array.from(e.target.files || []);
    const valid = selected.filter((f) => {
      const ext = f.name.split('.').pop().toLowerCase();
      return ['jpg', 'jpeg', 'png', 'webp'].includes(ext);
    });
    if (valid.length !== selected.length) {
      alert('فقط فایل‌های JPG، PNG و WEBP مجاز هستند.');
    }
    setFiles((prev) => [...prev, ...valid]);
  }

  function removeFile(index) {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleUploadAll() {
    if (files.length === 0) return;
    setUploading(true);
    const uploaded = [];
    for (const file of files) {
      try {
        const result = await uploadFile(file);
        uploaded.push({ name: file.name, url: result.url, success: true });
      } catch {
        uploaded.push({ name: file.name, url: '', success: false });
      }
    }
    setResults((prev) => [...uploaded, ...prev]);
    setFiles([]);
    setUploading(false);
  }

  function copyUrl(url) {
    navigator.clipboard.writeText(url).then(() => {
      setCopied(url);
      setTimeout(() => setCopied(''), 2000);
    });
  }

  return (
    <div>
      <div className="admin-page-header">
        <h1>آپلود تصاویر</h1>
      </div>

      <div
        className="admin-upload-zone"
        onClick={() => fileInputRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const dropped = Array.from(e.dataTransfer.files || []);
          const valid = dropped.filter((f) => {
            const ext = f.name.split('.').pop().toLowerCase();
            return ['jpg', 'jpeg', 'png', 'webp'].includes(ext);
          });
          if (valid.length > 0) setFiles((prev) => [...prev, ...valid]);
        }}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          onChange={handleFileSelect}
        />
        <Upload size={36} className="admin-upload-zone__icon" />
        <p className="admin-upload-zone__text">فایل‌ها را اینجا بکشید یا کلیک کنید</p>
        <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 6 }}>
          فرمت‌های مجاز: JPG · PNG · WEBP
        </p>
      </div>

      {files.length > 0 && (
        <div className="admin-form-card" style={{ padding: '16px 20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <span style={{ fontSize: '0.9rem' }}>{files.length} فایل انتخاب شده</span>
            <button className="button button--primary" onClick={handleUploadAll} disabled={uploading} style={{ fontSize: '0.83rem', padding: '0 16px', minHeight: '36px' }}>
              <Upload size={16} /> {uploading ? 'در حال آپلود...' : 'آپلود همه'}
            </button>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
           {files.map((f, i) => (
             <div key={i} style={{ position: 'relative', width: 80, height: 80, border: '1px solid var(--color-border)', borderRadius: 6, overflow: 'hidden' }}>
               <img src={URL.createObjectURL(f)} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
               <button
                 onClick={() => removeFile(i)}
                  style={{ position: 'absolute', top: 3, right: 3, width: 22, height: 22, borderRadius: '50%', background: 'var(--color-danger)', color: 'var(--color-accent-contrast)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
               >
                  <X size={12} />
                </button>
             </div>
           ))}
          </div>
        </div>
      )}

      {uploading && (
        <div className="admin-upload-progress" style={{ marginTop: 16 }}>
          <div className="admin-upload-progress__fill" style={{ width: '60%', animation: 'pulse 1.5s infinite' }} />
        </div>
      )}

      {results.length > 0 && (
        <div className="admin-form-card" style={{ padding: '20px', marginTop: 20 }}>
          <h3 style={{ fontSize: '0.95rem', marginBottom: 14 }}>
            <CheckCircle2 size={18} style={{ verticalAlign: 'middle', marginInlineEnd: 6 }} />
            نتایج آپلود ({results.length})
          </h3>
          <div className="admin-upload-results">
            {results.map((r, i) => (
              <div key={i} style={{ width: 120, textAlign: 'center' }}>
                {r.success ? (
                  <div style={{ width: 100, height: 100, border: '1px solid var(--color-border)', borderRadius: 6, overflow: 'hidden', margin: '0 auto' }}>
                    <img src={r.url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ) : (
                  <div style={{ width: 100, height: 100, border: '1px solid var(--color-danger)', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto' }}>
                    <ImageIcon size={24} style={{ color: 'var(--color-danger)' }} />
                  </div>
                )}
                <div style={{ fontSize: '0.72rem', marginTop: 4, wordBreak: 'break-all' }}>{r.name}</div>
                {r.success && (
                  <button
                    className="button button--secondary"
                    onClick={() => copyUrl(r.url)}
                    style={{ fontSize: '0.68rem', padding: '2px 8px', marginTop: 4 }}
                  >
                    {copied === r.url ? <CheckCircle2 size={12} /> : <Copy size={12} />}
                    {copied === r.url ? 'کپی شد' : 'کپی آدرس'}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminUploadsPage;
