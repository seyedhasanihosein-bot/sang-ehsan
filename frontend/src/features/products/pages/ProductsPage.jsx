import { useEffect, useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';
import MotionReveal from '../../../components/common/MotionReveal';
import { useLanguage } from '../../../app/providers/I18nProvider';

function ProductsPage() {
  const { t } = useLanguage();
  const { products, status } = useProducts();

  return (
    <section className="section catalog-page">
      <div className="container">
        <MotionReveal className="section-heading section-heading--stacked">
          <p className="section-kicker">{t('catalog.kicker')}</p>
          <h1>{t('catalog.title')}</h1>
          <p>{t('catalog.subtitle')}</p>
        </MotionReveal>

        {status === 'loading' && <div className="skeleton-grid" aria-label={t('common.loading')}>{[0, 1, 2, 3].map((item) => <div className="skeleton-card" key={item} />)}</div>}
        {status === 'error' && <p className="state-message">{t('catalog.loadError')}</p>}
        {status === 'success' && products.length === 0 && (
          <p className="state-message">{t('common.noProducts')}</p>
        )}
        {status === 'success' && products.length > 0 && (
          <div className="product-grid product-grid--revealed">
            {products.map((product, index) => (
              <MotionReveal delay={index * 65} key={product.id}>
                <ProductCard product={product} />
              </MotionReveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductsPage;
