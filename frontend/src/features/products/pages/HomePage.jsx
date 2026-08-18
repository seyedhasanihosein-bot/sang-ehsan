import {
  ArrowLeft,
  Building2,
  Check,
  Gem,
  Layers3,
  MessageCircleMore,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import MotionReveal from '../../../components/common/MotionReveal';
import { CONTACT_INFO } from '../../../lib/constants';
import { useLanguage } from '../../../app/providers/I18nProvider';
import { getProducts } from '../services/productsApi';

function HomePage() {
  const { t } = useLanguage();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [featuredStatus, setFeaturedStatus] = useState('loading');
  const reasons = [
    ['projectSelection', Gem],
    ['realPhotos', Layers3],
    ['consultation', MessageCircleMore],
    ['forProfessionals', Building2],
    ['fastQuote', Sparkles],
  ];
  const applications = [
    'flooring',
    'lobbyWall',
    'stairs',
    'luxuryBathroom',
    'countertops',
    'backlitFeatureWall',
  ];

  useEffect(() => {
    getProducts()
      .then((products) => {
        setFeaturedProducts(products.filter((product) => product.isFeatured));
        setFeaturedStatus('success');
      })
      .catch(() => setFeaturedStatus('error'));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="container hero__content">
          <p className="section-kicker hero__reveal hero__reveal--kicker">{t('home.heroKicker')}</p>
          <h1 className="hero__reveal hero__reveal--title">{t('home.heroTitle')}</h1>
          <p className="hero__subtitle hero__reveal hero__reveal--subtitle">{t('home.heroSubtitle')}</p>
          <div className="hero__actions hero__reveal hero__reveal--actions">
            <Link className="button button--primary" to="/products">
              {t('buttons.viewProducts')}
              <ArrowLeft className="directional-icon" size={18} />
            </Link>
            <Link className="button button--outline" to="/contact">
              {t('buttons.requestConsultation')}
            </Link>
          </div>
          <ul className="trust-list hero__reveal hero__reveal--trust">
            {['quality', 'luxuryProjects', 'nationwideDelivery', 'expertConsultation'].map(
              (item) => (
                <li key={item}>
                  <Check aria-hidden="true" size={15} />
                  {t(`home.trust.${item}`)}
                </li>
              ),
            )}
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <MotionReveal className="section-heading">
            <div>
              <p className="section-kicker">{t('home.featuredKicker')}</p>
              <h2>{t('home.featuredTitle')}</h2>
            </div>
            <Link className="text-link" to="/products">
              {t('buttons.viewAll')}
              <ArrowLeft className="directional-icon" size={17} />
            </Link>
          </MotionReveal>
          {featuredStatus === 'loading' && (
            <div className="skeleton-grid" aria-label={t('common.loading')}>
              {[0, 1, 2, 3].map((item) => <div className="skeleton-card" key={item} />)}
            </div>
          )}
          {featuredStatus === 'error' && <p className="state-message">{t('catalog.loadError')}</p>}
          {featuredStatus === 'success' && featuredProducts.length === 0 && <p className="state-message">{t('common.noProducts')}</p>}
          {featuredStatus === 'success' && featuredProducts.length > 0 && (
            <div className="product-grid">
              {featuredProducts.map((product, index) => (
                <MotionReveal delay={index * 75} key={product.id}>
                  <ProductCard product={product} />
                </MotionReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section section--charcoal" id="about">
        <div className="container">
          <MotionReveal className="section-heading section-heading--stacked">
            <p className="section-kicker">{t('home.whyKicker')}</p>
            <h2>{t('home.whyTitle')}</h2>
          </MotionReveal>
          <div className="reason-grid">
            {reasons.map(([key, Icon], index) => (
              <MotionReveal delay={index * 60} key={key}>
                <article className="reason-card">
                <Icon aria-hidden="true" size={25} />
                <h3>{t(`home.reasons.${key}.title`)}</h3>
                <p>{t(`home.reasons.${key}.text`)}</p>
                </article>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <MotionReveal className="section-heading section-heading--stacked">
            <p className="section-kicker">{t('home.applicationsKicker')}</p>
            <h2>{t('home.applicationsTitle')}</h2>
          </MotionReveal>
          <div className="application-grid">
            {applications.map((application, index) => (
              <MotionReveal delay={index * 45} key={application}>
                <div className="application-item">
                  <span />
                  {t(`home.applications.${application}`)}
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <MotionReveal className="consultation-panel">
            <div>
              <p className="section-kicker">{t('home.ctaKicker')}</p>
              <h2>{t('home.ctaTitle')}</h2>
            </div>
            <div className="consultation-panel__actions">
              <a className="button button--outline" href={CONTACT_INFO.phoneHref}>
                <Phone aria-hidden="true" size={17} />
                {t('buttons.call')}
              </a>
              <a
                className="button button--outline"
                href={`https://wa.me/${CONTACT_INFO.whatsappPhone}`}
                target="_blank"
                rel="noreferrer"
              >
                <Send aria-hidden="true" size={17} />
                {t('buttons.whatsapp')}
              </a>
              <Link className="button button--primary" to="/products">
                {t('buttons.requestPrice')}
              </Link>
            </div>
          </MotionReveal>
        </div>
      </section>
    </>
  );
}

export default HomePage;
