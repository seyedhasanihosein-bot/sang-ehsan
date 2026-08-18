import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LogIn, AlertCircle } from 'lucide-react';

function AdminLoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) {
      setError('ایمیل و رمز عبور را وارد کنید.');
      return;
    }
    try {
      setError('');
      setLoading(true);
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || 'خطا در ورود. لطفاً دوباره تلاش کنید.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-card">
        <div className="admin-login-card__header">
          <span className="admin-login-card__logo">E</span>
          <h1>پنل مدیریت سنگ احسان</h1>
          <p>برای ادامه وارد حساب کاربری خود شوید</p>
        </div>
        {error && (
          <div className="admin-error">
            <AlertCircle size={16} />
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="admin-form-group">
            <label htmlFor="email">ایمیل</label>
            <input
              id="email"
              type="email"
              dir="ltr"
              placeholder="admin@sangehsan.ir"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoFocus
            />
          </div>
          <div className="admin-form-group">
            <label htmlFor="password">رمز عبور</label>
            <input
              id="password"
              type="password"
              dir="ltr"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button className="admin-login-btn" type="submit" disabled={loading}>
            <LogIn size={18} />
            {loading ? 'در حال ورود...' : 'ورود به پنل مدیریت'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLoginPage;
