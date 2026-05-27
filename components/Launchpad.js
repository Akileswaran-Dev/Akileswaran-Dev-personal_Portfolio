'use client';
import { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import {
  RiGithubLine, RiExternalLinkLine,
  RiCodeSSlashLine, RiStackLine, RiCheckLine,
} from 'react-icons/ri';
import styles from '@/styles/Launchpad.module.css';

/* ── Project data ── */
const FRONTEND = [
  {
    title:   'Simple E-Commerce',
    desc:    'Responsive frontend shopping UI with product listings, cart design, and modern responsive layout.',
    image:   '/proj_ecommerce.png',
    stack:   ['React', 'Bootstrap CSS', 'JavaScript'],
    color:   '#818cf8',
    github:  'https://github.com/akileswaran',
    live:    'https://ecommerce-akil.netlify.app/',
  },
  {
    title:   'AI Theme',
    desc:    'Futuristic AI-themed landing page with glowing UI, animations, and modern components.',
    image:   '/proj_newsdash.png',
    stack:   ['React', 'CSS3', 'JavaScript'],
    color:   '#38bdf8',
    github:  'https://github.com/akileswaran',
    live:    'https://api-ai-nova.netlify.app/login',
  },
  {
    title:   'Hotel Reservation',
    desc:    'Modern hotel booking frontend with room listings, booking UI, and responsive design.',
    image:   '/proj_restaurant.png',
    stack:   ['React', 'CSS3', 'JavaScript'],
    color:   '#f59e0b',
    github:  'https://github.com/akileswaran',
    live:    'https://hotel-reservation-nova.netlify.app/',
  },
  {
    title:   'Hospital-Nova',
    desc:    'Hospital management frontend dashboard with patient, doctor, and appointment UI screens.',
    image:   '/proj_taskmanager.png',
    stack:   ['React', 'Bootstrap CSS', 'CSS3'],
    color:   '#34d399',
    github:  'https://github.com/akileswaran',
    live:    'https://hospital-nova.netlify.app/',
  },
  {
    title:   'Driven-Safety',
    desc:    'Road safety awareness and monitoring themed responsive website with modern UI sections.',
    image:   '/proj_restaurant.png',
    stack:   ['HTML5', 'CSS3', 'JavaScript'],
    color:   '#fe2c55',
    github:  'https://github.com/akileswaran',
    live:    'https://driven-nova-update.netlify.app/login',
  },
  {
    title:   'Library Management',
    desc:    'Frontend library system UI with book listings, dashboard, and student management interface.',
    image:   '/proj_taskmanager.png',
    stack:   ['React', 'CSS3', 'JavaScript'],
    color:   '#c084fc',
    github:  'https://github.com/akileswaran',
    live:    'https://library-santhiya.netlify.app/login',
  },
  {
    title:   'Cyber Theme',
    desc:    'Cyberpunk-inspired futuristic website with neon glow effects and animated interface.',
    image:   '/proj_newsdash.png',
    stack:   ['HTML5', 'CSS3', 'JavaScript'],
    color:   '#00ff88',
    github:  'https://github.com/akileswaran',
    live:    'https://cyber-security-nova.netlify.app/',
  },
  {
    title:   'API Theme',
    desc:    'Frontend application consuming public APIs and displaying dynamic data with modern UI.',
    image:   '/proj_newsdash.png',
    stack:   ['React', 'REST API', 'JavaScript'],
    color:   '#38bdf8',
    github:  'https://github.com/akileswaran',
    live:    'https://api-update-nova.netlify.app/login',
  },
  {
    title:   'College Complaint Management',
    desc:    'Responsive complaint management frontend for students with form handling and dashboard UI.',
    image:   '/proj_taskmanager.png',
    stack:   ['React', 'CSS3', 'JavaScript'],
    color:   '#818cf8',
    github:  'https://github.com/akileswaran',
    live:    'https://college-complaint-ms-irs-lika.netlify.app/',
  },
];

const FULLSTACK = [
  {
    title:   'Calculator App',
    desc:    'Simple calculator application with clean UI, keyboard support, and backend integration.',
    image:   '/proj_taskmanager.png',
    stack:   ['React', 'Node.js', 'Express'],
    color:   '#818cf8',
    github:  'https://github.com/akileswaran',
    live:    '#',
  },
  {
    title:   'Weather App',
    desc:    'Real-time weather forecast application using OpenWeather API with full stack functionality.',
    image:   '/proj_newsdash.png',
    stack:   ['React', 'Node.js', 'REST API'],
    color:   '#38bdf8',
    github:  'https://github.com/akileswaran',
    live:    '#',
  },
  {
    title:   'Simple CRM',
    desc:    'Customer relationship management system with user authentication and dashboard management.',
    image:   '/proj_taskmanager.png',
    stack:   ['React', 'Node.js', 'MongoDB', 'Express'],
    color:   '#34d399',
    github:  'https://github.com/akileswaran',
    live:    '#',
  },
  {
    title:   'Simple E-Commerce',
    desc:    'Full stack e-commerce application with authentication, product management, and order flow.',
    image:   '/proj_ecommerce.png',
    stack:   ['React', 'Node.js', 'MongoDB', 'MySQL'],
    color:   '#c084fc',
    github:  'https://github.com/akileswaran',
    live:    '#',
  },
];

const TABS = [
  { id: 'frontend',  label: 'Frontend',   icon: RiCodeSSlashLine, count: FRONTEND.length  },
  { id: 'fullstack', label: 'Full Stack',  icon: RiStackLine,      count: FULLSTACK.length },
];

import Particles from '@/components/Particles';

/* ── Single project card ── */
function Card({ title, desc, image, stack, color, github, live }) {
  return (
    <div className={styles.card} style={{ '--acc': color }}>
      {/* Image */}
      <div className={styles.imgWrap}>
        <Image src={image} alt={title} fill sizes="(max-width:768px)100vw,33vw" className={styles.img} />
        {/* Hover overlay */}
        <div className={styles.overlay}>
          <a href={live} target="_blank" rel="noopener noreferrer" className={styles.oBtn}>
            <RiExternalLinkLine size={15} /> Live
          </a>
        </div>
        {/* Badge */}
        <span className={styles.badge}><RiCheckLine size={10} /> BUILD COMPLETE</span>
        {/* Glow border on hover */}
        <div className={styles.imgGlow} />
      </div>

      {/* Body */}
      <div className={styles.body}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.desc}>{desc}</p>
        <div className={styles.chips}>
          {stack.map(s => <span key={s} className={styles.chip}>{s}</span>)}
        </div>
      </div>
    </div>
  );
}

export default function Launchpad() {
  const [activeTab, setActiveTab] = useState('frontend');
  const [animating, setAnimating]  = useState(false);
  const headerRef = useScrollReveal();

  const projects = activeTab === 'frontend' ? FRONTEND : FULLSTACK;

  const switchTab = (id) => {
    if (id === activeTab) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveTab(id);
      setAnimating(false);
    }, 220);
  };

  return (
    <section id="launchpad" className="section">
      <Particles />
      <div className="container">

        {/* Header */}
        <div ref={headerRef} className={`${styles.header} reveal`}>
          <span className="section-label">Projects</span>
          <h2 className="section-title">
            My <span className="grad">Portfolio</span>
          </h2>
          <p className={styles.sub}>A collection of projects built with dedication.</p>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          {TABS.map(({ id, label, icon: Icon, count }) => (
            <button
              key={id}
              className={`${styles.tab} ${activeTab === id ? styles.tabActive : ''}`}
              onClick={() => switchTab(id)}
            >
              <Icon size={15} />
              {label}
              <span className={styles.tabCount}>{count}</span>
            </button>
          ))}
          {/* Sliding pill indicator */}
          <div
            className={styles.tabPill}
            style={{ transform: activeTab === 'fullstack' ? 'translateX(calc(100% + 8px))' : 'translateX(0)' }}
          />
        </div>

        {/* Grid */}
        <div className={`${styles.grid} ${animating ? styles.fadeOut : styles.fadeIn}`}>
          {projects.map(p => <Card key={p.title + activeTab} {...p} />)}
        </div>

      </div>
    </section>
  );
}
