'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { useBooking } from '../BookingProvider';
import { ArrowUpRight, ArrowRight } from '../Icons';
import styles from './Hero.module.css';

const SLIDES = [
  {
    src: '/hero/slide-1.png',
    alt: 'A wooden boardwalk through palm trees opening to a turquoise beach at Tribe Resort',
  },
  {
    src: '/hero/slide-2.png',
    alt: 'A thatched-roof private villa interior with ocean views at Tribe Resort',
  },
] as const;

const SLIDE_INTERVAL = 6500;

export default function Hero() {
  const { open } = useBooking();
  const heroRef = useRef<HTMLElement | null>(null);
  const layerARef = useRef<HTMLDivElement | null>(null);
  const layerCRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (layerARef.current)
          layerARef.current.style.transform = `translate3d(0, ${y * 0.18}px, 0) scale(1.04)`;
        if (layerCRef.current)
          layerCRef.current.style.transform = `translate3d(0, ${y * 0.08}px, 0)`;
        raf = 0;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActive((v) => (v + 1) % SLIDES.length);
    }, SLIDE_INTERVAL);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className={styles.hero}
      aria-label="Tribe Resort"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div ref={layerARef} className={styles.bg}>
        {SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className={`${styles.slide} ${i === active ? styles.slideActive : ''}`}
            aria-hidden={i !== active}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className={styles.bgImage}
            />
          </div>
        ))}
        <div className={styles.bgVeil} aria-hidden="true" />
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.content}>
          <h1 className={styles.headline} data-reveal data-reveal-delay="1">
            <span className={styles.line}>Rooted in </span>
            <span className={styles.lineItalic}>nature.</span>
            <span className={styles.linePlain}>Defined by</span>
            <span className={styles.lineAccent}>luxury.</span>
          </h1>

          <p className={styles.sub} data-reveal data-reveal-delay="2">
            A luxury resort experience rooted in culture, nature, and connection —
            curated for those who seek more than just a destination.
          </p>

          <div className={styles.actions} data-reveal data-reveal-delay="3">
            <button
              type="button"
              className={styles.primary}
              onClick={() => open()}
            >
              <span>Book Your Stay</span>
              <ArrowUpRight width={18} height={18} />
            </button>
            <a href="#how-it-works" className={styles.secondary}>
              <span>Explore Experiences</span>
              <ArrowRight width={16} height={16} />
            </a>
          </div>

          <ul className={styles.tags} data-reveal data-reveal-delay="4" aria-label="Highlights">
            <li>Private Villas</li>
            <li className={styles.tagDot} aria-hidden="true" />
            <li>Cultural Dining</li>
            <li className={styles.tagDot} aria-hidden="true" />
            <li>Immersive Experiences</li>
          </ul>
        </div>

        {/* Scroll indicator */}
        <div ref={layerCRef} className={styles.scrollHint} aria-hidden="true">
          <span className={styles.scrollLabel}>Scroll</span>
          <span className={styles.scrollLine}>
            <span className={styles.scrollLineFill} />
          </span>
        </div>

        {/* Index marker bottom-right (editorial detail) */}
        <div className={styles.index} aria-hidden="true">
          <span className={styles.indexNum}>0{active + 1}</span>
          <span className={styles.indexLabel}>
            {active === 0 ? 'Arrival' : 'Pavilion'}
          </span>
        </div>

        {/* Slide indicator bar */}
        <div className={styles.slideBar} role="tablist" aria-label="Hero slideshow">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`Show slide ${i + 1} of ${SLIDES.length}`}
              className={`${styles.slideBarItem} ${i === active ? styles.slideBarItemActive : ''}`}
              onClick={() => setActive(i)}
            >
              <span
                className={styles.slideBarFill}
                style={{
                  animationDuration: `${SLIDE_INTERVAL}ms`,
                  animationPlayState: paused ? 'paused' : 'running',
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
