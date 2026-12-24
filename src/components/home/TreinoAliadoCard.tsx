'use client';
import Link from 'next/link';
import { FaArrowRight } from 'react-icons/fa';
import Phone from '@/components/treino-aliado/Phone';
import Reveal from '@/components/treino-aliado/Reveal';
import { ACCENT_TEXT, EXTERNAL, EYEBROW, TA_HOST, TA_URL } from '@/components/treino-aliado/theme';
import { treinoAliadoCopy } from '@/content/treinoAliado';
import { useLanguage } from '@/contexts/LanguageContext';

// Home call-out for WB's own product, in its petrol + amber brand. Points to the dedicated /treino-aliado page and
// shows the product URL, since gym owners reached from the business card look for exactly that.
const TreinoAliadoCard: React.FC = () => {
  const { language } = useLanguage();
  const lang = language === 'pt' ? 'pt-BR' : language;
  const t = (treinoAliadoCopy[lang] || treinoAliadoCopy['pt-BR']).homeCard;

  return (
    // z-[17] keeps the card above the fixed 3D computer layers (canvas z-5, hero drag zone z-15, drag hint z-16) that
    // would otherwise draw over it and swallow clicks while the hero is still the active section, and below the nav (z-20).
    <section className="relative z-[17] w-full px-6 py-20 sm:py-28">
      <Reveal className="relative mx-auto w-full max-w-5xl">
      <div
        className="relative overflow-hidden rounded-[2rem] border border-[#3c869a]/40 shadow-2xl shadow-black/40"
        style={{ background: 'linear-gradient(160deg, #1f5361 0%, #183e49 55%, #122a30 100%)' }}
      >
        <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#db9824]/25 blur-[100px]" />
        <div className="relative p-8 sm:p-12 md:min-h-[420px] md:pr-[340px]">
          <div>
            <p className={EYEBROW}>{t.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">
              {t.title} <span className={ACCENT_TEXT}>{t.accent}</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#ddeef3]/80 sm:text-base">{t.text}</p>

            <ul className="mt-5 flex list-none flex-wrap gap-2">
              {t.chips.map((chip) => (
                <li key={chip} className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-semibold text-[#ddeef3]/85">
                  {chip}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Link
                href="/treino-aliado"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#e0ac52] to-[#db9824] px-6 py-3.5 text-sm font-bold text-[#122a30] shadow-[0_10px_40px_-10px_rgba(219,152,36,0.7)] transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#122a30]"
              >
                {t.cta}
                <FaArrowRight aria-hidden className="text-xs transition group-hover:translate-x-1" />
              </Link>
              <a
                href={TA_URL}
                {...EXTERNAL}
                className="font-mono text-sm font-semibold text-[#eac17b] underline decoration-[#db9824]/50 underline-offset-4 transition hover:decoration-[#db9824] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellowcustom"
              >
                {TA_HOST}
                {t.siteNote && <span className="ml-1.5 text-xs font-normal text-white/60 no-underline">{t.siteNote}</span>}
              </a>
            </div>
          </div>

          {/* Bleeds off the card's bottom edge so the visible part is shown large enough to read. */}
          <div className="absolute right-10 top-10 hidden w-[270px] md:block" aria-hidden>
            <Phone audience="jiu" alt="" className="rotate-3" sizes="270px" />
          </div>
        </div>
      </div>
      </Reveal>
    </section>
  );
};

export default TreinoAliadoCard;
