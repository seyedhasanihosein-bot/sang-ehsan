import { MapPin, Phone, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../app/providers/I18nProvider';
import { CONTACT_INFO } from '../../lib/constants';
import MotionReveal from '../common/MotionReveal';

function SiteFooter() {
  const { language, t } = useLanguage();
  const address = { fa: CONTACT_INFO.addressFa, en: CONTACT_INFO.addressEn, ar: CONTACT_INFO.addressAr }[language] || CONTACT_INFO.addressFa;
  const name = CONTACT_INFO.brandName[language] || CONTACT_INFO.brandName.fa;

  return (
    <footer className="site-footer">
      <div className="container site-footer__content">
        <MotionReveal className="site-footer__brand">
          <div>
          <p className="section-kicker">EHSAAN STONE</p>
          <h2>{name}</h2>
          <p>{t('footer.description')}</p>
          </div>
        </MotionReveal>
        <MotionReveal delay={80}>
          <section className="site-footer__contact-info" aria-label={t('footer.contactInfo')}>
          <h3>{t('footer.contactInfo')}</h3>
          <a
            aria-label={`${t('contact.callNow')}: ${CONTACT_INFO.phone}`}
            href={CONTACT_INFO.phoneHref}
          >
            <Phone aria-hidden="true" size={17} />
            <span>{t('contact.ehsanPhone')}: {CONTACT_INFO.phone}</span>
          </a>
          <a
            aria-label={`${t('contact.callNow')}: ${CONTACT_INFO.salesManagerPhone}`}
            href={CONTACT_INFO.salesManagerPhoneHref}
          >
            <Phone aria-hidden="true" size={17} />
            <span>{t('contact.salesManagerPhone')}: {CONTACT_INFO.salesManagerPhone}</span>
          </a>
          <p>
            <MapPin aria-hidden="true" size={17} />
            <span>{address}</span>
          </p>
          </section>
        </MotionReveal>
        <MotionReveal className="site-footer__links" delay={120}>
          <h3>{t('footer.quickLinks')}</h3>
          <Link to="/">{t('navigation.home')}</Link>
          <Link to="/products">{t('navigation.catalog')}</Link>
          <Link to="/contact">{t('navigation.contact')}</Link>
        </MotionReveal>
        <MotionReveal className="site-footer__contacts" delay={160}>
          <a href={CONTACT_INFO.phoneHref}>
            <Phone aria-hidden="true" size={17} />
            {t('contact.callNow')}
          </a>
          <a href={`https://wa.me/${CONTACT_INFO.whatsappPhone}`} target="_blank" rel="noreferrer">
            <Send aria-hidden="true" size={17} />
            {t('buttons.whatsapp')}
          </a>
        </MotionReveal>
      </div>
    </footer>
  );
}

export default SiteFooter;
