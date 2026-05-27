'use client';
import { useState } from 'react';
import {
  SiReact, SiNextdotjs, SiJavascript, SiHtml5, SiCss, SiRedux, SiFigma,
  SiNodedotjs, SiExpress, SiPython, SiGo, SiRust,
  SiMongodb, SiPostgresql, SiMysql, SiRedis, SiFirebase,
  SiGit, SiGithub, SiDocker, SiVercel, SiLinux,
  SiTypescript, SiKalilinux, SiWireshark, SiBurpsuite, SiMetasploit,
} from 'react-icons/si';
import { RiCloudLine, RiTerminalLine, RiShieldLine, RiScanLine, RiServerLine } from 'react-icons/ri';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from '@/styles/Arsenal.module.css';

const TABS = {
  Frontend: [
    { icon: SiReact,        name: 'React',      color: '#61dafb' },
    { icon: SiNextdotjs,    name: 'Next.js',    color: '#e8e8ff' },
    { icon: SiJavascript,   name: 'JavaScript', color: '#f7df1e' },
    { icon: SiTypescript,   name: 'TypeScript', color: '#3178c6' },
    { icon: SiHtml5,        name: 'HTML5',      color: '#e34c26' },
    { icon: SiCss,         name: 'CSS3',       color: '#264de4' },
    { icon: SiRedux,        name: 'Redux',      color: '#764abc' },
    { icon: SiFigma,        name: 'Figma',      color: '#f24e1e' },
  ],
  Backend: [
    { icon: SiNodedotjs,    name: 'Node.js',    color: '#8cc84b' },
    { icon: SiExpress,      name: 'Express',    color: '#e8e8ff' },
    { icon: SiPython,       name: 'Python',     color: '#3572A5' },
    { icon: SiGo,           name: 'Go',         color: '#00add8' },
    { icon: SiRust,         name: 'Rust',       color: '#ff4647' },
    { icon: RiServerLine,   name: 'REST APIs',  color: '#818cf8' },
  ],
  Database: [
    { icon: SiMongodb,      name: 'MongoDB',    color: '#47a248' },
    { icon: SiPostgresql,   name: 'PostgreSQL', color: '#336791' },
    { icon: SiMysql,        name: 'MySQL',      color: '#00758f' },
    { icon: SiRedis,        name: 'Redis',      color: '#d82c20' },
    { icon: SiFirebase,     name: 'Firebase',   color: '#ffca28' },
  ],
  DevOps: [
    { icon: SiGit,          name: 'Git',        color: '#f05032' },
    { icon: SiGithub,       name: 'GitHub',     color: '#e8e8ff' },
    { icon: SiDocker,       name: 'Docker',     color: '#2496ed' },
    { icon: SiVercel,       name: 'Vercel',     color: '#e8e8ff' },
    { icon: SiLinux,        name: 'Linux',      color: '#fcc624' },
    { icon: RiCloudLine,    name: 'AWS',        color: '#ff9900' },
  ],
  Security: [
    { icon: SiKalilinux,    name: 'Kali Linux', color: '#557fcc' },
    { icon: SiWireshark,    name: 'Wireshark',  color: '#1679A7' },
    { icon: SiBurpsuite,    name: 'Burp Suite', color: '#ff6633' },
    { icon: SiMetasploit,   name: 'Metasploit', color: '#2596cd' },
    { icon: RiScanLine,     name: 'Nmap',       color: '#00b09b' },
    { icon: RiShieldLine,   name: 'OWASP',      color: '#818cf8' },
    { icon: RiTerminalLine, name: 'SQLmap',     color: '#c084fc' },
    { icon: RiTerminalLine, name: 'John/Hydra', color: '#f87171' },
  ],
};

export default function Arsenal() {
  const [tab, setTab] = useState('Frontend');
  const headerRef = useScrollReveal();
  const bodyRef   = useScrollReveal();
  const items = TABS[tab];
  const row1  = items.slice(0, Math.ceil(items.length / 2));
  const row2  = items.slice(Math.ceil(items.length / 2));

  return (
    <section id="arsenal" className="section section-alt">
      <div className="container">
        <div ref={headerRef} className={`${styles.header} reveal`}>
          <span className="section-label">Skills</span>
          <h2 className="section-title">The <span className="grad">Arsenal</span></h2>
          <p className={styles.sub}>Tools I deploy in the field — battle-tested and production-proven.</p>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          {Object.keys(TABS).map(t => (
            <button key={t} className={`${styles.tab} ${tab === t ? styles.tabActive : ''}`}
              onClick={() => setTab(t)}>
              {t === 'Security' && <RiShieldLine size={13} />}
              {t}
              <span className={styles.tabCount}>{TABS[t].length}</span>
            </button>
          ))}
        </div>

        {/* Marquee rows */}
        <div ref={bodyRef} className={styles.rows}>
          {[row1, row2].map((row, ri) => (
            <div key={ri} className={`${styles.track} ${ri % 2 === 1 ? styles.reverse : ''}`}>
              <div className={styles.marquee}>
                {[...row, ...row, ...row].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div key={i} className={styles.chip} style={{ '--col': item.color }}>
                      <Icon size={18} style={{ color: item.color }} />
                      <span>{item.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
