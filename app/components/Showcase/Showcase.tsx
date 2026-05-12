'use client';

import Image from 'next/image';
import type { SVGProps } from 'react';
import { useEffect, useRef } from 'react';
import { ArrowRight, Leaf, MapPin } from '../Icons';
import styles from './Showcase.module.css';

function IconBedTiny(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M3 13v8M21 13v8M4 13h16" />
      <path d="M4 13V9a2 2 0 012-2h2v6M14 13V7h2a2 2 0 012 2v4" />
    </svg>
  );
}

function IconMaxArea(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <rect x="5.5" y="5.5" width="13" height="13" rx="1" />
      <path d="M9 9h6v6H9z" opacity="0.35" />
    </svg>
  );
}

function IconTrees(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M12 22V12M12 10a4 4 0 018-4c0 2.5-2 4-4 6M12 10a4 4 0 00-8-4c0 3 3 6 8 14" />
    </svg>
  );
}

function IconStone(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={1.25} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...props}>
      <path d="M4 17l4-11 8 14H4z" />
    </svg>
  );
}

const TILES = [
  {
    src: '/showcase/master-suite.png',
    alt: 'A luxurious tropical master bedroom with woven headboard, white linens, palm accents, and balcony garden view',
    cap: 'Master Suite',
    writeUp:
      'Warm timber, woven wall art, and a private garden terrace — a quiet suite made for mornings without an alarm.',
    tone: 'A',
    features: [
      { Icon: IconBedTiny, text: '1 king bed' },
      { Icon: IconTrees, text: 'Garden terrace' },
      { Icon: IconMaxArea, text: '62 m²' },
    ],
  },
  {
    src: '/showcase/coastal-room.png',
    alt: 'A bright twin guest room with white linens, woven accents, desk, and balcony overlooking the ocean',
    cap: 'Ocean Room',
    writeUp:
      'Two beds, a sunlit desk, and glass doors that frame the tide. Designed for families and friends who share the view.',
    tone: 'B',
    features: [
      { Icon: IconBedTiny, text: '2 queen beds' },
      { Icon: MapPin, text: 'Ocean view' },
      { Icon: IconMaxArea, text: '48 m²' },
    ],
  },
  {
    src: '/showcase/bamboo-bedroom.png',
    alt: 'A thatched tropical bedroom with bamboo bed frame, woven bench, jute rug, and lush plants opening to the garden',
    cap: 'Bamboo Villa',
    writeUp:
      'Thatch overhead, jute underfoot, and foliage at arm\'s length — a lofted, indoor-outdoor sleep space in the canopy.',
    tone: 'C',
    features: [
      { Icon: IconBedTiny, text: '1 king bed' },
      { Icon: Leaf, text: 'Canopy loft' },
      { Icon: IconMaxArea, text: '55 m²' },
    ],
  },
  {
    src: '/showcase/bath-house.png',
    alt: 'An open-air tropical bath house with freestanding tub, stone vanity, woven ceiling, and ocean deck view',
    cap: 'Bath House',
    writeUp:
      'A sculptural tub, stone vanity, and a deck that spills toward the horizon — bathing turned into ceremony.',
    tone: 'A',
    features: [
      { Icon: IconStone, text: 'Soaking tub' },
      { Icon: MapPin, text: 'Ocean deck' },
      { Icon: IconMaxArea, text: '32 m²' },
    ],
  },
  {
    src: '/showcase/open-air-bath.png',
    alt: 'A private open-air stone shower with copper fixtures, climbing vines, terracotta floor, and natural daylight',
    cap: 'Garden Bath',
    writeUp:
      'Hand-hewn stone, copper rainheads, and vines that soften the light — rinse off still salty from the sea.',
    tone: 'B',
    features: [
      { Icon: IconTrees, text: 'Open-air' },
      { Icon: Leaf, text: 'Stone garden' },
      { Icon: IconMaxArea, text: '24 m²' },
    ],
  },
  {
    src: '/showcase/kitchen.png',
    alt: 'Chefs preparing a dish in a bright stainless-steel resort kitchen with woks over open flame',
    cap: "Chef's Kitchen",
    writeUp:
      'Where the menu meets the flame — our crew plates the island’s flavours before they reach your table.',
    tone: 'C',
    features: [
      { Icon: IconStone, text: 'Chef’s pass' },
      { Icon: MapPin, text: 'Adjacent dining' },
      { Icon: IconMaxArea, text: '45 m²' },
    ],
  },
] as const;

export default function Showcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const tileRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const sec = sectionRef.current;
        if (!sec) {
          raf = 0;
          return;
        }
        const rect = sec.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = 1 - (rect.top + rect.height / 2) / (vh + rect.height / 2);
        const clamped = Math.max(-0.5, Math.min(1, progress));

        tileRefs.current.forEach((el, i) => {
          if (!el) return;
          const speed = [16, -22, 12, -10, 24, -18][i % 6];
          el.style.transform = `translate3d(0, ${clamped * speed}px, 0)`;
        });
        raf = 0;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="showcase"
      ref={sectionRef}
      className={styles.section}
      aria-labelledby="showcase-heading"
    >
      <span className={styles.decorTopLeft} aria-hidden="true" />
      <span className={styles.decorTopRight} aria-hidden="true" />

      <div className={`container ${styles.shell}`}>
        <header className={styles.intro}>
          <div className={styles.introIconWrap} aria-hidden="true">
            <Leaf width={28} height={28} strokeWidth={1} className={styles.introIcon} />
          </div>
          <h2 id="showcase-heading" className={styles.introTitle} data-reveal>
            Stay in style, wake to nature
          </h2>
          <p className={styles.introSub} data-reveal data-reveal-delay="1">
            Curated stays designed for comfort, connection, and unforgettable views.
          </p>
          <div className={styles.divider} aria-hidden="true">
            <span className={styles.dividerLine} />
            <span className={styles.dividerDiamond} />
            <span className={styles.dividerLine} />
          </div>
        </header>

        <div className={styles.grid}>
          {TILES.map((t, i) => (
            <article
              key={t.src}
              ref={(el) => {
                tileRefs.current[i] = el;
              }}
              className={`${styles.cardParallax} ${styles[`tone${t.tone}`]}`}
            >
              <div className={styles.cardLift}>
                <div className={styles.cardMedia}>
                  <Image
                    src={t.src}
                    alt={t.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                    className={styles.cardImg}
                  />
                  <span className={styles.badge}>
                    <Leaf width={13} height={13} strokeWidth={1.2} className={styles.badgeIcon} aria-hidden />
                    <span className={styles.badgeText}>{t.cap}</span>
                  </span>
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.cardRow}>
                    <div className={styles.cardCopy}>
                      <h3 className={styles.cardTitle}>{t.cap}</h3>
                      <p className={styles.cardDesc}>{t.writeUp}</p>
                    </div>
                    <a
                      href="#pricing"
                      className={styles.cardArrow}
                      aria-label={`Explore ${t.cap}`}
                    >
                      <ArrowRight width={18} height={18} strokeWidth={1.6} />
                    </a>
                  </div>

                  <ul className={styles.features} aria-label="Room highlights">
                    {t.features.map((f) => (
                      <li key={f.text} className={styles.feature}>
                        <span className={styles.featureIcon}>
                          <f.Icon width={16} height={16} />
                        </span>
                        <span className={styles.featureText}>{f.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.ctaWrap} data-reveal data-reveal-delay="3">
          <a href="#pricing" className={styles.cta}>
            Explore all stays
            <ArrowRight width={18} height={18} strokeWidth={1.6} className={styles.ctaIcon} aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
