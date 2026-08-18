import { CONTACT_INFO } from '../../../lib/constants';

const messages = {
  fa: {
    title: 'درخواست سفارش سنگ',
    customer: 'اطلاعات مشتری',
    products: 'محصولات',
    quantity: 'تعداد',
    dimensions: 'ابعاد',
    thickness: 'ضخامت',
    finish: 'فرآوری',
    notes: 'یادداشت',
    finalPrice: 'قیمت نهایی پس از بررسی سفارش و تماس با شما اعلام می‌شود.',
  },
  en: {
    title: 'Stone Order Request',
    customer: 'Customer Information',
    products: 'Products',
    quantity: 'Quantity',
    dimensions: 'Dimensions',
    thickness: 'Thickness',
    finish: 'Finish',
    notes: 'Notes',
    finalPrice: 'Final price will be provided after reviewing your order and contacting you.',
  },
  ar: {
    title: 'طلب حجر',
    customer: 'معلومات العميل',
    products: 'المنتجات',
    quantity: 'الكمية',
    dimensions: 'الأبعاد',
    thickness: 'السماكة',
    finish: 'التشطيب',
    notes: 'ملاحظات',
    finalPrice: 'سيتم تحديد السعر النهائي بعد مراجعة طلبك والتواصل معك.',
  },
};

function getLocalizedName(item, language) {
  return language === 'en'
    ? item.englishName || item.name
    : language === 'ar'
      ? item.arabicName || item.name
      : item.name;
}

export function createWhatsAppOrderUrl({
  cartItems,
  customer = {},
  language = 'fa',
}) {
  const copy = messages[language] || messages.fa;
  const customerLines = [
    customer.fullName,
    customer.phone,
    customer.city,
    customer.address,
  ].filter(Boolean);
  const itemLines = cartItems.flatMap((item, index) => [
    `${index + 1}. ${getLocalizedName(item, language)}`,
    `- ${copy.quantity}: ${item.quantity}`,
    item.dimensions && `- ${copy.dimensions}: ${item.dimensions}`,
    item.thickness && `- ${copy.thickness}: ${item.thickness}`,
    item.finishType && `- ${copy.finish}: ${item.finishType}`,
    item.notes && `- ${copy.notes}: ${item.notes}`,
  ].filter(Boolean));
  const message = [
    `*${copy.title}*`,
    customerLines.length > 0 && `\n*${copy.customer}*\n${customerLines.join('\n')}`,
    `\n*${copy.products}*\n${itemLines.join('\n')}`,
    `\n${copy.finalPrice}`,
    customer.message && `\n${customer.message}`,
  ]
    .filter(Boolean)
    .join('\n');

  return `https://wa.me/${CONTACT_INFO.whatsappPhone}?text=${encodeURIComponent(message)}`;
}
