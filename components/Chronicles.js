'use client';
import { useEffect, useRef } from 'react';
import { RiBriefcaseLine, RiMapPinLine, RiTimeLine } from 'react-icons/ri';
import {
  SiReact, SiNextdotjs, SiJavascript,
  SiHtml5, SiCss, SiBootstrap, SiGit, SiCanva,
} from 'react-icons/si';
import { RiVideoLine } from 'react-icons/ri';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from '@/styles/Chronicles.module.css';
import Particles from '@/components/Particles';

const EXP = [
  {
    company:     'SoftNova',
    role:        'React Developer Trainee',
    period:      'April 2025 — July 2025',
    type:        'Training Program',
    location:    'Peravurani, Tamil Nadu',
    current:     false,
    description: 'Completed intensive hands-on training in React.js, JavaScript, component architecture, API integration, and responsive UI development. Built multiple frontend mini-projects and collaborated on real-time assignments.',
    stack: [SiReact, SiJavascript, SiHtml5, SiCss, SiBootstrap],
    stackNames: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'],
    color: '#38bdf8',
    side: 'left',
    achievements: [
      'Learned React fundamentals',
      'Built responsive UI projects',
      'Worked with REST APIs',
      'Improved frontend debugging skills',
    ],
  },
  {
    company:     'SoftNova',
    role:        'React Frontend Developer Intern',
    period:      'July 2025 — May 2026',
    type:        'Internship',
    location:    'Peravurani, Tamil Nadu',
    current:     true,
    description: 'Worked as a frontend development intern building responsive web interfaces and reusable UI components. Assisted in debugging, frontend optimization, and real client-based project development.',
    stack: [SiReact, SiNextdotjs, SiHtml5, SiCss, SiGit],
    stackNames: ['React', 'Next.js', 'HTML5', 'CSS3', 'Git'],
    color: '#818cf8',
    side: 'right',
    achievements: [
      'Developed reusable React components',
      'Worked on real client projects',
      'Improved website responsiveness',
      'Collaborated with development team',
    ],
  },
  {
    company:     'Self Employed',
    role:        'Freelance Web & Creative Designer',
    period:      '2025 — Present',
    type:        'Freelance',
    location:    'Remote',
    current:     true,
    description: 'Provided freelance services including website development, video editing, graphic design, and social media creatives for multiple online clients and creators.',
    stack: [SiReact, SiNextdotjs, SiCanva, RiVideoLine],
    stackNames: ['React', 'Next.js', 'Canva', 'DaVinci / CapCut'],
    color: '#c084fc',
    side: 'left',
    achievements: [
      'Built custom portfolio websites',
      'Created social media designs',
      'Edited promotional videos',
      'Worked with multiple freelance clients',
    ],
  },
];

export default function Chronicles() {
  const listRef   = useRef(null);
  const headerRef = useScrollReveal();

  useEffect(() => {
    const io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add(styles.visible);
      }),
      { threshold: 0.12 }
    );
    const cards = listRef.current?.querySelectorAll('[data-chron]');
    cards?.forEach(c => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <section id="chronicles" className="section section-alt">
      <Particles />
      <div className="container">
        <div ref={headerRef} className={`${styles.header} reveal`}>
          <span className="section-label">Experience</span>
          <h2 className="section-title">
            The <span className="grad">Chronicles</span>
          </h2>
        </div>

        <div className={styles.timeline} ref={listRef}>
          {/* Center spine */}
          <div className={styles.spine} />

          {EXP.map((e, i) => (
            <div
              key={i}
              className={`${styles.item} ${
                e.side === 'left'
                  ? `${styles.itemLeft} ${styles.animLeft}`
                  : `${styles.itemRight} ${styles.animRight}`
              }`}
              data-chron
            >
              {/* Center dot */}
              <div className={styles.dot} style={{ '--dot-color': e.color }}>
                <span className={styles.dotInner} />
                {e.current && <span className={styles.dotPulse} />}
              </div>

              {/* Card */}
              <div className={styles.card} style={{ '--line-color': e.color }}>
                {/* Top */}
                <div className={styles.cardHead}>
                  <div className={styles.roleGroup}>
                    <h3 className={styles.role}>{e.role}</h3>
                    {e.current && <span className={styles.currentTag}>● Now</span>}
                  </div>
                  <span className={styles.company} style={{ color: e.color }}>{e.company}</span>
                </div>

                {/* Meta */}
                <div className={styles.meta}>
                  <span className={styles.metaItem}><RiTimeLine size={12} />{e.period}</span>
                  <span className={styles.metaItem}><RiMapPinLine size={12} />{e.location}</span>
                  <span className={styles.typePill} style={{ '--pill': e.color }}>
                    <RiBriefcaseLine size={11} />{e.type}
                  </span>
                </div>

                {/* Desc */}
                <p className={styles.desc}>{e.description}</p>

                {/* Achievements */}
                <ul className={styles.achievements}>
                  {e.achievements.map(a => (
                    <li key={a} className={styles.achievement}>
                      <span className={styles.achDot} style={{ background: e.color }} />
                      {a}
                    </li>
                  ))}
                </ul>

                {/* Stack */}
                <div className={styles.stack}>
                  {e.stack.map((Icon, si) => (
                    <span key={si} className={styles.stackChip} title={e.stackNames[si]}>
                      <Icon size={13} />
                      {e.stackNames[si]}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
