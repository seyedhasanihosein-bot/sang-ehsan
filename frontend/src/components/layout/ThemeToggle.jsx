import { Moon, Sun } from 'lucide-react';
import { useLanguage } from '../../app/providers/I18nProvider';
import { useTheme } from '../../app/providers/ThemeProvider';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const isDarkTheme = theme === 'dark';
  const label = `${t('theme.toggle')}: ${t(
    isDarkTheme ? 'theme.light' : 'theme.dark',
  )}`;

  return (
    <button
      aria-label={label}
      aria-pressed={isDarkTheme}
      className="theme-toggle"
      title={label}
      type="button"
      onClick={toggleTheme}
    >
      <span className="theme-toggle__icon" aria-hidden="true">
        {isDarkTheme ? <Moon size={18} /> : <Sun size={18} />}
      </span>
      <span className="sr-only">{label}</span>
    </button>
  );
}

export default ThemeToggle;
