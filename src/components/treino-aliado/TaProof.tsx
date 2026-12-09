import type { TreinoAliadoCopy } from '@/content/treinoAliado';
import Reveal from './Reveal';
import { EYEBROW, GLASS, H2 } from './theme';

// Only the owner-approved testimonial, verbatim and in its original language (pt-BR), no numbers or scale claims.
export default function TaProof({ t }: { t: TreinoAliadoCopy['proof'] }) {
  return (
    <section className="relative px-4 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-4xl">
        <Reveal className="text-center">
          <p className={EYEBROW}>{t.eyebrow}</p>
          <h2 className={`${H2} mt-3`}>{t.title}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <figure className={`${GLASS} relative mt-12 p-8 sm:p-12`}>
            <span aria-hidden className="absolute left-6 top-2 select-none text-8xl font-black leading-none text-[#db9824]/40">“</span>
            <blockquote lang="pt-BR" className="relative pt-8 text-lg leading-relaxed text-white/95 sm:text-xl">
              {t.quote}
            </blockquote>
            <figcaption className="mt-6 text-sm font-semibold text-[#eac17b]">{t.attribution}</figcaption>
          </figure>
          <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-[#ddeef3]/65">{t.builtBy}</p>
        </Reveal>
      </div>
    </section>
  );
}
