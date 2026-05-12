'use client';

import Image from 'next/image';
import { Star } from '../Icons';
import styles from './Testimonials.module.css';

const ITEMS = [
  {
    quote:
      'I arrived expecting a resort. I left with a sense of belonging I couldn’t explain. Tribe doesn’t host you — it remembers you.',
    name: 'Amara Okafor',
    role: 'Creative Director, Lagos',
    image: 'https://picsum.photos/seed/tribe-test-1/200/200',
    place: 'Mara Pavilion · 7 nights',
  },
  {
    quote:
      'Every detail is meant. The way the light enters the villa at 6pm. The chef remembering my mother’s name. This is luxury translated into intention.',
    name: 'Henrik Lindqvist',
    role: 'Architect, Copenhagen',
    image: 'https://picsum.photos/seed/tribe-test-2/200/200',
    place: 'Coastal Suite · 5 nights',
  },
  {
    quote:
      'We came as a couple and left as something deeper. The cultural evenings rearranged my idea of what travel could be. This place broke me open.',
    name: 'Priya & Daniel Chen',
    role: 'Returning guests, NYC',
    image: 'https://picsum.photos/seed/tribe-test-3/200/200',
    place: 'Private Retreat · 10 nights',
  },
] as const;

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className={styles.section}
      aria-labelledby="testimonials-heading"
    >
      <div className={`container ${styles.head}`}>
        <p className="eyebrow eyebrow--gold" data-reveal>
          Voices from the Tribe
        </p>
        <h2 id="testimonials-heading" className={styles.heading} data-reveal data-reveal-delay="1">
          What guests carry home <em>cannot be packed.</em>
        </h2>
      </div>

      <div className={`container ${styles.stage}`}>
        <div className={styles.stars} aria-label="Five star rated">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} width={14} height={14} />
          ))}
          <span className={styles.starsLabel}>5.0 · 412 verified stays</span>
        </div>

        <div className={styles.grid}>
          {ITEMS.map((t, i) => (
            <article
              key={t.name}
              className={styles.card}
              data-reveal
              data-reveal-delay={i + 1}
            >
              <p className={styles.quote}>
                <span className={styles.quoteMark} aria-hidden="true">
                  “
                </span>
                {t.quote}
                <span className={styles.quoteMarkClose} aria-hidden="true">
                  ”
                </span>
              </p>
              <div className={styles.attr}>
                <div className={styles.avatar}>
                  <Image
                    src={t.image}
                    alt={`Portrait of ${t.name}`}
                    width={48}
                    height={48}
                  />
                </div>
                <div className={styles.who}>
                  <p className={styles.name}>{t.name}</p>
                  <p className={styles.role}>{t.role}</p>
                </div>
                <div className={styles.placeWrap}>
                  <span className={styles.placeLine} />
                  <span className={styles.place}>{t.place}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
