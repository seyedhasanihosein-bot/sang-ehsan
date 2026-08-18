import { Menu, Phone, ShoppingCart, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useLanguage } from '../../app/providers/I18nProvider';
import { useCart } from '../../app/providers/CartProvider';
import { CONTACT_INFO } from '../../lib/constants';
import LanguageSelector from './LanguageSelector';
import ThemeToggle from './ThemeToggle';

function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();
  const { cartCount } = useCart();
  const navigationItems = [
    ['/', 'navigation.home'],
    ['/products', 'navigation.catalog'],
    ['/#about', 'navigation.about'],
    ['/contact', 'navigation.contact'],
  ];

  return (
    <header className="site-header motion-header">
      <div className="container site-header__content">
        <Link className="brand" to="/" onClick={() => setIsMenuOpen(false)}>
          <span className="brand__mark">E</span>
          <span>{t('brand.name')}</span>
        </Link>

        <button
          aria-expanded={isMenuOpen}
          aria-label={t('common.menu')}
          className="site-header__menu-button"
          type="button"
          onClick={() => setIsMenuOpen((currentValue) => !currentValue)}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={`site-header__nav ${isMenuOpen ? 'is-open' : ''}`}>
          {navigationItems.map(([path, label]) => (
            <NavLink
              key={path}
              className={({ isActive }) =>
                `site-header__link ${isActive && path === '/' ? 'is-active' : ''}`
              }
              to={path}
              onClick={() => setIsMenuOpen(false)}
            >
              {t(label)}
            </NavLink>
          ))}
          <Link
            className="site-header__quote-link"
            to="/products"
            onClick={() => setIsMenuOpen(false)}
          >
            {t('navigation.quoteList')}
          </Link>
          <a
            aria-label={`${t('contact.callNow')}: ${CONTACT_INFO.phone}`}
            className="header-phone"
            href={CONTACT_INFO.phoneHref}
          >
            <Phone aria-hidden="true" size={17} />
            <span>{CONTACT_INFO.phone}</span>
          </a>
          <Link aria-label={t('cart.title')} className="cart-link" to="/cart" onClick={() => setIsMenuOpen(false)}>
            <ShoppingCart aria-hidden="true" size={19} />
            <span className="cart-link__label">{t('cart.title')}</span>
            {cartCount > 0 && <span className="cart-link__count">{cartCount}</span>}
          </Link>
          <div className="site-header__controls">
            <ThemeToggle />
            <LanguageSelector />
          </div>
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;
