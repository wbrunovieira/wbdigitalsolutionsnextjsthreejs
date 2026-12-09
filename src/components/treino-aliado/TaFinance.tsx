import { FaCheck } from 'react-icons/fa';
import type { TreinoAliadoCopy } from '@/content/treinoAliado';
import Reveal from './Reveal';
import { ACCENT_TEXT, EYEBROW, GLASS, H2 } from './theme';

function Shot({ name, alt, className = '' }: { name: 'numeros' | 'recebimentos'; alt: string; className?: string }) {
  const base = `/treino-aliado/fin-${name}-960`;
  return (
    <div className={`overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_80px_-25px_rgba(0,0,0,0.8)] ${className}`}>
      <div aria-hidden className="flex items-center gap-1.5 border-b border-white/10 bg-[#0b1a1e] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
      </div>
      <picture>
        <source type="image/avif" srcSet={`${base}.avif`} />
        <img src={`${base}.webp`} alt={alt} loading="lazy" decoding="async" className="block h-auto w-full" />
      </picture>
    </div>
  );
}

export default function TaFinance({ t }: { t: TreinoAliadoCopy['finance'] }) {
  return (
    <section className="relative isolate overflow-hidden px-4 py-24 sm:px-8 lg:py-32">
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-[#183e49]/60 to-transparent" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        <div>
          <Reveal>
            <p className={EYEBROW}>{t.eyebrow}</p>
            <h2 className={`${H2} mt-3`}>
              {t.title} <span className={ACCENT_TEXT}>{t.accent}</span>
            </h2>
            <p className="mt-4 max-w-lg text-[#ddeef3]/70">{t.sub}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <ul className={`${GLASS} mt-8 list-none space-y-4 p-6`}>
              {t.points.map((point) => (
                <li key={point} className="flex items-start gap-3 text-white/90">
                  <span aria-hidden className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#db9824] text-[10px] text-[#122a30]">
                    <FaCheck />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="relative">
          <Shot name="numeros" alt={t.altNumbers} />
          <Shot name="recebimentos" alt={t.altReceipts} className="-mt-10 ml-8 sm:ml-16" />
        </Reveal>
      </div>
    </section>
  );
}
