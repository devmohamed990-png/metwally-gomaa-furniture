// About Us page. Content marked PLACEHOLDER in the translation files must be
// replaced with verified business information before publishing.
import { t, tr, setMeta } from '../i18n/index.js';
import { esc } from '../utils.js';
import { icon, whatsappIcon } from '../components/icons.js';
import { placeholderNote, illustrativeNote } from '../components/cards.js';
import { generalUrl, waLinkAttrs } from '../whatsapp.js';
import { ctaBand } from './home.js';
import { teamSection, ownerSpotlight } from '../components/team.js';

export default {
  render(main) {
    setMeta({ title: t('meta.about.title'), description: t('meta.about.description') });
    const intro = tr('about.intro') || [];
    const values = tr('about.values') || [];
    main.innerHTML = `
    <section class="border-b border-line bg-surface-2">
      <div class="container grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <div>
          <p class="eyebrow">${esc(t('about.eyebrow'))}</p>
          <h1 class="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">${esc(t('about.title'))}</h1>
          <p class="section-lead">${esc(t('about.lead'))}</p>
          <a ${waLinkAttrs(generalUrl())} class="btn btn-wa mt-8">${whatsappIcon('h-5 w-5')}<span>${esc(t('about.cta'))}</span></a>
        </div>
        <div>
          <div class="overflow-hidden rounded-[2rem] shadow-lift">
            <img src="assets/images/products/home-library-shelving-1.webp" alt="${esc(t('about.imageAlt'))}" width="1200" height="900" fetchpriority="high" decoding="async" class="aspect-[4/3] w-full object-cover">
          </div>
          ${illustrativeNote('mt-3')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container grid gap-12 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <h2 class="section-title">${esc(t('about.introTitle'))}</h2>
          <div class="mt-6 space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            ${intro.map((p) => `<p>${esc(p)}</p>`).join('')}
          </div>
          ${placeholderNote('mt-6')}
        </div>
        <aside class="lg:col-span-5">
          <div class="card p-7">
            <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">${icon('hammer', 'h-6 w-6')}</span>
            <h2 class="mt-5 text-2xl font-semibold">${esc(t('about.experienceTitle'))}</h2>
            <p class="mt-3 leading-relaxed text-muted">${esc(t('about.experience'))}</p>
            ${placeholderNote('mt-5')}
          </div>
        </aside>
      </div>
    </section>

    <section class="section bg-surface-2" aria-labelledby="values-title">
      <div class="container">
        <h2 id="values-title" class="section-title">${esc(t('about.valuesTitle'))}</h2>
        <ul class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          ${values.map((v) => `
            <li class="card p-7">
              <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary-soft text-primary">${icon(v.icon, 'h-6 w-6')}</span>
              <h3 class="mt-5 text-xl font-semibold">${esc(v.title)}</h3>
              <p class="mt-2 text-sm leading-relaxed text-muted">${esc(v.text)}</p>
            </li>`).join('')}
        </ul>
      </div>
    </section>
    ${ownerSpotlight()}
    ${teamSection({ bg: 'bg-surface-2' })}
    ${ctaBand()}`;
  },
};
