// Tokens of the /treino-aliado page: Treino Aliado's own brand (petrol + amber) layered on the WB purple site.

export const TA_URL = 'https://treinoaliado.com.br';
export const TA_HOST = 'treinoaliado.com.br';
const WHATSAPP_NUMBER = '5511982864581';

export const TA = {
  petrolDeep: '#122a30',
  petrol: '#183e49',
  petrolMid: '#1f5361',
  teal: '#3c869a',
  amber: '#db9824',
  amberLight: '#e0ac52',
  amberSoft: '#eac17b',
  mist: '#ddeef3',
} as const;

// External links always open in a new tab (CLAUDE.md rule 9).
export const EXTERNAL = { target: '_blank', rel: 'noopener noreferrer' } as const;

export const whatsappUrl = (message: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Dark petrol text on the amber fill (AAA contrast) and a mirrored focus ring.
export const CTA_PRIMARY =
  'group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-[#122a30] ' +
  'bg-gradient-to-b from-[#e0ac52] to-[#db9824] shadow-[0_10px_40px_-10px_rgba(219,152,36,0.7)] transition ' +
  'hover:-translate-y-0.5 hover:shadow-[0_14px_44px_-8px_rgba(219,152,36,0.85)] ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#122a30]';

export const CTA_GHOST =
  'inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 ' +
  'text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10 ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellowcustom focus-visible:ring-offset-2 focus-visible:ring-offset-[#122a30]';

export const GLASS = 'rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-xl';
export const EYEBROW = 'text-xs font-semibold uppercase tracking-[0.22em] text-[#eac17b]';
export const H2 = 'text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl';
export const ACCENT_TEXT = 'bg-gradient-to-r from-[#eac17b] via-[#db9824] to-[#e0ac52] bg-clip-text text-transparent';
