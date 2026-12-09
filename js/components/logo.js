// Brand mark: a simple "tree rings" monogram that adapts to the theme.
// PLACEHOLDER: replace with the business's real logo when available.
export function logoMark(cls = 'h-10 w-10') {
  return `<svg class="${cls}" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
    <rect width="40" height="40" rx="12" class="fill-primary"/>
    <g fill="none" class="stroke-primary-ink" stroke-width="1.8" stroke-linecap="round">
      <path d="M11 29c0-6 4-11 9-11s9 5 9 11"/>
      <path d="M15 29c0-3.6 2.2-6.6 5-6.6s5 3 5 6.6"/>
      <path d="M19.2 29c0-1 .4-2 .8-2s.8 1 .8 2"/>
    </g>
    <path d="M20 9v6" fill="none" stroke="rgb(var(--c-oak))" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`;
}
