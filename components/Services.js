'use client';
import { useRef, useEffect } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import {
  RiCodeSSlashLine, RiServerLine, RiStackLine,
  RiVideoLine, RiPaletteLine, RiFileTextLine,
  RiLayoutLine, RiSmartphoneLine, RiArrowRightLine,
} from 'react-icons/ri';
import styles from '@/styles/Services.module.css';
import Particles from '@/components/Particles';

const SERVICES = [
  {
    icon: RiCodeSSlashLine,
    title: 'Frontend Development',
    desc: 'Building fast, responsive, pixel-perfect UIs using HTML, CSS, JavaScript and React.',
    tools: ['HTML5', 'CSS3', 'JavaScript', 'React.js'],
    gradient: 'linear-gradient(135deg, rgba(97,218,251,0.13), rgba(97,218,251,0.02))',
    iconColor: '#61dafb',
  },
  {
    icon: RiServerLine,
    title: 'Backend Development',
    desc: 'RESTful APIs and server-side logic with Node.js & Express. MySQL and MongoDB for databases.',
    tools: ['Node.js', 'Express', 'MySQL', 'MongoDB'],
    gradient: 'linear-gradient(135deg, rgba(140,200,75,0.13), rgba(140,200,75,0.02))',
    iconColor: '#8cc84b',
  },
  {
    icon: RiStackLine,
    title: 'Full Stack Development',
    desc: 'End-to-end product development — from database design to polished UI, built and deployed.',
    tools: ['React', 'Node.js', 'MongoDB', 'MySQL'],
    gradient: 'linear-gradient(135deg, rgba(129,140,248,0.14), rgba(129,140,248,0.02))',
    iconColor: '#818cf8',
  },
  {
    icon: RiFileTextLine,
    title: 'Content Writing',
    desc: 'Clear, engaging content for websites, blogs, and social media — written to rank and convert.',
    tools: ['Blog Posts', 'SEO Copy', 'Social Media'],
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.13), rgba(245,158,11,0.02))',
    iconColor: '#f59e0b',
  },
  {
    icon: RiLayoutLine,
    title: 'Website Architecture',
    desc: 'Planning scalable, maintainable site structures — component design, routing & data flow.',
    tools: ['Information Architecture', 'Wireframing', 'UX Planning'],
    gradient: 'linear-gradient(135deg, rgba(192,132,252,0.13), rgba(192,132,252,0.02))',
    iconColor: '#c084fc',
  },
  {
    icon: RiSmartphoneLine,
    title: 'Responsive Websites',
    desc: 'Every site I build looks great on all screen sizes — mobile, tablet, and desktop.',
    tools: ['Mobile-first', 'CSS Grid', 'Flexbox', 'Media Queries'],
    gradient: 'linear-gradient(135deg, rgba(52,211,153,0.13), rgba(52,211,153,0.02))',
    iconColor: '#34d399',
  },
  {
    icon: RiVideoLine,
    title: 'Video Editing',
    desc: 'Professional video editing for content creators, reels, YouTube, and social media.',
    tools: ['CapCut', 'DaVinci Resolve'],
    gradient: 'linear-gradient(135deg, rgba(254,44,85,0.13), rgba(254,44,85,0.02))',
    iconColor: '#fe2c55',
  },
  {
    icon: RiPaletteLine,
    title: 'Graphic Designing',
    desc: 'Logos, banners, thumbnails, social posts and brand visuals — all crafted with Canva.',
    tools: ['Canva'],
    gradient: 'linear-gradient(135deg, rgba(0,196,204,0.13), rgba(0,196,204,0.02))',
    iconColor: '#00c4cc',
  },
];

/* 3D tilt card */
function ServiceCard({ icon: Icon, title, desc, tools, gradient, iconColor }) {
  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const onMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width  - 0.5;  // -0.5 → 0.5
      const y = (e.clientY - rect.top)  / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateZ(8px)`;
      card.style.boxShadow = `${x * -14}px ${y * -14}px 40px rgba(0,0,0,0.35), 0 0 20px color-mix(in srgb, ${iconColor} 15%, transparent)`;
    };

    const onLeave = () => {
      card.style.transform = 'perspective(700px) rotateY(0deg) rotateX(0deg) translateZ(0)';
      card.style.boxShadow = '';
    };

    card.addEventListener('mousemove', onMove);
    card.addEventListener('mouseleave', onLeave);
    return () => {
      card.removeEventListener('mousemove', onMove);
      card.removeEventListener('mouseleave', onLeave);
    };
  }, [iconColor]);

  return (
    <div ref={cardRef} className={styles.card} style={{ '--acc': iconColor }}>
      {/* Top gradient area */}
      <div className={styles.cardBar} style={{ background: gradient }}>
        <div className={styles.iconBox}
          style={{
            background: `color-mix(in srgb, ${iconColor} 14%, transparent)`,
            border: `1px solid color-mix(in srgb, ${iconColor} 28%, transparent)`,
          }}>
          <Icon size={22} style={{ color: iconColor }} />
        </div>
        <span className={styles.arrowBtn}>
          <RiArrowRightLine size={15} />
        </span>
      </div>

      {/* Body */}
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{title}</h3>
        <p className={styles.cardDesc}>{desc}</p>
        <div className={styles.tools}>
          {tools.map(t => <span key={t} className={styles.tool}>{t}</span>)}
        </div>
      </div>

      {/* Shine overlay */}
      <div className={styles.shine} />
    </div>
  );
}

export default function Services() {
  const headerRef = useScrollReveal();
  const gridRef   = useScrollReveal();

  return (
    <section id="services" className="section section-alt">
      <Particles />
      <div className="container">
        <div ref={headerRef} className={`${styles.header} reveal`}>
          <span className="section-label">Services</span>
          <h2 className="section-title">What I <span className="grad">Offer</span></h2>
          <p className={styles.sub}>Services I provide — from code to creative content.</p>
        </div>

        <div ref={gridRef} className={`${styles.grid} reveal`}>
          {SERVICES.map(s => <ServiceCard key={s.title} {...s} />)}
        </div>
      </div>
    </section>
  );
}
