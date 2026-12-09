import Link from 'next/link';
import type { NavItem } from './useNavData';

// The highlighted menu item (Treino Aliado) as an amber pill in the top row next to the language switcher, where
// there is room at every desktop width (the link row below is already full at lg in es/it).
const NavCta: React.FC<{ navData: NavItem[]; pathname: string }> = ({ navData, pathname }) => {
  const cta = navData.find((link) => link.highlight);
  if (!cta) return null;
  return (
    <Link
      href={cta.path}
      aria-current={pathname === cta.path ? 'page' : undefined}
      className="whitespace-nowrap rounded-full bg-gradient-to-b from-[#e0ac52] to-[#db9824] px-4 py-1.5 text-xs tracking-widest text-[#122a30] shadow-[0_6px_20px_-6px_rgba(219,152,36,0.8)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_-4px_rgba(219,152,36,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      <span className="font-bold">{cta.name}</span>
      {cta.hint && <span className="font-semibold opacity-70"> · {cta.hint}</span>}
    </Link>
  );
};

export default NavCta;
