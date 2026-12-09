import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState, type ReactNode } from 'react';

// Fade-up on first view. With reduced motion the content is simply there (information preserved).
// The server HTML carries the hidden initial style, and React keeps a server node's style on hydration, so the
// first client render must match the server (motion path) and the static path only takes over after mount, with
// distinct keys forcing a fresh DOM node. Otherwise reduced-motion visitors would stay stuck at opacity 0.
export default function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (reduce && mounted) return <div key="static" className={className}>{children}</div>;
  return (
    <motion.div
      key="motion"
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
