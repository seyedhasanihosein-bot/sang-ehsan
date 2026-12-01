import { ArrowLeft, CheckCircle2, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../../app/providers/I18nProvider';
import { useCart } from '../../../app/providers/CartProvider';
import { CONTACT_INFO, FALLBACK_STONE_IMAGE } from '../../../lib/constants';
import { getProductImage, getProductAlt, handleProductImageError } from '../services/productImage';

const localizedFieldMap = {
  fa: { name: 'name', description: 'description' },
  en: { name: 'englishName', description: 'englishDescription' },
  ar: { name: 'arabicName', description: 'arabicDescription' },
};

export function getLocalizedProductField(product, language, field) {
  const localizedFields = localizedFieldMap[language];
  const fieldName =
    localizedFields[field] ||
    (language === 'en'
      ? `english${field.charAt(0).toUpperCase()}${field.slice(1)}`
      : language === 'ar'
        ? `arabic${field.charAt(0).toUpperCase()}${field.slice(1)}`
        : field);
  return product[fieldName] || product[field] || '';
}

function ProductCard({ product, onAddToQuote }) {
  const { language, t } = useLanguage();
  const { addToCart } = useCart();
  const name = getLocalizedProductField(product, language, 'name');
  const description = getLocalizedProductField(product, language, 'description');
  const isInStock = product.stockStatus === 'in-stock';
  const image = getProductImage(product) || FALLBACK_STONE_IMAGE;
  const imageAlt = getProductAlt(product, language);

  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img
          className="product-card__image"
          src={image}
          alt={imageAlt}
          decoding="async"
          loading="lazy"
          onError={handleProductImageError}
        />
        <span className="product-card__badge">
          {getLocalizedProductField(product, language, 'stoneType')}
        </span>
      </div>

      <div className="product-card__content">
        <div className="product-card__heading">
          <p className="product-card__category">
            {product.isFeatured && `${t('status.premium')} · `}
            {getLocalizedProductField(product, language, 'category')}
          </p>
          <span
            className={`product-card__stock ${
              isInStock ? 'product-card__stock--available' : ''
            }`}
          >
            <CheckCircle2 aria-hidden="true" size={16} />
            {t(isInStock ? 'status.inStock' : 'status.outOfStock')}
          </span>
        </div>

        <h2>{name}</h2>
        {description && <p className="product-card__description">{description}</p>}

        <div className="product-card__contact">
          <p>{t('price.contactForInfo')}</p>
          <a href={CONTACT_INFO.phoneHref}>
            <Phone aria-hidden="true" size={14} />
            {t('price.call')}
          </a>
        </div>

        <div className="product-card__actions">
          <button className="button button--primary" type="button" onClick={() => addToCart(product)}>
            {t('price.requestInfo')}
          </button>
          <button
            className="button button--secondary"
            type="button"
            onClick={() => onAddToQuote?.(product)}
          >
            {t('buttons.addToQuote')}
          </button>
          <Link className="button button--link" to={`/products/${product.slug}`}>
            {t('buttons.viewDetails')}
            <ArrowLeft className="directional-icon" aria-hidden="true" size={17} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
