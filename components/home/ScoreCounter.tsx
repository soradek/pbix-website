'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import s from './home.module.css';
import type { Lang } from './lang';
import { usePrefersReducedMotion } from '@/lib/usePrefersReducedMotion';

const TARGET = 4.92;

export default function ScoreCounter({ lang = 'pl' }: { lang?: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = usePrefersReducedMotion();
  const [animValue, setValue] = useState(0);
  const [animDone, setDone] = useState(false);
  // Reduced motion: jump straight to the final score once visible
  const value = reduced && inView ? TARGET : animValue;
  const done = animDone || (reduced && inView);

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, TARGET, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setValue,
      onComplete: () => setDone(true),
    });
    return () => controls.stop();
  }, [inView, reduced]);

  const pct = (value / 5) * 100;

  return (
    <div ref={ref}>
      <div className={s.scoreValue}>
        {/* Static value in the server HTML; the animated counter below starts at 0 */}
        <span className={s.srOnly}>{lang === 'en' ? 'Average rating 4.92/5' : 'Średnia ocena 4,92/5'}</span>
        <span aria-hidden="true">{lang === 'en' ? value.toFixed(2) : value.toFixed(2).replace('.', ',')}</span>
        <small aria-hidden="true">/5</small>
      </div>
      <div className={s.scoreTrack} aria-hidden="true">
        <span className={`${s.scoreFill} ${done ? s.scoreFillDone : ''}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
