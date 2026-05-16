import { BUSINESS } from './config';

export function buildWhatsAppUrl(message) {
  const text = encodeURIComponent(message || 'Hola, me gustaría recibir asesoramiento sobre un iPhone.');
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${text}`;
}

export function productMessage(product) {
  if (!product) return 'Hola, quiero consultar por un iPhone que vi en la web.';
  const parts = [
    `Hola! Quiero consultar por el ${product.model} ${product.capacity} ${product.color}`,
    product.condition ? `(${product.condition})` : '',
    'que vi en la web de Nova iPhone Store.',
    typeof product.price_usd === 'number' ? `Precio publicado: USD ${product.price_usd}.` : '',
  ];
  return parts.filter(Boolean).join(' ');
}

export function productWhatsAppUrl(product) {
  return buildWhatsAppUrl(productMessage(product));
}
