'use client';
import { useRef, useEffect } from 'react';
import {
  RiMapPinLine, RiBookOpenLine, RiShieldLine, RiCodeSSlashLine,
  RiLockLine, RiServerLine, RiBrainLine, RiGlobalLine,
} from 'react-icons/ri';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useCounter }      from '@/hooks/useScrollReveal';
import styles from '@/styles/OriginStory.module.css';
import Particles from '@/components/Particles';

const STATS = [
  { value: 1,  suffix: '+', label: 'Years Exp.',   note: 'real-time' },
  { value: 25, suffix: '+', label: 'Projects',     note: 'completed' },
  { value: 3,  suffix: '+', label: 'Roles Handled', note: 'trainee/intern' },
  { value: 99, suffix: '%', label: 'Client Sat.',  note: 'satisfaction' },
];

const SPECIALTIES = [
  { icon: RiCodeSSlashLine,title: 'Frontend Dev',        desc: 'Building modern, responsive, pixel-perfect UIs using React, Next.js, and CSS3.' },
  { icon: RiServerLine,    title: 'MERN Stack Dev',       desc: 'Full-stack development with MongoDB, Express, React, and Node.js.' },
  { icon: RiBrainLine,     title: 'Graphic Designing',    desc: 'Creating visual brand designs, logos, banners, and vector assets in Canva.' },
  { icon: RiGlobalLine,    title: 'Video Editing',       desc: 'High-quality dynamic edits, reels, and video content in CapCut / DaVinci.' },
];

function Counter({ value, suffix }) {
  const ref = useCounter(value);
  return <><span ref={ref}>0</span>{suffix}</>;
}

export default function OriginStory() {
  const headerRef = useScrollReveal();
  const leftRef   = useScrollReveal();
  const rightRef  = useScrollReveal();

  return (
    <section id="origin" className="section">
      <Particles />
      <div className="container">
        {/* Header */}
        <div ref={headerRef} className={`${styles.header} reveal`}>
          <span className="section-label">About</span>
          <h2 className="section-title">The <span className="grad">Origin Story</span></h2>
        </div>

        <div className={styles.grid}>
          {/* Left */}
          <div ref={leftRef} className={`${styles.left} reveal-left`}>
            {/* Terminal bio */}
            <div className={styles.termBio}>
              <div className={styles.termHeader}>
                <span className={styles.termDots}>
                  <span /><span /><span />
                </span>
                <span className={styles.termTitle}>bio.json</span>
              </div>
              <div className={styles.termContent}>
                <div><span className={styles.key}>"name"</span><span className={styles.colon}>: </span><span className={styles.str}>"Akileswaran"</span>,</div>
                <div><span className={styles.key}>"role"</span><span className={styles.colon}>: </span><span className={styles.str}>"Frontend &amp; Full Stack MERN Developer"</span>,</div>
                <div><span className={styles.key}>"location"</span><span className={styles.colon}>: </span><span className={styles.str}>"Chennai, Tamil Nadu, India"</span>,</div>
                <div><span className={styles.key}>"education"</span><span className={styles.colon}>: </span><span className={styles.str}>"B.Sc. Computer Science (2023-2026)"</span>,</div>
                <div><span className={styles.key}>"mission"</span><span className={styles.colon}>: </span><span className={styles.str}>"Building scalable, elegant, and responsive products"</span>,</div>
                <div><span className={styles.key}>"status"</span><span className={styles.colon}>: </span>
                  <span className={styles.bool}>true</span>
                  <span className={styles.comment}> // open to work</span>
                </div>
              </div>
            </div>

            {/* Info rows */}
            <div className={styles.infoCard}>
              {[
                { icon: RiMapPinLine,  label: 'Location',  val: 'Chennai, Tamil Nadu' },
                { icon: RiBookOpenLine,label: 'Education', val: 'B.Sc. CS (2023-2026)' },
                { icon: RiGlobalLine,  label: 'Available', val: 'Remote · Worldwide' },
              ].map(({ icon: Icon, label, val }) => (
                <div key={label} className={styles.infoRow}>
                  <span className={styles.infoIcon}><Icon size={15} /></span>
                  <span className={styles.infoLabel}>{label}</span>
                  <span className={styles.infoVal}>{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div ref={rightRef} className={`${styles.right} reveal-right`}>
            {/* Stats */}
            <div className={styles.statsGrid}>
              {STATS.map(({ value, suffix, label, note }) => (
                <div key={label} className={styles.statCard}>
                  <div className={styles.statNum}>
                    <Counter value={value} suffix={suffix} />
                  </div>
                  <div className={styles.statLabel}>{label}</div>
                  <div className={styles.statNote}>{note}</div>
                </div>
              ))}
            </div>

            {/* Specialties */}
            <div className={styles.specialties}>
              {SPECIALTIES.map(({ icon: Icon, title, desc }) => (
                <div key={title} className={styles.specCard}>
                  <span className={styles.specIcon}><Icon size={17} /></span>
                  <div>
                    <div className={styles.specTitle}>{title}</div>
                    <div className={styles.specDesc}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
