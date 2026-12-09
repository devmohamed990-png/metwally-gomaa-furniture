// Contact page: WhatsApp number + CTA, a message composer that opens WhatsApp
// with a pre-filled message (no form submission / backend), and any optional
// contact details supplied in CONFIG.contact.
import { t, loc, setMeta } from '../i18n/index.js';
import { esc } from '../utils.js';
import { icon, whatsappIcon } from '../components/icons.js';
import { generalUrl, whatsappUrl, waLinkAttrs } from '../whatsapp.js';
import { CONFIG } from '../config.js';
import { teamSection } from '../components/team.js';

const TOPICS = ['general', 'pricing', 'custom', 'customization'];
const draft = { topic: 'general', message: '' };

function otherDetails() {
  const c = CONFIG.contact;
  const rows = [];
  if (c.phone) rows.push(['phone', t('contact.phone'), `<a class="hover:text-primary" href="tel:${esc(c.phone.replace(/\s/g, ''))}" dir="ltr">${esc(c.phone)}</a>`]);
  if (c.email) rows.push(['mail', t('contact.email'), `<a class="hover:text-primary" href="mailto:${esc(c.email)}">${esc(c.email)}</a>`]);
  if (c.address) rows.push(['map-pin', t('contact.address'), esc(loc(c.address))]);
  if (c.hours) rows.push(['clock', t('contact.hours'), esc(loc(c.hours))]);
  const social = Object.entries(c.social || {}).filter(([, url]) => url);
  if (social.length) {
    rows.push(['external-link', t('contact.social'), social.map(([k, url]) =>
      `<a class="me-3 capitalize hover:text-primary" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(k)}</a>`).join('')]);
  }
  if (!rows.length) return '';
  return `
  <div class="card p-7 lg:col-span-2">
    <h2 class="text-2xl font-semibold">${esc(t('contact.otherTitle'))}</h2>
    <dl class="mt-6 grid gap-6 sm:grid-cols-2">
      ${rows.map(([ic, label, value]) => `
        <div class="flex gap-4">
          <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">${icon(ic, 'h-5 w-5')}</span>
          <div><dt class="text-sm text-muted">${esc(label)}</dt><dd class="mt-0.5 font-medium text-ink">${value}</dd></div>
        </div>`).join('')}
    </dl>
  </div>`;
}

function composedMessage() {
  const topic = t(`contact.composer.topics.${draft.topic}`);
  const extra = draft.message.trim();
  return [
    `${t('whatsapp.msg.greeting')}\n${t(`whatsapp.topic.${draft.topic}`)}`,
    t('whatsapp.msg.topicLine', { value: topic }),
    extra ? `${t('whatsapp.msg.detailsTitle')}\n${extra}` : '',
    `${t('whatsapp.msg.closing')}\n${t('whatsapp.msg.sentFrom')}`,
  ].filter(Boolean).join('\n\n');
}

export default {
  render(main) {
    setMeta({ title: t('meta.contact.title'), description: t('meta.contact.description') });
    main.innerHTML = `
    <section class="border-b border-line bg-surface-2">
      <div class="container py-14 sm:py-20">
        <p class="eyebrow">${esc(t('contact.eyebrow'))}</p>
        <h1 class="mt-3 max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl">${esc(t('contact.title'))}</h1>
        <p class="section-lead">${esc(t('contact.lead'))}</p>
      </div>
    </section>

    <section class="section">
      <div class="container grid gap-8 lg:grid-cols-2">
        <div class="card flex flex-col p-7 sm:p-9">
          <span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-wa text-white">${whatsappIcon('h-7 w-7')}</span>
          <h2 class="mt-6 text-2xl font-semibold">${esc(t('contact.whatsappTitle'))}</h2>
          <p class="mt-2 leading-relaxed text-muted">${esc(t('contact.whatsappText'))}</p>
          <div class="mt-8 rounded-2xl border border-line bg-surface-2 p-5">
            <p class="text-sm text-muted">${esc(t('contact.numberLabel'))}</p>
            <div class="mt-1 flex flex-wrap items-center justify-between gap-3">
              <a ${waLinkAttrs(generalUrl())} class="font-sans text-2xl font-bold tabular-nums text-ink hover:text-primary sm:text-3xl" dir="ltr">${esc(CONFIG.whatsapp.display)}</a>
              <button type="button" id="copy-number" class="btn btn-outline btn-sm">${icon('copy', 'h-4 w-4')}<span>${esc(t('contact.copy'))}</span></button>
            </div>
            <p id="copy-status" class="mt-2 h-4 text-xs font-medium text-wa" role="status" aria-live="polite"></p>
          </div>
          <div class="mt-auto pt-8"><a ${waLinkAttrs(generalUrl())} class="btn btn-wa w-full sm:w-auto">${whatsappIcon('h-5 w-5')}<span>${esc(t('contact.openChat'))}</span></a></div>
        </div>

        <form id="composer" class="card p-7 sm:p-9" novalidate>
          <h2 class="text-2xl font-semibold">${esc(t('contact.composer.title'))}</h2>
          <p class="mt-2 leading-relaxed text-muted">${esc(t('contact.composer.lead'))}</p>
          <fieldset class="mt-7">
            <legend class="text-sm font-semibold text-ink">${esc(t('contact.composer.topicLabel'))}</legend>
            <div class="mt-3 grid gap-2 sm:grid-cols-2">
              ${TOPICS.map((k) => `
                <label class="cursor-pointer">
                  <input type="radio" name="topic" value="${k}" class="peer sr-only" ${draft.topic === k ? 'checked' : ''}>
                  <span class="flex items-center gap-2 rounded-2xl border border-line bg-surface px-4 py-3 text-sm font-medium transition peer-checked:border-primary peer-checked:bg-primary-soft peer-checked:text-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary">
                    ${esc(t(`contact.composer.topics.${k}`))}
                  </span>
                </label>`).join('')}
            </div>
          </fieldset>
          <div class="mt-6">
            <label for="message" class="text-sm font-semibold text-ink">${esc(t('contact.composer.messageLabel'))}</label>
            <textarea id="message" rows="4" maxlength="1000" class="field mt-3 resize-y" placeholder="${esc(t('contact.composer.messagePlaceholder'))}">${esc(draft.message)}</textarea>
          </div>
          <button type="submit" class="btn btn-wa mt-6 w-full">${whatsappIcon('h-5 w-5')}<span>${esc(t('contact.composer.send'))}</span>${icon('send', 'h-4 w-4 flip-rtl')}</button>
          <p class="mt-3 flex items-center gap-1.5 text-xs text-muted">${icon('info', 'h-3.5 w-3.5 shrink-0')}${esc(t('contact.composer.note'))}</p>
        </form>
        ${otherDetails()}
      </div>
    </section>
    ${teamSection({ id: 'carpenters', bg: 'bg-surface-2', titleKey: 'team.contactTitle', leadKey: 'team.contactLead' })}`;

    const form = main.querySelector('#composer');
    form.addEventListener('change', (e) => {
      if (e.target.name === 'topic') draft.topic = e.target.value;
    });
    form.querySelector('#message').addEventListener('input', (e) => {
      draft.message = e.target.value;
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      window.open(whatsappUrl(composedMessage()), '_blank', 'noopener,noreferrer');
    });

    main.querySelector('#copy-number').addEventListener('click', async () => {
      const status = main.querySelector('#copy-status');
      try {
        await navigator.clipboard.writeText(`+${CONFIG.whatsapp.number}`);
        status.textContent = t('contact.copied');
      } catch {
        status.textContent = `+${CONFIG.whatsapp.number}`;
      }
      setTimeout(() => { status.textContent = ''; }, 2500);
    });
  },
};
