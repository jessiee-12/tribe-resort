'use client';

import Image from 'next/image';
import { useBooking } from '../BookingProvider';
import { ArrowUpRight, Check } from '../Icons';
import styles from './Pricing.module.css';

type Pkg = {
  id: string;
  tier: string;
  name: string;
  price: string;
  unit: string;
  blurb: string;
  duration: string;
  includes: string[];
  image: string;
  alt: string;
  highlighted?: boolean;
};

const PACKAGES: readonly Pkg[] = [
  {
    id: 'signature',
    tier: 'Tier I',
    name: 'Signature Stay',
    price: 'GHS 1,840',
    unit: 'per night',
    blurb:
      'Warm timber, woven wall art, and linen-draped calm — a tropical bedroom where the doors open to palms and the day starts without an alarm.',
    duration: '3-night minimum',
    includes: [
      'One-bedroom suite — rattan headboard, layered linens & garden views',
      'Ensuite bath with rain shower & private terrace access',
      'Hand-loomed textiles, artisan lighting & curated bedside reading',
      'Daily breakfast & one cultural dinner',
      'Welcome ceremony & concierge support',
    ],
    image: '/pricing/signature-bedroom.png',
    alt: 'Woven-headboard master bedroom with wood beams, tropical accents and doors opening to palms',
  },
  {
    id: 'premium',
    tier: 'Tier II',
    name: 'Premium Escape',
    price: 'GHS 3,420',
    unit: 'per night',
    blurb:
      'Stone, warm timber, and layered light — a two-bedroom pavilion where the primary suite feels carved from the landscape: quiet rugs, backlit glass, and slow evenings that begin the moment you step inside.',
    duration: '5-night minimum',
    includes: [
      'Two-bedroom Pavilion Villa — stone feature wall, timber slats & plunge pool',
      'Full board with chef’s tasting menu',
      'Two private cultural experiences',
      'In-villa spa treatment (60 min) in your serene bath suite',
      'Private airport transfer',
      'Complimentary photography session',
    ],
    image: '/pricing/premium-bedroom.png',
    alt: 'Organic-modern two-bedroom suite with stone wall, wood slats, platform bed and backlit vanity',
    highlighted: true,
  },
  {
    id: 'private',
    tier: 'Tier III',
    name: 'Exclusive Private Retreat',
    price: 'On request',
    unit: 'bespoke',
    blurb:
      'A full-pavilion buyout where every bedroom opens to sea air — vaulted thatch, crisp linens on twin and king suites, and hammocks just beyond the doors while your chef and curator shape each day.',
    duration: '7-night minimum',
    includes: [
      'Four-bedroom Mara Pavilion — thatched great room, deck loungers & full takeover',
      'Personal chef & private kitchen beside open-air dining',
      'Dedicated cultural curator for ceremonies, walks & private hosts',
      'All-inclusive bespoke itinerary & nightly turndown rituals',
      'Private flight transfer',
      'Wellness program tailored to you — spa in-suite or on the deck',
      'Lifetime Tribe membership',
    ],
    image: '/pricing/private-retreat-bedroom.png',
    alt: 'Tropical pavilion bedroom with twin platform beds, thatched ceiling and hammock terrace beyond sliding doors',
  },
];

export default function Pricing() {
  const { open } = useBooking();
  return (
    <section id="pricing" className={styles.section} aria-labelledby="pricing-heading">
      <div className={`container ${styles.head}`}>
        <div className={styles.headLeft}>
          <p className="eyebrow eyebrow--gold" data-reveal>
            Stay Packages
          </p>
          <h2 id="pricing-heading" className={styles.heading} data-reveal data-reveal-delay="1">
            Three ways to <em>belong</em>.
          </h2>
        </div>
      </div>

      <div className={`container ${styles.grid}`}>
        {PACKAGES.map((p, i) => (
          <article
            key={p.id}
            className={`${styles.card} ${p.highlighted ? styles.cardFeatured : ''}`}
            data-reveal
            data-reveal-delay={i + 1}
          >
            {p.highlighted && (
              <span className={styles.badge}>
                <span className={styles.badgeDot} aria-hidden="true" />
                Most chosen · 2026
              </span>
            )}
            <div className={styles.cardMedia}>
              <Image
                src={p.image}
                alt={p.alt}
                fill
                sizes="(max-width: 980px) 100vw, 33vw"
              />
            </div>
            <div className={styles.cardBody}>
              <span className={styles.tier}>{p.tier}</span>
              <h3 className={styles.name}>{p.name}</h3>
              <p className={styles.blurb}>{p.blurb}</p>

              <div className={styles.priceRow}>
                <span className={styles.price}>{p.price}</span>
                <span className={styles.unit}>{p.unit}</span>
              </div>
              <p className={styles.duration}>{p.duration}</p>

              <ul className={styles.includes}>
                {p.includes.map((item) => (
                  <li key={item}>
                    <Check width={14} height={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`${styles.cta} ${p.highlighted ? styles.ctaFeatured : ''}`}
                onClick={() => open(p.name)}
              >
                <span>Reserve {p.name}</span>
                <ArrowUpRight width={14} height={14} />
              </button>
            </div>
          </article>
        ))}
      </div>

      <p className={styles.note}>
        All packages are subject to availability. Rates exclude local taxes and
        levies. Bespoke buy-outs available for groups of eight or more — please
        speak directly with our concierge.
      </p>
    </section>
  );
}
