import styles from './TrustedBy.module.css';

const PUBLICATIONS = [
  'CONDÉ NAST TRAVELER',
  'TRAVEL + LEISURE',
  'MONOCLE',
  'AFAR',
  'WALLPAPER*',
  'ROBB REPORT',
  'GQ ESCAPE',
  'SUITCASE',
];

export default function TrustedBy() {
  const loop = [...PUBLICATIONS, ...PUBLICATIONS];
  return (
    <section
      id="trusted-by"
      className={styles.section}
      aria-label="Featured in world-class travel and lifestyle publications"
    >
      <div className={`container ${styles.inner}`}>
        <p className={styles.label} data-reveal>
          <span className={styles.labelLine} aria-hidden="true" />
          <span>Featured in world-class travel &amp; lifestyle publications</span>
          <span className={styles.labelLine} aria-hidden="true" />
        </p>

        <div className={styles.marqueeWrap} data-reveal data-reveal-delay="1">
          <div className={styles.marquee} role="list">
            {loop.map((name, i) => (
              <span
                key={`${name}-${i}`}
                role="listitem"
                className={styles.logo}
                aria-hidden={i >= PUBLICATIONS.length}
              >
                {name}
              </span>
            ))}
          </div>
          <div className={styles.marqueeFadeLeft} aria-hidden="true" />
          <div className={styles.marqueeFadeRight} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
