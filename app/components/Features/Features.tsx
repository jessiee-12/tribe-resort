import Image from 'next/image';
import type { ComponentType, SVGProps } from 'react';
import { Villa, Compass, Leaf, Concierge, ArrowUpRight } from '../Icons';
import styles from './Features.module.css';

type Feature = {
  num: string;
  title: string;
  italic: string;
  body: string;
  meta: string[];
  image: string;
  alt: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const FEATURES: readonly Feature[] = [
  {
    num: '01',
    title: 'Private Luxury',
    italic: 'Villas',
    body:
      'Twenty-six standalone villas, each shaped from the land they rest on. Open-air living rooms, private plunge pools, hand-loomed textiles, and uninterrupted horizons — designed for slowness and intention.',
    meta: ['Up to 4 bedrooms', 'Plunge pool', 'Outdoor shower', 'Butler on call'],
    image: 'https://picsum.photos/seed/tribe-villa/1100/1300',
    alt: 'Open-air private villa with plunge pool at golden hour',
    Icon: Villa,
  },
  {
    num: '02',
    title: 'Cultural',
    italic: 'Experiences & Events',
    body:
      'Storytelling dinners with master chefs, ceremonial nights with local elders, drumming circles at dusk, and craft sessions with artisans. Each evening unfolds as a curated chapter, never a routine.',
    meta: ['Chef’s table', 'Heritage tours', 'Ceremonies', 'Live performances'],
    image: 'https://picsum.photos/seed/tribe-culture/1100/1300',
    alt: 'A communal cultural dining experience under hanging lanterns',
    Icon: Compass,
  },
  {
    num: '03',
    title: 'Nature-Integrated',
    italic: 'Architecture',
    body:
      'Buildings rise out of the landscape, never against it. Local stone, reclaimed wood, and hand-thatched roofing. Every line of sight frames a tree, a horizon, a body of water — design that disappears.',
    meta: ['Locally-sourced materials', 'Carbon-conscious', 'Indigenous gardens', 'Dark-sky reserve'],
    image: 'https://picsum.photos/seed/tribe-nature/1100/1300',
    alt: 'A nature-integrated villa nested among indigenous trees',
    Icon: Leaf,
  },
  {
    num: '04',
    title: 'Personalized',
    italic: 'Concierge',
    body:
      'A single point of contact who knows your name before arrival. From private flights to bespoke itineraries, anniversary surprises to last-minute changes — your concierge moves quietly in the background, always one step ahead.',
    meta: ['24/7 availability', 'Private transfers', 'Bespoke itineraries', 'Discreet service'],
    image: 'https://picsum.photos/seed/tribe-concierge/1100/1300',
    alt: 'A concierge attending to a guest at the resort lobby',
    Icon: Concierge,
  },
];

export default function Features() {
  return (
    <section id="features" className={styles.section} aria-labelledby="features-heading">
      <div className={`container ${styles.head}`}>
        <p className="eyebrow eyebrow--gold" data-reveal>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <span className={styles.kickerLine} />
            The Tribe Difference
          </span>
        </p>
        <h2 id="features-heading" className={styles.heading} data-reveal data-reveal-delay="1">
          Four pillars that define <em>belonging</em> — not just staying.
        </h2>
        <p className={styles.lead} data-reveal data-reveal-delay="2">
          Every detail at Tribe is engineered to dissolve the line between guest
          and place. We don't host visitors. We invite kin.
        </p>
      </div>

      <div className={`container ${styles.list}`}>
        {FEATURES.map((f, idx) => {
          const flipped = idx % 2 === 1;
          return (
            <article
              key={f.num}
              className={`${styles.item} ${flipped ? styles.flipped : ''}`}
              data-reveal
            >
              <div className={styles.media}>
                <div className={styles.mediaInner}>
                  <Image
                    src={f.image}
                    alt={f.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                  <span className={styles.mediaTag}>
                    <f.Icon width={14} height={14} />
                    <span>{f.title}</span>
                  </span>
                </div>
                <span className={styles.mediaNum} aria-hidden="true">
                  {f.num}
                </span>
              </div>

              <div className={styles.copy}>
                <span className={styles.label}>
                  <span className={styles.labelDot} aria-hidden="true" />
                  Pillar {f.num}
                </span>
                <h3 className={styles.title}>
                  {f.title} <em>{f.italic}</em>
                </h3>
                <p className={styles.body}>{f.body}</p>
                <ul className={styles.meta}>
                  {f.meta.map((m) => (
                    <li key={m}>{m}</li>
                  ))}
                </ul>
                <a href="#pricing" className={styles.link}>
                  <span>See packages</span>
                  <ArrowUpRight width={14} height={14} />
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
