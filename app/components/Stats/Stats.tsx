'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Stats.module.css';

type Stat = {
  prefix?: string;
  value: number;
  suffix?: string;
  label: string;
  detail: string;
};

const STATS: readonly Stat[] = [
  { value: 5, suffix: '.0', label: 'Five-Star Rated Experience', detail: 'Awarded by Travel + Leisure, three years running.' },
  { prefix: '', value: 1000, suffix: '+', label: 'Guests Hosted', detail: 'From 42 countries, returning at a 38% rate annually.' },
  { value: 98, suffix: '%', label: 'Guest Satisfaction', detail: 'Based on post-stay surveys across 412 verified stays.' },
  { value: 26, suffix: '', label: 'Private Villas', detail: 'No two alike — sculpted into the landscape, never imposed on it.' },
];

function useCountUp(target: number, start: boolean, duration = 1600) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!start) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setVal(target);
      return;
    }
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start, duration]);
  return val;
}

function StatCard({ stat, index, start }: { readonly stat: Stat; readonly index: number; readonly start: boolean }) {
  const v = useCountUp(stat.value, start);
  return (
    <div className={styles.stat} data-reveal data-reveal-delay={index + 1}>
      <span className={styles.num}>
        {stat.prefix ?? ''}
        {v.toLocaleString()}
        <span className={styles.suffix}>{stat.suffix ?? ''}</span>
      </span>
      <p className={styles.label}>{stat.label}</p>
      <p className={styles.detail}>{stat.detail}</p>
      <span className={styles.idx} aria-hidden="true">
        0{index + 1}
      </span>
    </div>
  );
}

export default function Stats() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [start, setStart] = useState(false);

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setStart(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );
    io.observe(sec);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="stats"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="stats-heading"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.head}>
          <p className="eyebrow eyebrow--gold" data-reveal>
            By the numbers
          </p>
          <h2 id="stats-heading" className={styles.heading} data-reveal data-reveal-delay="1">
            Quiet measures of <em>extraordinary</em>.
          </h2>
        </div>

        <div className={styles.grid}>
          {STATS.map((s, i) => (
            <StatCard key={s.label} stat={s} index={i} start={start} />
          ))}
        </div>
      </div>
    </section>
  );
}
