'use client';
import { useState, useEffect } from 'react';
import { useTheme } from '@/hooks/useTheme';
import {
  RiSunLine, RiMoonLine, RiMenuLine, RiCloseLine, RiShieldLine,
} from 'react-icons/ri';
import styles from '@/styles/Navbar.module.css';

const NAV = [
  { id: 'origin',       label: 'About'        },
  { id: 'arsenal',      label: 'Skills'       },
  { id: 'achievements', label: 'Wins'         },
  { id: 'chronicles',   label: 'Experience'   },
  { id: 'launchpad',    label: 'Projects'     },
  { id: 'ping',         label: 'Contact'      },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled,  setScrolled]  = useState(false);
  const [active,    setActive]    = useState('');
  const [menuOpen,  setMenuOpen]  = useState(false);
  const [progress,  setProgress]  = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;
      setScrolled(sy > 60);

      // Scroll progress
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(total > 0 ? (sy / total) * 100 : 0);

      // Active section
      for (const { id } of NAV) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top, bottom } = el.getBoundingClientRect();
        if (top <= 120 && bottom >= 120) { setActive(id); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goto = (e, id) => {
    e.preventDefault();
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Scroll progress */}
      <div className={styles.progressBar}>
        <div className={styles.progressFill} style={{ width: `${progress}%` }} />
      </div>

      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <nav className={`${styles.nav} container`}>
          {/* Logo */}
          <a href="#" className={styles.logo}
            onClick={e => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            aria-label="Home">
            <span className={styles.logoMark}><RiShieldLine size={15} /></span>
            <span className={styles.logoName}>
              akiles<span className={styles.logoDot}>.</span>dev
            </span>
          </a>

          {/* Desktop nav */}
          <ul className={styles.links} role="list">
            {NAV.map(({ id, label }) => (
              <li key={id}>
                <a href={`#${id}`}
                  className={`${styles.link} ${active === id ? styles.active : ''}`}
                  onClick={e => goto(e, id)}>
                  {label}
                  {active === id && <span className={styles.activeUnderline} />}
                </a>
              </li>
            ))}
          </ul>

          {/* Controls */}
          <div className={styles.controls}>
            <button className={styles.themeBtn} onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
              {theme === 'dark' ? <RiSunLine size={16} /> : <RiMoonLine size={16} />}
            </button>

            <a href="#ping" className={styles.hireBtn} onClick={e => goto(e, 'ping')}>
              Hire Me
            </a>

            <button className={styles.menuBtn} onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
              {menuOpen ? <RiCloseLine size={22} /> : <RiMenuLine size={22} />}
            </button>
          </div>
        </nav>

        {/* Mobile drawer */}
        <div className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`} aria-hidden={!menuOpen}>
          {NAV.map(({ id, label }) => (
            <a key={id} href={`#${id}`}
              className={`${styles.drawerLink} ${active === id ? styles.drawerActive : ''}`}
              onClick={e => goto(e, id)}>
              {label}
            </a>
          ))}
          <a href="#ping" className={styles.drawerCta} onClick={e => goto(e, 'ping')}>
            Hire Me →
          </a>
        </div>
      </header>
    </>
  );
}
