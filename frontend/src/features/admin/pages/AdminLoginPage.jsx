import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LogIn, AlertCircle } from 'lucide-react';
import { useLanguage } from '../../../app/providers/I18nProvider';
import LanguageSelector from '../../../components/layout/LanguageSelector';
import ThemeToggle from '../../../components/layout/ThemeToggle';

function AdminLoginPage() {
  const { login } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email || !password) {
      setError(t('admin.loginRequired'));
      return;
    }
    try {
      setError('');
      setLoading(true);
      await login(email, password);
      navigate('/admin');
    } catch (err) {
      setError(err.response?.data?.message || t('admin.loginError'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-login-page">
      <div className="admin-login-controls"><ThemeToggle /><LanguageSelector /></div>
      <div className="admin-login-card">
        <div className="admin-login-card__header">
          <span className="admin-login-card__logo">E</span>
          <h1>{t('admin.loginTitle')}</h1>
          <p>{t('admin.loginPrompt')}</p>
        </div>
        {error && (
          <div className="admin-error">
            <AlertCircle size={16} />
            {error}
          </div>
        )}
        <form onSubmit={handleSubmit}>
          <div className="admin-form-group">
            <label htmlFor="email">{t('form.email')}</label>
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
            <label htmlFor="password">{t('admin.password')}</label>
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
            {loading ? t('common.loading') : t('buttons.login')}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminLoginPage;
