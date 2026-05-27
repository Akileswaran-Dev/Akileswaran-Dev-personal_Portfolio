'use client';
import { useEffect, useRef } from 'react';
import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiNextdotjs,
  SiNodedotjs, SiExpress, SiMysql, SiMongodb, SiCanva,
  SiGit, SiGithub, SiNetlify, SiVercel,
} from 'react-icons/si';
import { RiVideoLine, RiPaletteLine } from 'react-icons/ri';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import styles from '@/styles/Skills.module.css';
import Particles from '@/components/Particles';

const GROUPS = [
  {
    label: 'Frontend',
    tag: 'Strong',
    tagColor: '#38bdf8',
    skills: [
      { icon: SiHtml5,      name: 'HTML5',      pct: 75, color: '#e34c26' },
      { icon: SiCss,        name: 'CSS3',        pct: 75, color: '#264de4' },
      { icon: SiJavascript, name: 'JavaScript',  pct: 75, color: '#f7df1e' },
      { icon: SiReact,      name: 'React.js',    pct: 75, color: '#61dafb' },
      { icon: SiNextdotjs,  name: 'Next.js',     pct: 75, color: '#e8e8ff' },
    ],
  },
  {
    label: 'Backend',
    tag: 'Learning',
    tagColor: '#818cf8',
    skills: [
      { icon: SiNodedotjs, name: 'Node.js',   pct: 50, color: '#8cc84b' },
      { icon: SiExpress,   name: 'Express',   pct: 50, color: '#c8c8ff' },
      { icon: SiMysql,     name: 'MySQL',     pct: 50, color: '#00758f' },
      { icon: SiMongodb,   name: 'MongoDB',   pct: 50, color: '#47a248' },
    ],
  },
  {
    label: 'DevOps & Tools',
    tag: 'Deployment',
    tagColor: '#34d399',
    skills: [
      { icon: SiVercel,  name: 'Vercel',  pct: 75, color: '#e8e8ff' },
      { icon: SiNetlify, name: 'Netlify', pct: 70, color: '#00c7b7' },
      { icon: SiGithub,  name: 'GitHub',  pct: 75, color: '#a0a0c8' },
      { icon: SiGit,     name: 'Git',     pct: 75, color: '#f05032' },
    ],
  },
  {
    label: 'Design & Editing',
    tag: 'Creative',
    tagColor: '#c084fc',
    skills: [
      { icon: SiCanva,       name: 'Canva',           pct: 85, color: '#00c4cc' },
      { icon: RiVideoLine,   name: 'CapCut',          pct: 80, color: '#fe2c55' },
      { icon: RiPaletteLine, name: 'DaVinci Resolve', pct: 70, color: '#f7941d' },
    ],
  },
];

/* Single skill card with scroll-triggered bar animation */
function SkillCard({ icon: Icon, name, pct, color }) {
  const fillRef   = useRef(null);
  const trackRef  = useRef(null);
  const triggered = useRef(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !triggered.current) {
          triggered.current = true;
          if (fillRef.current) fillRef.current.style.width = `${pct}%`;
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [pct]);

  return (
    <div className={styles.skillCard} style={{ '--c': color }}>
      <div className={styles.skillTop}>
        <div className={styles.skillIcon}>
          <Icon size={22} style={{ color }} />
        </div>
        <div className={styles.skillRight}>
          <div className={styles.skillMeta}>
            <span className={styles.skillName}>{name}</span>
            <span className={styles.skillPct} style={{ color }}>{pct}%</span>
          </div>
          <div className={styles.track} ref={trackRef}>
            <div
              ref={fillRef}
              className={styles.fill}
              style={{
                background: `linear-gradient(90deg, ${color}88, ${color})`,
                width: '0%',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* Single group with its own scroll reveal */
function SkillGroup({ label, tag, tagColor, skills }) {
  const groupRef = useRef(null);

  useEffect(() => {
    const el = groupRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) { el.classList.add('is-visible'); io.disconnect(); }
      },
      { threshold: 0.08 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={groupRef} className={`${styles.group} reveal`}>
      <div className={styles.groupHead}>
        <span className={styles.groupLabel} >{label}</span>
        <span className={styles.groupTag} style={{ color: tagColor, borderColor: tagColor }}>
          {tag}
        </span>
      </div>
      <div className={styles.grid}>
        {skills.map(s => <SkillCard key={s.name} {...s} />)}
      </div>
    </div>
  );
}

export default function Skills() {
  const headerRef = useScrollReveal();

  return (
    <section id="arsenal" className="section">
      <Particles />
      <div className="container">
        <div ref={headerRef} className={`${styles.header} reveal`}>
          <span className="section-label">Skills</span>
          <h2 className="section-title">My Work <span className="grad">Skills</span></h2>
          <p className={styles.sub}>Technologies I work with — frontend, backend, and creative tools.</p>
        </div>

        <div className={styles.groups}>
          {GROUPS.map(g => <SkillGroup key={g.label} {...g} />)}
        </div>
      </div>
    </section>
  );
}
