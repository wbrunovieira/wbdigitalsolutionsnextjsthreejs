import { useState } from 'react';
import type { TreinoAliadoCopy } from '@/content/treinoAliado';
import Phone, { type PhoneAudience } from './Phone';
import Reveal from './Reveal';
import { ACCENT_TEXT, EYEBROW, GLASS, H2 } from './theme';

// Same order as the copy's `screens`.
const AUDIENCES: PhoneAudience[] = ['jiu', 'personal', 'lutas', 'musculacao', 'nutricionista', 'natacao'];

export default function TaApp({ t }: { t: TreinoAliadoCopy['app'] }) {
  const [active, setActive] = useState(0);
  const screen = t.screens[active];

  return (
    <section className="relative px-4 py-24 sm:px-8 lg:py-32">
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="mx-auto w-full max-w-[290px] lg:order-2">
          <div className="relative">
            <div aria-hidden className="absolute -inset-10 -z-10 rounded-full bg-[#3c869a]/30 blur-[90px]" />
            <Phone key={active} audience={AUDIENCES[active]} alt={screen.alt} className="transition-opacity duration-300" />
          </div>
        </Reveal>

        <div className="lg:order-1">
          <Reveal>
            <p className={EYEBROW}>{t.eyebrow}</p>
            <h2 className={`${H2} mt-3`}>
              {t.title} <span className={ACCENT_TEXT}>{t.accent}</span>
            </h2>
            <p className="mt-4 max-w-lg text-[#ddeef3]/70">{t.sub}</p>
          </Reveal>

          <div role="group" aria-label={t.eyebrow} className="mt-8 flex flex-wrap gap-2">
            {t.screens.map((s, i) => (
              <button
                key={s.niche}
                type="button"
                aria-pressed={i === active}
                onClick={() => setActive(i)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellowcustom ${
                  i === active
                    ? 'border-transparent bg-gradient-to-b from-[#e0ac52] to-[#db9824] text-[#122a30]'
                    : 'border-white/15 bg-white/[0.04] text-white/80 hover:border-white/40'
                }`}
              >
                {s.niche}
              </button>
            ))}
          </div>

          <div className={`${GLASS} mt-6 p-6`} aria-live="polite">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#eac17b]">{screen.label}</p>
            <p className="mt-2 text-lg leading-relaxed text-white">{screen.caption}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
