'use client';

import { useState } from 'react';
import { ArrowUpRight, Check } from '../Icons';
import styles from './Footer.module.css';

export default function NewsletterForm() {
  const [done, setDone] = useState(false);
  const [value, setValue] = useState('');

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!value) return;
    setDone(true);
  };

  if (done) {
    return (
      <div className={styles.newsletterDone} role="status" aria-live="polite">
        <span className={styles.newsletterDoneIcon}>
          <Check width={14} height={14} />
        </span>
        <span>Subscribed. Watch your inbox.</span>
      </div>
    );
  }

  return (
    <form className={styles.newsletter} onSubmit={onSubmit} noValidate>
      <input
        type="email"
        required
        placeholder="Your email"
        aria-label="Email address"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={styles.input}
      />
      <button type="submit" aria-label="Subscribe" className={styles.subscribe}>
        <ArrowUpRight width={16} height={16} />
      </button>
    </form>
  );
}
