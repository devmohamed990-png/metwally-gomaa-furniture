// "Save contact" — builds a vCard 3.0 data URL for a carpenter (no backend).
import { CONFIG } from './config.js';

const escV = (s) => String(s ?? '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');

/**
 * @param {{ name: {en: string, ar: string}, role?: {en: string, ar: string}, phone: string }} m
 * @returns {string} data: URL usable as <a href download>
 */
export function vcardUrl(m) {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${escV(m.name.ar)} - ${escV(m.name.en)}`,
    `N:${escV(m.name.en)};;;;`,
    `ORG:${escV(`${CONFIG.business.name.ar} - ${CONFIG.business.tagline.ar}`)}`,
    m.role ? `TITLE:${escV(`${m.role.ar} / ${m.role.en}`)}` : '',
    `TEL;TYPE=CELL,VOICE:+${String(m.phone).replace(/\D/g, '')}`,
    CONFIG.siteUrl ? `URL:${escV(CONFIG.siteUrl)}` : '',
    'END:VCARD',
  ].filter(Boolean);
  return `data:text/vcard;charset=utf-8,${encodeURIComponent(lines.join('\r\n'))}`;
}

export const vcardFileName = (m) => `${m.id || 'contact'}.vcf`;
