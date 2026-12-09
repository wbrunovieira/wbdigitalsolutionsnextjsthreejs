import Link from 'next/link';
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa';
import type { TreinoAliadoCopy } from '@/content/treinoAliado';
import Phone from './Phone';
import Reveal from './Reveal';
import styles from './TreinoAliado.module.css';
import { ACCENT_TEXT, CTA_GHOST, CTA_PRIMARY, EXTERNAL, EYEBROW, TA_HOST, TA_URL, whatsappUrl } from './theme';

export default function TaHero({ t, whatsapp, backLabel }: { t: TreinoAliadoCopy['hero']; whatsapp: string; backLabel: string }) {
  return (
    <section className="relative isolate overflow-hidden px-4 pb-20 pt-28 sm:px-8 lg:pb-28 lg:pt-36">
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-[#122a30] via-[#183e49] to-[#1a0826]" />
      <div aria-hidden className={`${styles.grid} absolute inset-0 -z-10`} />
      <div aria-hidden className={`${styles.blob} absolute -left-24 top-10 -z-10 h-[420px] w-[420px] bg-[#db9824]/25`} />
      <div aria-hidden className={`${styles.blob} absolute -right-24 bottom-0 -z-10 h-[460px] w-[460px] bg-[#3c869a]/35`} />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <Link href="/" className="mb-8 inline-block text-sm text-white/50 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellowcustom">
            {backLabel}
          </Link>
          <Reveal>
            <p className={EYEBROW}>{t.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {t.title} <span className={ACCENT_TEXT}>{t.accent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#ddeef3]/80 sm:text-lg">{t.sub}</p>
          </Reveal>

          <Reveal delay={0.12} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={TA_URL} {...EXTERNAL} className={CTA_PRIMARY}>
              {t.ctaSite}
              <FaArrowRight aria-hidden className="text-xs transition group-hover:translate-x-1" />
            </a>
            <a href={whatsappUrl(whatsapp)} {...EXTERNAL} className={CTA_GHOST}>
              <FaWhatsapp aria-hidden className="text-base text-[#25d366]" />
              {t.ctaWhats}
            </a>
          </Reveal>

          <Reveal delay={0.22} className="mt-10">
            <a
              href={TA_URL}
              {...EXTERNAL}
              aria-label={`${t.urlLabel}: ${TA_HOST}`}
              className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-black/25 px-4 py-3 backdrop-blur transition hover:border-[#db9824]/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellowcustom"
            >
              <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#25d366] shadow-[0_0_12px_#25d366]" />
              <span className="text-[10px] uppercase tracking-widest text-white/45">{t.urlLabel}</span>
              <span className="font-mono text-sm font-semibold text-[#eac17b] sm:text-base">{TA_HOST}</span>
            </a>
          </Reveal>
        </div>

        <div className="relative mx-auto h-[520px] w-full max-w-[420px] sm:h-[600px]">
          <div className={`${styles.floatB} absolute left-0 top-16 w-[44%] -rotate-6 opacity-95`}>
            <Phone audience="personal" alt="" />
          </div>
          <div className={`${styles.floatA} absolute right-0 top-4 z-10 w-[52%] rotate-3`}>
            <Phone audience="jiu" alt="" priority />
          </div>
          <div className={`${styles.floatB} absolute bottom-0 left-[22%] z-20 w-[40%]`}>
            <Phone audience="lutas" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
