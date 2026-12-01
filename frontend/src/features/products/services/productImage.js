const BASE_PREFIX = import.meta.env.BASE_URL === '/' ? '' : import.meta.env.BASE_URL.replace(/\/$/, '');
const PLACEHOLDER_IMAGE = `${BASE_PREFIX}/images/stones/placeholder-stone.svg`;

function resolvePublicImagePath(value) {
  if (!isValidImagePath(value)) {
    return '';
  }

  const trimmedValue = value.trim();

  if (/^(https?:\/\/|data:|blob:|\/\/)/i.test(trimmedValue)) {
    return trimmedValue;
  }

  return trimmedValue.startsWith('/')
    ? `${BASE_PREFIX}${trimmedValue}`
    : `${BASE_PREFIX}/${trimmedValue}`;
}

const stoneImageMap = [
  { terms: ['lashtar', 'laashtar', 'لاشتر'], image: `${BASE_PREFIX}/images/stones/lashtar.svg` },
  { terms: ['azna', 'ازنا'], image: `${BASE_PREFIX}/images/stones/azna.svg` },
  { terms: ['dehbid', 'دهبید'], image: `${BASE_PREFIX}/images/stones/dehbid.svg` },
  { terms: ['travertine', 'تراورتن'], image: `${BASE_PREFIX}/images/stones/travertine-beige.svg` },
  { terms: ['granite', 'گرانیت'], image: `${BASE_PREFIX}/images/stones/granite-black.svg` },
  { terms: ['crystal', 'کریستال', 'چینی'], image: `${BASE_PREFIX}/images/stones/crystal.svg` },
  { terms: ['marmarit', 'مرمریت'], image: `${BASE_PREFIX}/images/stones/marmarit.svg` },
  { terms: ['slab', 'اسلب'], image: `${BASE_PREFIX}/images/stones/slab.svg` },
  { terms: ['marble', 'onyx', 'مرمر', 'اونیکس'], image: `${BASE_PREFIX}/images/stones/onyx-gold.svg` },
  { terms: ['cream', 'کرم', 'بیج'], image: `${BASE_PREFIX}/images/stones/marble-cream.svg` },
];

function isValidImagePath(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

function getValidImages(images) {
  if (!Array.isArray(images)) {
    return [];
  }

  return images.filter(isValidImagePath).map((image) => image.trim());
}

function getMappedStoneImage(product) {
  const searchableText = [
    product?.name,
    product?.englishName,
    product?.arabicName,
    product?.stoneType,
    product?.englishStoneType,
    product?.arabicStoneType,
    product?.category,
    product?.englishCategory,
    product?.arabicCategory,
    product?.slug,
  ]
    .filter(isValidImagePath)
    .join(' ')
    .toLocaleLowerCase();

  return (
    stoneImageMap.find(({ terms }) =>
    terms.some((term) => searchableText.includes(term)),
  )?.image || PLACEHOLDER_IMAGE);
}

function getLocalizedName(product, language) {
  if (!product) {
    return '';
  }

  if (language === 'en') {
    return product.englishAlt || product.englishName || product.name || '';
  }

  if (language === 'ar') {
    return product.arabicAlt || product.arabicName || product.name || '';
  }

  return product.alt || product.name || product.englishName || product.arabicName || '';
}

export function getProductImages(product) {
  if (!product) {
    return [PLACEHOLDER_IMAGE];
  }

  const imageCandidates = [
    ...getValidImages(product.images),
    ...getValidImages(product.gallery),
    ...getValidImages(product.galleryImages),
    product.mainImage,
    product.image,
    product.imageUrl,
    product.thumbnail,
  ].filter(isValidImagePath).map(resolvePublicImagePath);

  const uniqueImages = [...new Set(imageCandidates)];

  return uniqueImages.length > 0 ? uniqueImages : [getMappedStoneImage(product)];
}

export function getProductImage(product) {
  return getProductImages(product)[0];
}

export function getProductAlt(product, language = 'fa') {
  const name = getLocalizedName(product, language);

  if (name) {
    return name;
  }

  return {
    fa: 'تصویر سنگ ساختمانی',
    en: 'Natural stone image',
    ar: 'صورة حجر طبيعي',
  }[language] || 'Natural stone image';
}

export function handleProductImageError(event) {
  const image = event.currentTarget;

  if (image.dataset.fallbackApplied === 'true') {
    image.onerror = null;
    return;
  }

  image.dataset.fallbackApplied = 'true';
  image.src = PLACEHOLDER_IMAGE;
}
