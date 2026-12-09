// Inline SVG icon helper (Lucide set + WhatsApp brand mark).
import { LUCIDE, WHATSAPP_PATH } from './icon-data.js';

/**
 * Render a Lucide icon as an inline SVG string.
 * @param {string} name kebab-case Lucide name (see tools/build-icons.mjs)
 * @param {string} cls  extra classes (sizes default to 1.25rem)
 */
export function icon(name, cls = 'h-5 w-5') {
  const body = LUCIDE[name];
  if (!body) return '';
  return `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${body}</svg>`;
}

export function whatsappIcon(cls = 'h-5 w-5') {
  return `<svg class="${cls}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="${WHATSAPP_PATH}"/></svg>`;
}

/** Directional arrow that points "forward" in both LTR and RTL. */
export const forwardArrow = (cls = 'h-4 w-4') => icon('arrow-right', `${cls} flip-rtl`);
export const backArrow = (cls = 'h-4 w-4') => icon('arrow-left', `${cls} flip-rtl`);
