'use client';
import { useTheme } from '@/hooks/useTheme';
import { RiGithubLine, RiLinkedinLine, RiCodeSSlashLine } from 'react-icons/ri';
import styles from '@/styles/Footer.module.css';

const NAV = [
  { id: 'origin',       label: 'About'      },
  { id: 'arsenal',      label: 'Skills'     },
  { id: 'achievements', label: 'Wins'       },
  { id: 'chronicles',   label: 'Experience' },
  { id: 'launchpad',    label: 'Projects'   },
  { id: 'ping',         label: 'Contact'    },
];

export default function Footer() {
  const { theme, toggleTheme } = useTheme();
  const goto = (e, id) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  return (
    <footer className={styles.footer}>
      <div className={`${styles.inner} container`}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}><RiCodeSSlashLine size={15} /></span>
              <span className={styles.logoName}>akiles<span className={styles.dot}>.</span>dev</span>
            </div>
            <p className={styles.desc}>
              Frontend, Full Stack &amp; MERN Stack Developer.<br />
              Building elegant websites. Crafted in Chennai, Tamil Nadu.
            </p>
            <div className={styles.socials}>
              {[
                { icon: RiGithubLine,   href: 'https://github.com',   label: 'GitHub'   },
                { icon: RiLinkedinLine, href: 'https://www.linkedin.com/in/akileswaran-dev/', label: 'LinkedIn' },
              ].map(({ icon: Icon, href, label }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className={styles.socialBtn} aria-label={label}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className={styles.navCol}>
            <span className={styles.colLabel}>// navigate</span>
            <ul>
              {NAV.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className={styles.navLink} onClick={e => goto(e, id)}>{label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.navCol}>
            <span className={styles.colLabel}>// contact</span>
            <ul>
              <li><a href="mailto:akileswaran@dev.com" className={styles.navLink}>akileswaran@dev.com</a></li>
              <li><span className={styles.navMuted}>Chennai, Tamil Nadu</span></li>
              <li><span className={styles.navMuted}>Remote · On-site</span></li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            <span className={styles.prompt}>$</span>
            © {new Date().getFullYear()} Akileswaran. Built with Next.js &amp; ♥
          </p>
        </div>
      </div>
    </footer>
  );
}
