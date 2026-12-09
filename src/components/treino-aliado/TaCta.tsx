import { FaArrowRight, FaWhatsapp } from 'react-icons/fa';
import type { TreinoAliadoCopy } from '@/content/treinoAliado';
import Reveal from './Reveal';
import styles from './TreinoAliado.module.css';
import { ACCENT_TEXT, CTA_GHOST, CTA_PRIMARY, EXTERNAL, H2, TA_HOST, TA_URL, whatsappUrl } from './theme';

export default function TaCta({ t, whatsapp }: { t: TreinoAliadoCopy['cta']; whatsapp: string }) {
  return (
    <section className="relative isolate overflow-hidden px-4 pb-28 pt-16 sm:px-8">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] border border-[#3c869a]/40 p-10 text-center sm:p-16" style={{ background: 'linear-gradient(160deg, #1f5361 0%, #183e49 55%, #122a30 100%)' }}>
        <div aria-hidden className={`${styles.blob} absolute -right-20 -top-24 h-72 w-72 bg-[#db9824]/30`} />
        <div aria-hidden className={`${styles.grid} absolute inset-0 opacity-60`} />
        <Reveal className="relative">
          <h2 className={H2}>
            {t.title} <span className={ACCENT_TEXT}>{t.accent}</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[#ddeef3]/80">{t.sub}</p>
          <a href={TA_URL} {...EXTERNAL} className="mt-8 inline-block font-mono text-2xl font-bold text-[#eac17b] underline decoration-[#db9824]/50 underline-offset-8 transition hover:decoration-[#db9824] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellowcustom sm:text-4xl">
            {TA_HOST}
          </a>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={TA_URL} {...EXTERNAL} className={CTA_PRIMARY}>
              {t.ctaSite}
              <FaArrowRight aria-hidden className="text-xs transition group-hover:translate-x-1" />
            </a>
            <a href={whatsappUrl(whatsapp)} {...EXTERNAL} className={CTA_GHOST}>
              <FaWhatsapp aria-hidden className="text-base text-[#25d366]" />
              {t.ctaWhats}
            </a>
          </div>
          <p className="mt-6 text-xs text-white/50">{t.note}</p>
        </Reveal>
      </div>
    </section>
  );
}
