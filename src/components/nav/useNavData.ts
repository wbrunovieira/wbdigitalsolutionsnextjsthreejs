import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslations } from '@/contexts/TranslationContext';
import { treinoAliadoCopy } from '@/content/treinoAliado';

export interface NavItem {
  name: string;
  path: string;
  subItems?: NavItem[];
  /** Rendered as an amber call-to-action pill instead of a plain link. */
  highlight?: boolean;
  /** Short description shown next to a highlighted item's name. */
  hint?: string;
}

/** The main menu, in order, labelled from the active locale's messages. */
export const useNavData = (): NavItem[] => {
  const m = useTranslations();
  const { language } = useLanguage();
  const taHint = (treinoAliadoCopy[language === 'pt' ? 'pt-BR' : language] || treinoAliadoCopy['pt-BR']).navHint;

  return [
    { name: m.home, path: '/' },
    { name: m.websites, path: '/websites' },
    { name: m.systems || 'Plataformas e Sistemas', path: '/systems', subItems: [] },
    { name: m.automation, path: '/automation', subItems: [] },
    { name: m.ai, path: '/ai', subItems: [] },
    { name: m.projects || 'Projects', path: '/projects', subItems: [] },
    { name: m.blog, path: '/blog', subItems: [] },
    { name: m.contact, path: '/contact', subItems: [] },
    // Product name, the same in every language.
    { name: 'Treino Aliado', path: '/treino-aliado', highlight: true, hint: taHint },
  ];
};
