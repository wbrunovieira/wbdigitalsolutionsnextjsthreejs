import Head from 'next/head';
import PageHead from '@/components/PageHead';
import TaApp from '@/components/treino-aliado/TaApp';
import TaCta from '@/components/treino-aliado/TaCta';
import TaFeatures from '@/components/treino-aliado/TaFeatures';
import TaFinance from '@/components/treino-aliado/TaFinance';
import TaHero from '@/components/treino-aliado/TaHero';
import TaProof from '@/components/treino-aliado/TaProof';
import TaRibbon from '@/components/treino-aliado/TaRibbon';
import { TA_URL } from '@/components/treino-aliado/theme';
import { treinoAliadoCopy } from '@/content/treinoAliado';
import { useLanguage } from '@/contexts/LanguageContext';
import { makeI18nStaticProps } from '@/lib/i18n';

// Per-locale static generation, same as the other marketing pages.
export const getStaticProps = makeI18nStaticProps();

export default function TreinoAliadoPage() {
  const { language } = useLanguage();
  const lang = language === 'pt' ? 'pt-BR' : language;
  const t = treinoAliadoCopy[lang] || treinoAliadoCopy['pt-BR'];

  // SoftwareApplication JSON-LD: no Offer (the price is quoted by business size) and no ratings.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Treino Aliado',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, Android, iOS',
    url: TA_URL,
    description: t.metaDescription,
    publisher: { '@type': 'Organization', name: 'WB Digital Solutions', url: 'https://www.wbdigitalsolutions.com' },
  };

  return (
    <>
      <PageHead pageKey="treinoAliado" customTitle={t.metaTitle} customDescription={t.metaDescription} />
      <Head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      </Head>
      <div className="relative bg-[#1a0826]">
        <TaHero t={t.hero} whatsapp={t.whatsappMessage} backLabel={t.back} />
        <TaRibbon items={t.ribbon} />
        <TaFeatures t={t.features} />
        <TaApp t={t.app} />
        <TaFinance t={t.finance} />
        <TaProof t={t.proof} />
        <TaCta t={t.cta} whatsapp={t.whatsappMessage} />
      </div>
    </>
  );
}
