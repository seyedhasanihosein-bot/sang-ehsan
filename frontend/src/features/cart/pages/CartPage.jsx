import { Minus, Phone, Plus, Send, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT_INFO } from '../../../lib/constants';
import { useCart } from '../../../app/providers/CartProvider';
import { useLanguage } from '../../../app/providers/I18nProvider';
import { createWhatsAppOrderUrl } from '../../orders/services/whatsapp';
import { getLocalizedProductField } from '../../products/components/ProductCard';
import { getProductAlt, getProductImage, handleProductImageError } from '../../products/services/productImage';
import MotionReveal from '../../../components/common/MotionReveal';

function CartPage() {
  const { cartItems, clearCart, removeFromCart, updateCartItem } = useCart();
  const { language, t } = useLanguage();

  if (cartItems.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h1>{t('cart.title')}</h1>
            <p>{t('cart.cartEmpty')}</p>
            <Link className="button button--primary" to="/products">
              {t('cart.continueShopping')}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section cart-page">
      <div className="container">
        <MotionReveal className="section-heading">
          <div>
            <p className="section-kicker">{t('cart.kicker')}</p>
            <h1>{t('cart.title')}</h1>
          </div>
          <button className="button button--link" type="button" onClick={clearCart}>
            {t('cart.clearCart')}
          </button>
        </MotionReveal>
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item, index) => (
              <MotionReveal delay={index * 65} key={item.cartItemId}>
                <article className="cart-item">
                <img
                  src={getProductImage(item)}
                  alt={getProductAlt(item, language)}
                  decoding="async"
                  onError={handleProductImageError}
                />
                <div className="cart-item__content">
                  <div className="cart-item__topline">
                    <h2>{getLocalizedProductField(item, language, 'name')}</h2>
                    <button
                      aria-label={t('cart.removeFromCart')}
                      className="icon-button icon-button--danger"
                      type="button"
                      onClick={() => removeFromCart(item.cartItemId)}
                    >
                      <Trash2 aria-hidden="true" size={18} />
                    </button>
                  </div>
                  <div className="cart-item__options">
                    {item.dimensions && <span>{t('cart.dimensions')}: {item.dimensions}</span>}
                    {item.thickness && <span>{t('cart.thickness')}: {item.thickness}</span>}
                    {item.finishType && <span>{t('cart.finishType')}: {item.finishType}</span>}
                    {item.notes && <span>{t('cart.notes')}: {item.notes}</span>}
                  </div>
                  <div className="cart-item__bottom">
                    <div className="quantity-control" aria-label={t('cart.quantity')}>
                      <button type="button" aria-label={t('cart.decreaseQuantity')} onClick={() => updateCartItem(item.cartItemId, { quantity: item.quantity - 1 })}>
                        <Minus aria-hidden="true" size={15} />
                      </button>
                      <input
                        aria-label={t('cart.quantity')}
                        min="1"
                        type="number"
                        value={item.quantity}
                        onChange={(event) => updateCartItem(item.cartItemId, { quantity: event.target.value })}
                      />
                      <button type="button" aria-label={t('cart.increaseQuantity')} onClick={() => updateCartItem(item.cartItemId, { quantity: item.quantity + 1 })}>
                        <Plus aria-hidden="true" size={15} />
                      </button>
                    </div>
                    <strong>{t('price.contactForInfo')}</strong>
                  </div>
                </div>
                </article>
              </MotionReveal>
            ))}
          </div>

          <MotionReveal as="aside" className="order-summary" delay={100}>
            <h2>{t('cart.orderSummary')}</h2>
            <p className="price-inquiry-note">{t('price.finalAfterReview')}</p>
            <Link className="button button--primary" to="/checkout">{t('price.submitInquiry')}</Link>
            <a className="button button--outline" href={createWhatsAppOrderUrl({ cartItems, language })} target="_blank" rel="noreferrer">
              <Send aria-hidden="true" size={17} />{t('cart.sendViaWhatsApp')}
            </a>
            <a className="button button--outline" href={CONTACT_INFO.phoneHref}>
              <Phone aria-hidden="true" size={17} />{t('price.call')}
            </a>
            <Link className="text-link" to="/products">{t('cart.continueShopping')}</Link>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

export default CartPage;
