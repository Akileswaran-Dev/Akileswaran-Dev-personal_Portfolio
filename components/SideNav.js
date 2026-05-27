'use client';
import { useState, useEffect } from 'react';
import { useTheme } from '@/hooks/useTheme';
import {
  RiHome4Line, RiUser3Line, RiCodeSSlashLine,
  RiTrophyLine, RiBriefcaseLine, RiLayoutGridLine,
  RiMailLine, RiMenu4Line, RiCloseLine,
} from 'react-icons/ri';
import styles from '@/styles/SideNav.module.css';

const NAV = [
  { id: 'hero',         icon: RiHome4Line,       label: 'Home'       },
  { id: 'origin',       icon: RiUser3Line,        label: 'About'      },
  { id: 'arsenal',      icon: RiCodeSSlashLine,   label: 'Skills'     },
  { id: 'achievements', icon: RiTrophyLine,       label: 'Wins'       },
  { id: 'chronicles',   icon: RiBriefcaseLine,    label: 'Experience' },
  { id: 'launchpad',    icon: RiLayoutGridLine,   label: 'Projects'   },
  { id: 'ping',         icon: RiMailLine,         label: 'Contact'    },
];

export default function SideNav() {
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState('hero');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const sy = window.scrollY;

      for (const { id } of NAV) {
        const el = document.getElementById(id);
        if (!el) continue;
        const { top, bottom } = el.getBoundingClientRect();
        if (top <= 140 && bottom >= 140) { setActive(id); break; }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goto = (id) => {
    setOpen(false); // Auto-close sidebar on mobile after clicking a link
    if (id === 'hero') { window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* 1. Mobile Hamburger Toggle Button (Floating Top-Left) */}
      <button
        className={`${styles.mobileToggle} ${open ? styles.mobileToggleActive : ''}`}
        onClick={() => setOpen(!open)}
        aria-label="Toggle Navigation Drawer"
      >
        {open ? <RiCloseLine size={20} /> : <RiMenu4Line size={20} />}
      </button>

      {/* 2. Backdrop Overlay to close on outside click */}
      {open && (
        <div
          className={styles.overlay}
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* 3. Sidebar Drawer Container */}
      <aside className={`${styles.sidebar} ${open ? styles.sidebarOpen : ''}`}>
        {/* Logo */}
        <button
          className={styles.logo}
          onClick={() => {
            setOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Home"
        >
          <RiCodeSSlashLine size={18} />
          <span className={styles.logoLabelMobile}>akiles.dev</span>
        </button>

        <div className={styles.divider} />

        {/* Nav icons + Text on mobile */}
        <nav className={styles.nav}>
          {NAV.map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              className={`${styles.navBtn} ${active === id ? styles.active : ''}`}
              onClick={() => goto(id)}
              data-tooltip={label}
              aria-label={label}
            >
              <Icon size={18} />
              <span className={styles.btnTextMobile}>{label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
}
