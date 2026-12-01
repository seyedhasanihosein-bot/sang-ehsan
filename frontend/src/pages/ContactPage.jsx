import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { CONTACT_INFO } from '../lib/constants';
import { useLanguage } from '../app/providers/I18nProvider';
import MotionReveal from '../components/common/MotionReveal';

function ContactPage() {
  const { language, t } = useLanguage();
  const address = { fa: CONTACT_INFO.addressFa, en: CONTACT_INFO.addressEn, ar: CONTACT_INFO.addressAr }[language] || CONTACT_INFO.addressFa;
  const name = CONTACT_INFO.brandName[language] || CONTACT_INFO.brandName.fa;

  return (
    <section className="section contact-page">
      <div className="container">
        <MotionReveal className="section-heading section-heading--stacked">
          <p className="section-kicker">{name}</p>
          <h1>{t('contact.title')}</h1>
          <p>{t('contact.subtitle')}</p>
        </MotionReveal>

        <div className="contact-page__grid">
          <MotionReveal delay={75}>
            <article className="contact-card">
            <Phone aria-hidden="true" size={24} />
            <h2>{t('contact.phone')}</h2>
            <a
              aria-label={`${t('contact.callNow')}: ${CONTACT_INFO.phone}`}
              className="contact-card__value"
              href={CONTACT_INFO.phoneHref}
            >
              {t('contact.ehsanPhone')}: {CONTACT_INFO.phone}
            </a>
            <a className="button button--primary" href={CONTACT_INFO.phoneHref}>
              <Phone aria-hidden="true" size={17} />
              {t('contact.callNow')}
            </a>
            <a
              aria-label={`${t('contact.callNow')}: ${CONTACT_INFO.salesManagerPhone}`}
              className="contact-card__value"
              href={CONTACT_INFO.salesManagerPhoneHref}
              style={{ marginTop: '12px' }}
            >
              {t('contact.salesManagerPhone')}: {CONTACT_INFO.salesManagerPhone}
            </a>
            <a className="button button--outline" href={CONTACT_INFO.salesManagerPhoneHref}>
              <Phone aria-hidden="true" size={17} />
              {t('contact.callNow')}
            </a>
            </article>
          </MotionReveal>

          <MotionReveal delay={150}>
            <article className="contact-card">
            <MapPin aria-hidden="true" size={24} />
            <h2>{t('contact.address')}</h2>
            <address className="contact-card__value">{address}</address>
            <a
              className="button button--outline"
              href={CONTACT_INFO.mapSearchUrl}
              rel="noreferrer"
              target="_blank"
            >
              <ExternalLink aria-hidden="true" size={17} />
              {t('contact.viewOnMap')}
            </a>
            </article>
          </MotionReveal>
        </div>

        <MotionReveal className="contact-support-panel" delay={100}>
          <h2>{t('contact.supportText')}</h2>
          <p>{t('contact.consultationText')}</p>
        </MotionReveal>
      </div>
    </section>
  );
}

export default ContactPage;
