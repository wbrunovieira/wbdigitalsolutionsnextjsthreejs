'use client';
import React, { useEffect, useState } from 'react';

interface TocItem {
  id: string;
  title: string;
}

interface BlogTocProps {
  items: TocItem[];
  label: string;
  /** id of the article element; the rail is shown only while it is on screen. */
  articleId: string;
}

const LINK_BASE = 'block border-l-2 py-1.5 pl-4 text-sm leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellowcustom';
const LINK_ACTIVE = 'border-yellowcustom font-semibold text-white';
const LINK_IDLE = 'border-white/15 text-white/60 hover:border-white/50 hover:text-white';
const OBSERVER_MARGIN = '-20% 0px -65% 0px';

/** Sticky "in this article" rail, shown only where the viewport has spare width. */
const BlogToc: React.FC<BlogTocProps> = ({ items, label, articleId }) => {
  const [active, setActive] = useState(items[0]?.id ?? '');
  const [inView, setInView] = useState(false);

  // body and html both clip overflow-x, which breaks position: sticky, so the
  // rail is fixed and tied to the article's visibility instead.
  useEffect(() => {
    const article = document.getElementById(articleId);
    if (!article) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: '-120px 0px 0px 0px' });
    observer.observe(article);
    return () => observer.disconnect();
  }, [articleId]);

  useEffect(() => {
    const targets = items.map((i) => document.getElementById(i.id)).filter((el): el is HTMLElement => !!el);
    if (!targets.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: OBSERVER_MARGIN },
    );
    targets.forEach((t) => observer.observe(t));
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 3) return null;

  return (
    <div className="hidden w-60 shrink-0 xl:block">
    <aside
      className={`fixed top-36 ml-[288px] w-60 transition-opacity duration-300 motion-reduce:transition-none ${inView ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      style={{ left: '50%' }}
      aria-label={label}
    >
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-yellowcustom">{label}</p>
      <nav>
        <ul className="space-y-0.5">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? 'location' : undefined}
                className={`${LINK_BASE} ${active === item.id ? LINK_ACTIVE : LINK_IDLE}`}
              >
                {item.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
    </div>
  );
};

export default BlogToc;
