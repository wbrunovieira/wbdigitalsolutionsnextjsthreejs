import type { IconType } from 'react-icons';
import { FaCalendarCheck, FaCubes, FaLayerGroup, FaMobileAlt, FaUserClock } from 'react-icons/fa';
import { FaPix } from 'react-icons/fa6';
import type { TreinoAliadoCopy } from '@/content/treinoAliado';
import Reveal from './Reveal';
import { ACCENT_TEXT, EYEBROW, GLASS, H2 } from './theme';

// Same order as the copy's `items`.
const ICONS: IconType[] = [FaCalendarCheck, FaPix, FaMobileAlt, FaCubes, FaUserClock, FaLayerGroup];
// Bento layout on desktop: the first and fourth cards are wider.
const SPAN = ['lg:col-span-2', '', '', 'lg:col-span-2', '', ''];

export default function TaFeatures({ t }: { t: TreinoAliadoCopy['features'] }) {
  return (
    <section className="relative px-4 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className={EYEBROW}>{t.eyebrow}</p>
          <h2 className={`${H2} mt-3`}>
            {t.title} <span className={ACCENT_TEXT}>{t.accent}</span>
          </h2>
        </Reveal>

        <ul className="mt-14 grid list-none gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.items.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <li key={item.title} className={SPAN[i]}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <article className={`${GLASS} group relative h-full overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:border-[#db9824]/40 hover:bg-white/[0.07]`}>
                    <div aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#db9824]/0 blur-3xl transition duration-500 group-hover:bg-[#db9824]/25" />
                    <span className="mb-5 grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#e0ac52] to-[#db9824] text-lg text-[#122a30]">
                      <Icon aria-hidden />
                    </span>
                    <h3 className="text-lg font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#ddeef3]/70">{item.text}</p>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
