import { ArrowLeft, Check, Phone, Send } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getProduct, getProducts } from '../services/productsApi';
import ProductCard, { getLocalizedProductField } from '../components/ProductCard';
import MotionReveal from '../../../components/common/MotionReveal';
import { useLanguage } from '../../../app/providers/I18nProvider';
import { useCart } from '../../../app/providers/CartProvider';
import { CONTACT_INFO } from '../../../lib/constants';
import {
  getProductAlt,
  getProductImages,
  handleProductImageError,
} from '../services/productImage';

function ProductDetailsPage() {
  const { slug } = useParams();
  const { language, t } = useLanguage();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [activeImage, setActiveImage] = useState('');
  const [status, setStatus] = useState('loading');
  const [cartOptions, setCartOptions] = useState({ quantity: 1, dimensions: '', thickness: '', finishType: '', notes: '' });
  const [cartMessage, setCartMessage] = useState('');

  useEffect(() => {
    async function loadProduct() {
      try {
        const [selectedProduct, allProducts] = await Promise.all([
          getProduct(slug),
          getProducts(),
        ]);
        setProduct(selectedProduct);
        setActiveImage(getProductImages(selectedProduct)[0]);
        setRelatedProducts(
          allProducts.filter((item) => item.id !== selectedProduct.id).slice(0, 3),
        );
        setStatus('success');
      } catch {
        setStatus('error');
      }
    }

    loadProduct();
  }, [slug]);

  useEffect(() => {
    if (!product) return undefined;
    const structuredData = [
      { '@context': 'https://schema.org', '@type': 'Product', name: product.name, description: product.description, image: getProductImages(product).map((path) => new URL(path, window.location.origin).href), category: product.stoneType || product.category, brand: { '@type': 'Brand', name: 'سنگ احسان' } },
      { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'خانه', item: window.location.origin }, { '@type': 'ListItem', position: 2, name: 'کاتالوگ سنگ', item: `${window.location.origin}/products` }, { '@type': 'ListItem', position: 3, name: product.name, item: window.location.href }] },
    ];
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.pageStructuredData = 'true';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);
    return () => script.remove();
  }, [product]);

  if (status === 'loading') {
    return <section className="section"><div className="container"><div className="details-skeleton" aria-label={t('common.loading')}><div className="skeleton-block" /><div className="skeleton-block skeleton-block--content" /></div></div></section>;
  }

  if (status === 'error' || !product) {
    return (
      <section className="section">
        <div className="container">
          <p className="state-message">{t('productDetails.loadError')}</p>
          <Link className="text-link" to="/products">
            <ArrowLeft className="directional-icon" size={17} />
            {t('buttons.viewProducts')}
          </Link>
        </div>
      </section>
    );
  }

  const name = getLocalizedProductField(product, language, 'name');
  const description = getLocalizedProductField(product, language, 'description');
  const productImages = getProductImages(product);
  const imageAlt = getProductAlt(product, language);
  const specifications = [
    ['product.category', 'category'],
    ['product.stoneType', 'stoneType'],
    ['product.color', 'color'],
    ['product.origin', 'origin'],
    ['product.dimensions', 'dimensions'],
    ['product.thickness', 'thickness'],
  ];
  const finishTypes = getLocalizedProductField(product, language, 'finishType');

  function addConfiguredProduct() {
    if (!cartOptions.dimensions.trim()) {
      setCartMessage(t('cart.dimensionsRequired'));
      return;
    }
    addToCart(product, cartOptions);
    setCartMessage(t('cart.addedToCart'));
  }

  return (
    <section className="section details-page">
      <div className="container">
        <Link className="text-link details-page__back" to="/products">
          <ArrowLeft className="directional-icon" size={17} />
          {t('buttons.backToProducts')}
        </Link>

        <div className="details-layout">
          <MotionReveal className="gallery">
            <div className="gallery__main">
              <img
                key={activeImage || productImages[0]}
                src={activeImage || productImages[0]}
                alt={imageAlt}
                decoding="async"
                onError={handleProductImageError}
              />
            </div>
            <div className="gallery__thumbs">
              {productImages.map((image) => (
                <button
                  aria-label={name}
                  className={activeImage === image ? 'is-active' : ''}
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(image)}
                >
                  <img
                    src={image}
                    alt=""
                    decoding="async"
                    onError={handleProductImageError}
                  />
                </button>
              ))}
            </div>
          </MotionReveal>

          <MotionReveal className="details-content" delay={100}>
            <div className="details-content__badges">
              {product.isFeatured && <span>{t('status.premium')}</span>}
              <span className={product.stockStatus === 'in-stock' ? 'is-available' : 'is-unavailable'}>
                {t(product.stockStatus === 'in-stock' ? 'status.inStock' : 'status.outOfStock')}
              </span>
            </div>
            <p className="section-kicker">
              {getLocalizedProductField(product, language, 'stoneType')}
            </p>
            <h1>{name}</h1>
            <p className="details-content__description">{description}</p>
            <aside className="product-contact-box">
              <Phone aria-hidden="true" size={19} />
              <div>
                <strong>{t('price.contactForPrice')}</strong>
                <a
                  aria-label={`${t('price.phone')}: ${CONTACT_INFO.phone}`}
                  href={CONTACT_INFO.phoneHref}
                >
                  {t('price.phone')}: {CONTACT_INFO.phone}
                </a>
              </div>
            </aside>

            <dl className="details-specifications">
              {specifications.map(([label, field]) => (
                <div key={label}>
                  <dt>{t(label)}</dt>
                  <dd>{getLocalizedProductField(product, language, field)}</dd>
                </div>
              ))}
            </dl>

            <div className="details-lists">
              <div>
                <h2>{t('product.finish')}</h2>
                <ul>
                  {finishTypes.map((finish) => (
                    <li key={finish}>
                      <Check aria-hidden="true" size={15} />
                      {finish}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>{t('product.applications')}</h2>
                <ul>
                  {getLocalizedProductField(product, language, 'applications').map((application) => (
                    <li key={application}>
                      <Check aria-hidden="true" size={15} />
                      {application}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="details-actions">
              <div className="product-order-form">
                <div className="form-grid">
                  <div className="form-field"><label htmlFor="product-quantity">{t('cart.quantity')}</label><input id="product-quantity" min="1" type="number" value={cartOptions.quantity} onChange={(event) => setCartOptions((current) => ({ ...current, quantity: event.target.value }))} /></div>
                  <div className="form-field"><label htmlFor="product-dimensions">{t('cart.dimensions')}</label><input id="product-dimensions" value={cartOptions.dimensions} onChange={(event) => setCartOptions((current) => ({ ...current, dimensions: event.target.value }))} /></div>
                  <div className="form-field"><label htmlFor="product-thickness">{t('cart.thickness')}</label><input id="product-thickness" value={cartOptions.thickness} onChange={(event) => setCartOptions((current) => ({ ...current, thickness: event.target.value }))} /></div>
                  <div className="form-field"><label htmlFor="product-finish">{t('cart.finishType')}</label><select id="product-finish" value={cartOptions.finishType} onChange={(event) => setCartOptions((current) => ({ ...current, finishType: event.target.value }))}><option value="">—</option>{finishTypes.map((finish) => <option key={finish} value={finish}>{finish}</option>)}</select></div>
                  <div className="form-field form-field--full"><label htmlFor="product-notes">{t('cart.notes')}</label><textarea id="product-notes" value={cartOptions.notes} onChange={(event) => setCartOptions((current) => ({ ...current, notes: event.target.value }))} /></div>
                </div>
                {cartMessage && <p className="form-message" role="status">{cartMessage}</p>}
                <button className="button button--primary" type="button" onClick={addConfiguredProduct}>{t('price.requestInfo')}</button>
              </div>
              <a className="button button--primary" href={`https://wa.me/${CONTACT_INFO.whatsappPhone}`} target="_blank" rel="noreferrer">
                <Send aria-hidden="true" size={17} />
                {t('buttons.requestPrice')}
              </a>
              <a className="button button--outline" href={CONTACT_INFO.phoneHref}>
                <Phone aria-hidden="true" size={17} />
                {t('price.call')}
              </a>
            </div>
          </MotionReveal>
        </div>

        {relatedProducts.length > 0 && (
          <section className="related-products">
            <div className="section-heading section-heading--stacked">
              <p className="section-kicker">{t('productDetails.relatedKicker')}</p>
              <h2>{t('productDetails.relatedTitle')}</h2>
            </div>
            <div className="product-grid">
              {relatedProducts.map((relatedProduct, index) => (
                <MotionReveal delay={index * 75} key={relatedProduct.id}>
                  <ProductCard product={relatedProduct} />
                </MotionReveal>
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}

export default ProductDetailsPage;
