// Product size helpers (data: DIMENSIONS in js/data/products.js, centimetres).
import { t, formatNumber } from './i18n/index.js';

/** { width, height, depth } or null when the size is "on request". */
export function productSize(product) {
  const d = product?.specifications?.dimensions;
  return d && typeof d === 'object' && (d.width || d.height || d.depth) ? d : null;
}

/** Compact text, e.g. "180 × 76 × 90 cm" / "١٨٠ × ٧٦ × ٩٠ سم" (width × height × depth). */
export function sizeText(product) {
  const d = productSize(product);
  if (!d) return '';
  const v = (n) => (n ? formatNumber(n) : '—');
  return `${v(d.width)} × ${v(d.height)} × ${v(d.depth)} ${t('product.size.unit')}`;
}
