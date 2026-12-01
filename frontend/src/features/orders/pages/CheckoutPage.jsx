import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { createOrder } from '../services/ordersApi';
import { useCart } from '../../../app/providers/CartProvider';
import { useLanguage } from '../../../app/providers/I18nProvider';
import { CONTACT_INFO } from '../../../lib/constants';
import MotionReveal from '../../../components/common/MotionReveal';

const initialForm = {
  fullName: '', phone: '', city: '', address: '', projectType: '',
  preferredContactMethod: 'phone', message: '',
};

function CheckoutPage() {
  const { cartItems, clearCart } = useCart();
  const { t } = useLanguage();
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  function handleChange(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (!cartItems.length) {
      setError(t('cart.cartCannotBeEmpty'));
      return;
    }
    if (!form.fullName.trim() || !form.phone.trim() || !form.city.trim()) {
      setError(t('cart.validationRequired'));
      return;
    }
    try {
      setError('');
      setIsSubmitting(true);
      await createOrder({ customer: {
        fullName: form.fullName, phone: form.phone, city: form.city,
        address: form.address, preferredContactMethod: form.preferredContactMethod,
      }, projectType: form.projectType, message: form.message, items: cartItems });
      clearCart();
      setIsSubmitted(true);
    } catch (requestError) {
      setError(requestError.response?.data?.message || t('common.error'));
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isSubmitted) {
    return <section className="section"><div className="container"><MotionReveal className="empty-state"><CheckCircle2 aria-hidden="true" size={42} /><h1>{t('cart.orderSubmitted')}</h1><p>{t('checkout.successText')}</p><Link className="button button--primary" to="/products">{t('cart.continueShopping')}</Link></MotionReveal></div></section>;
  }

  return (
    <section className="section checkout-page">
      <div className="container">
        <MotionReveal className="section-heading section-heading--stacked"><p className="section-kicker">{t('checkout.kicker')}</p><h1>{t('price.submitInquiry')}</h1></MotionReveal>
        <form className="checkout-layout" onSubmit={handleSubmit}>
          <MotionReveal className="form-card">
            <h2>{t('cart.customerInfo')}</h2>
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="form-grid">
              {[
                ['fullName', 'cart.fullName', 'text'], ['phone', 'cart.phone', 'tel'],
                ['city', 'cart.city', 'text'], ['address', 'cart.address', 'text'],
                ['projectType', 'cart.projectType', 'text'],
              ].map(([name, label, type]) => (
                <div className="form-field" key={name}>
                  <label htmlFor={name}>{t(label)}</label>
                  <input id={name} name={name} type={type} value={form[name]} onChange={handleChange} />
                </div>
              ))}
              <div className="form-field">
                <label htmlFor="preferredContactMethod">{t('cart.preferredContactMethod')}</label>
                <select id="preferredContactMethod" name="preferredContactMethod" value={form.preferredContactMethod} onChange={handleChange}>
                  <option value="phone">{t('cart.phone')}</option>
                  <option value="whatsapp">WhatsApp</option>
                </select>
              </div>
              <div className="form-field form-field--full">
                <label htmlFor="message">{t('cart.message')}</label>
                <textarea id="message" name="message" value={form.message} onChange={handleChange} />
              </div>
            </div>
          </MotionReveal>
          <MotionReveal as="aside" className="order-summary" delay={100}>
            <h2>{t('cart.orderSummary')}</h2>
            <p>{cartItems.length} {t('cart.items')}</p>
            <p className="price-inquiry-note">{t('price.finalAfterReview')}</p>
            <button className="button button--primary" disabled={isSubmitting} type="submit"><Send aria-hidden="true" size={17} />{isSubmitting ? t('common.loading') : t('price.submitInquiry')}</button>
            <div className="checkout-support-box">
              <p>{t('contact.checkoutHelp')}</p>
              <a
                aria-label={`${t('contact.callNow')}: ${CONTACT_INFO.phone}`}
                className="text-link"
                href={CONTACT_INFO.phoneHref}
              >
                {CONTACT_INFO.phone}
              </a>
            </div>
          </MotionReveal>
        </form>
      </div>
    </section>
  );
}

export default CheckoutPage;
