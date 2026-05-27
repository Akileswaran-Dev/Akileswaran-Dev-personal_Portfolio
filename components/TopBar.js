'use client';
import { useEffect } from 'react';
import { useTheme } from '@/hooks/useTheme';
import { RiCodeSSlashLine } from 'react-icons/ri';
import styles from '@/styles/TopBar.module.css';

export default function TopBar() {
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => {
      const sy    = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct   = total > 0 ? (sy / total) * 100 : 0;
      const el    = document.getElementById('topbar-progress');
      if (el) el.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goto = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <>
      {/* Scroll progress — thin 2px strip at very top of page */}
      <div id="topbar-progress" className={styles.progressBar} />

      {/* Floating pill — top right only */}
      <div className={styles.bar}>
        <div className={styles.inner}>
          {/* Logo */}
          <button
            className={styles.logo}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Home"
          >
            <span className={styles.logoMark}><RiCodeSSlashLine size={12} /></span>
            <span className={styles.logoText}>
              akiles<span className={styles.dot}>.</span>dev
            </span>
          </button>

          {/* Hire Me */}
          <button className={styles.hireBtn} onClick={() => goto('ping')}>
            Hire Me
          </button>
        </div>
      </div>
    </>
  );
}
