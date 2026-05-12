import Image from 'next/image';
import styles from './HowItWorks.module.css';

const STEPS = [
  {
    n: '01',
    title: 'Gather at',
    accent: 'the table',
    body:
      'A chef-led feast plated on banana leaves — slow-cooked meats, garden herbs, fire and citrus drawn from the surrounding land. The first conversation always begins over food.',
    image: '/howitworks/step-1.png',
    alt: 'A flat-lay spread of cultural Tribe Resort dishes plated on banana leaves',
    tone: 'First Light · Feast',
  },
  {
    n: '02',
    title: 'Move with',
    accent: 'the day',
    body:
      'Sunset volleyball on the sand, swims at dawn, long walks with salt on the skin. The afternoon belongs to play — guided when you want it, spontaneous when you don’t.',
    image: '/howitworks/step-2.png',
    alt: 'Guests playing beach volleyball at sunset on the resort shoreline',
    tone: 'Open Hours · Play',
  },
  {
    n: '03',
    title: 'Settle by',
    accent: 'the shore',
    body:
      'A thatched café between the palms. Slow coffee, ocean wind, lanterns lit at dusk. The day softens into long conversations and unhurried plates.',
    image: '/howitworks/step-3.png',
    alt: 'A thatched-roof beach café with wooden tables, lanterns, and an ocean view at golden hour',
    tone: 'Golden Hour · Linger',
  },
] as const;

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className={styles.section}
      aria-labelledby="how-heading"
    >
      <div className={`container ${styles.head}`}>
        <p className="eyebrow" data-reveal>
          <span className={styles.kicker}>
            <span className={styles.kickerLine} />
            <span>A day at Tribe</span>
          </span>
        </p>
        <h2 id="how-heading" className={styles.heading} data-reveal data-reveal-delay="1">
          Where every day unfolds <em>in three quiet rituals.</em>
        </h2>
      </div>

      <div className={`container ${styles.grid}`}>
        <span className={styles.connector} aria-hidden="true" />
        {STEPS.map((s, i) => (
          <article
            key={s.n}
            className={styles.step}
            data-reveal
            data-reveal-delay={i + 1}
          >
            <div className={styles.media}>
              <Image
                src={s.image}
                alt={s.alt}
                fill
                sizes="(max-width: 900px) 100vw, 32vw"
              />
              <span className={styles.mediaTone}>{s.tone}</span>
            </div>
            <div className={styles.copyWrap}>
              <span className={styles.num} aria-hidden="true">
                {s.n}
              </span>
              <h3 className={styles.title}>
                {s.title} <em>{s.accent}</em>
              </h3>
              <p className={styles.body}>{s.body}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
