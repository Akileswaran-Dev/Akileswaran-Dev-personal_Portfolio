'use client';
import { useEffect, useState } from 'react';
import styles from '@/styles/Loader.module.css';

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [exiting,  setExiting]  = useState(false);

  useEffect(() => {
    const progTimer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(progTimer); return 100; }
        return Math.min(p + (p < 60 ? 1.8 : p < 88 ? 1 : 0.4), 100);
      });
    }, 20);
    const exitTimer = setTimeout(() => setExiting(true), 3000);
    return () => { clearInterval(progTimer); clearTimeout(exitTimer); };
  }, []);

  return (
    <div className={`${styles.root} ${exiting ? styles.exit : ''}`}>
      <div className={styles.grid} />

      <div className={styles.inner}>
        {/* Logo mark */}
        <div className={styles.logo}>
          <svg viewBox="0 0 48 48" fill="none" width="52" height="52">
            <rect width="48" height="48" rx="14" fill="rgba(129,140,248,0.1)" stroke="rgba(129,140,248,0.3)" strokeWidth="1" />
            <text x="24" y="32" textAnchor="middle"
              fontSize="18" fontWeight="800" fontFamily="Space Grotesk, sans-serif"
              fill="url(#lg)">AK</text>
            <defs>
              <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="100%" stopColor="#c084fc" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className={styles.brand}>
          akiles<span className={styles.dot}>.</span>dev
        </div>

        <div className={styles.progressWrap}>
          <div className={styles.bar}>
            <div className={styles.fill} style={{ width: `${progress}%` }}>
              <div className={styles.shimmer} />
            </div>
          </div>
          <span className={styles.pct}>{Math.round(progress)}%</span>
        </div>
      </div>
    </div>
  );
}
