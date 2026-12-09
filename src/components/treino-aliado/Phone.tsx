import { TA } from './theme';

// A phone frame around one real screen of the student app (390x844 capture).
export type PhoneAudience = 'jiu' | 'personal' | 'musculacao' | 'lutas' | 'nutricionista' | 'natacao';

// 660w and 900w captures: the browser picks by rendered size and pixel density, so the app's small text stays crisp.
export default function Phone({ audience, alt, priority = false, className = '', sizes = '300px' }: { audience: PhoneAudience; alt: string; priority?: boolean; className?: string; sizes?: string }) {
  const base = `/treino-aliado/app-${audience}`;
  const set = (ext: string) => `${base}-660.${ext} 660w, ${base}-900.${ext} 900w`;
  return (
    <div
      className={`relative aspect-[390/844] overflow-hidden rounded-[2.4rem] border-[6px] shadow-[0_40px_90px_-25px_rgba(0,0,0,0.85)] ${className}`}
      style={{ borderColor: '#0b1a1e', background: TA.petrolDeep }}
    >
      <picture>
        <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
        <img
          src={`${base}-660.webp`}
          srcSet={set('webp')}
          sizes={sizes}
          alt={alt}
          width={660}
          height={1428}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="block h-full w-full object-cover object-top"
        />
      </picture>
      <div aria-hidden className="absolute left-1/2 top-2 h-4 w-20 -translate-x-1/2 rounded-full bg-[#0b1a1e]" />
    </div>
  );
}
