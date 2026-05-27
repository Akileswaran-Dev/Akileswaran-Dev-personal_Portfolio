'use client';
import { RiBriefcaseLine, RiCodeLine, RiStarLine, RiTimeLine } from 'react-icons/ri';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { useCounter } from '@/hooks/useScrollReveal';
import styles from '@/styles/Achievements.module.css';
import Particles from '@/components/Particles';

/* ── Real stats ── */
const STATS = [
  {
    value:   1,
    suffix:  '+ ',
    label:   'Experience',
    sub:     'Hands-on real-time experience',
    icon:    RiTimeLine,
    color:   '#818cf8',
  },
  {
    value:   25,
    suffix:  '+',
    label:   'Projects',
    sub:     'Frontend & full stack delivered',
    icon:    RiCodeLine,
    color:   '#38bdf8',
  },
  {
    value:   99,
    suffix:  '%',
    label:   'Client Satisfaction',
    sub:     'Happy clients, real results',
    icon:    RiStarLine,
    color:   '#f59e0b',
  },
  {
    value:   3,
    suffix:  '+',
    label:   'Roles Handled',
    sub:     'Trainee · Intern · Freelancer',
    icon:    RiBriefcaseLine,
    color:   '#34d399',
  },
];

function Counter({ value, suffix }) {
  const ref = useCounter(value);
  return <span><span ref={ref}>0</span>{suffix}</span>;
}

export default function Achievements() {
  const headerRef = useScrollReveal();
  const gridRef   = useScrollReveal();

  return (
    <section id="achievements" className="section section-alt">
      <Particles />
      <div className="container">

        {/* Header */}
        <div ref={headerRef} className={`${styles.header} reveal`}>
          <span className="section-label">Achievements</span>
          <h2 className="section-title">By The <span className="grad">Numbers</span></h2>
          <p className={styles.sub}>Real work. Real experience. Real results.</p>
        </div>

        {/* Stats dashboard */}
        <div ref={gridRef} className={`${styles.grid} reveal`}>
          {STATS.map(({ value, suffix, label, sub, icon: Icon, color }) => (
            <div key={label} className={styles.card} style={{ '--col': color }}>
              {/* Glow orb */}
              <div className={styles.orb} style={{ background: color }} />

              {/* Icon */}
              <div className={styles.iconWrap}>
                <Icon size={20} style={{ color }} />
              </div>

              {/* Number */}
              <div className={styles.num} style={{ color }}>
                <Counter value={value} suffix={suffix} />
              </div>

              {/* Label */}
              <div className={styles.label}>{label}</div>
              <div className={styles.sublabel}>{sub}</div>

              {/* Bottom bar */}
              <div className={styles.bar} style={{ background: color }} />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
