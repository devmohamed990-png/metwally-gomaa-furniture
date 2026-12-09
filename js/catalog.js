// Catalog queries over the static product + category data.
import { PRODUCTS } from './data/products.js';
import { CATEGORIES } from './data/categories.js';
import { CONFIG } from './config.js';
import { normalize } from './utils.js';

export const allProducts = () => PRODUCTS;
export const categoryById = (id) => CATEGORIES.find((c) => c.id === id) || null;
export const productBySlug = (slug) => PRODUCTS.find((p) => p.slug === slug || p.id === slug) || null;
export const productsInCategory = (id) => PRODUCTS.filter((p) => p.category === id);

/** Categories that contain at least one product, in display order. */
export const visibleCategories = () =>
  CATEGORIES.filter((c) => PRODUCTS.some((p) => p.category === c.id)).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

/** Featured products, newest first (so the latest collection leads the home page). */
export const featuredProducts = (count = CONFIG.featuredCount) => {
  const featured = PRODUCTS.filter((p) => p.featured).reverse();
  return (featured.length ? featured : PRODUCTS).slice(0, count);
};

/** Same-category products first, then fill from other categories. */
export function relatedProducts(product, count = CONFIG.relatedCount) {
  const same = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);
  const others = PRODUCTS.filter((p) => p.category !== product.category && p.id !== product.id);
  return [...same, ...others].slice(0, count);
}

/** Search across names in BOTH languages so either script matches. */
/** Find a product by its code (case-insensitive, ignores spaces/dashes). */
export const productByCode = (code) => {
  const k = String(code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  return PRODUCTS.find((p) => p.code && p.code.toUpperCase().replace(/[^A-Z0-9]/g, '') === k) || null;
};

export function filterProducts({ category = null, query = '' } = {}) {
  const q = normalize(query);
  return PRODUCTS.filter((p) => {
    if (category && p.category !== category) return false;
    if (!q) return true;
    const haystack = normalize(`${Object.values(p.name).join(' ')} ${p.code || ''} ${(p.code || '').replace(/-/g, '')}`);
    return q.split(/\s+/).every((word) => haystack.includes(word));
  });
}
