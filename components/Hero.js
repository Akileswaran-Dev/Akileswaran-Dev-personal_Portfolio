'use client';
import { useRef, useEffect } from 'react';
import Image from 'next/image';
import {
  RiGithubLine, RiLinkedinLine, RiDownloadLine,
  RiArrowDownLine, RiShieldLine, RiMapPinLine, RiCodeSSlashLine,
  RiArrowRightLine, RiLayoutGridLine,
} from 'react-icons/ri';
import styles from '@/styles/Hero.module.css';
import Particles from '@/components/Particles';

const ROLES = [
  'Frontend Developer',
  'Full Stack Developer',
  'MERN Developer',
  'React Developer',
  'Next.js Developer',
  'Graphic Designer',
  'Video Editor',
];

export default function Hero() {
  const canvasRef = useRef(null);
  const roleRef   = useRef(null);
  const roleIdx   = useRef(0);
  const displayed = useRef('');
  const deleting  = useRef(false);
  const timerId   = useRef(null);

  /* ── Canvas matrix rain ── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;

    const resize = () => {
      canvas.width  = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const cols  = () => Math.floor(canvas.width / 22);
    let drops   = Array.from({ length: cols() }, () => Math.random() * -60);
    const CHARS = 'アイウエオカキクケコ01ABCDEF@#$%^&*';

    const draw = () => {
      ctx.fillStyle = 'rgba(4,4,13,0.055)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const len = cols();
      if (drops.length !== len) drops = Array.from({ length: len }, () => 0);

      drops.forEach((y, i) => {
        const char  = CHARS[Math.floor(Math.random() * CHARS.length)];
        const alpha = Math.random() > 0.55 ? 0.7 : 0.15;
        ctx.fillStyle = `rgba(129,140,248,${alpha})`;
        ctx.font = '13px JetBrains Mono, monospace';
        ctx.fillText(char, i * 22, y * 22);
        if (y * 22 > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i] += 0.55;
      });
      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  /* ── Typewriter ── */
  useEffect(() => {
    const tick = () => {
      const target = ROLES[roleIdx.current];
      if (!deleting.current) {
        if (displayed.current.length < target.length) {
          displayed.current += target[displayed.current.length];
          timerId.current = setTimeout(tick, 70);
        } else {
          timerId.current = setTimeout(() => { deleting.current = true; tick(); }, 2400);
        }
      } else {
        if (displayed.current.length > 0) {
          displayed.current = displayed.current.slice(0, -1);
          timerId.current = setTimeout(tick, 38);
        } else {
          deleting.current = false;
          roleIdx.current = (roleIdx.current + 1) % ROLES.length;
          timerId.current = setTimeout(tick, 300);
        }
      }
      if (roleRef.current) roleRef.current.textContent = displayed.current;
    };
    tick();
    return () => clearTimeout(timerId.current);
  }, []);

  const goto = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className={styles.hero}>
      {/* Canvas */}
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <Particles />

      {/* Glows */}
      <div className={styles.glowLeft}  aria-hidden="true" />
      <div className={styles.glowRight} aria-hidden="true" />

      <div className={`${styles.inner} container`}>

        {/* ════ LEFT — Clean & Minimal ════ */}
        <div className={styles.content}>

          {/* BIG ROLE — primary hero text */}
          <div className={styles.roleRow}>
            <span ref={roleRef} className={styles.roleText} aria-live="polite" />
            <span className={styles.caret} aria-hidden="true" />
          </div>

          {/* Name — secondary */}
          <p className={styles.greeting}>
            Hi, I'm <span className={styles.nameInline}>Akileswaran</span>
          </p>

          {/* 3 action buttons */}
          <div className={styles.actions}>
            <button className={styles.primaryBtn} onClick={() => goto('launchpad')}>
              View Projects <RiArrowRightLine size={14} />
            </button>

            <a href="https://github.com/akileswaran" target="_blank" rel="noopener noreferrer"
              className={styles.iconBtn} aria-label="GitHub">
              <RiGithubLine size={17} />
            </a>

            <a href="https://www.linkedin.com/in/akileswaran-dev/" target="_blank" rel="noopener noreferrer"
              className={styles.iconBtn} aria-label="LinkedIn">
              <RiLinkedinLine size={17} />
            </a>

            <a href="/resume.pdf" download className={styles.iconBtn} aria-label="Download Resume">
              <RiDownloadLine size={17} />
            </a>
          </div>
        </div>

        {/* ════ RIGHT — Profile Card ════ */}
        <div className={styles.profileWrap}>
          <div className={styles.profileCard}>
            {/* Avatar */}
            <div className={styles.avatarRing}>
              <div className={styles.avatar}>
                <Image
                  src="/user.png"
                  alt="Akileswaran — Security & Full Stack Developer"
                  width={200}
                  height={200}
                  className={styles.avatarImg}
                  priority
                />
              </div>
              <span className={styles.onlineDot} />
            </div>

            {/* Name & role */}
            <div className={styles.cardInfo}>
              <h2 className={styles.cardName}>Akileswaran</h2>
              <p className={styles.cardRole}>
                <RiCodeSSlashLine size={13} /> Frontend &amp; Full Stack Dev
              </p>
              <p className={styles.cardLoc}>
                <RiMapPinLine size={12} /> Chennai, Tamil Nadu
              </p>
            </div>

            {/* Stats row */}
            <div className={styles.statsRow}>
              <div className={styles.stat}>
                <span className={styles.statNum}>1+</span>
                <span className={styles.statLbl}>Years</span>
              </div>
              <div className={styles.statSep} />
              <div className={styles.stat}>
                <span className={styles.statNum}>25+</span>
                <span className={styles.statLbl}>Projects</span>
              </div>
              <div className={styles.statSep} />
              <div className={styles.stat}>
                <span className={styles.statNum}>99%</span>
                <span className={styles.statLbl}>Satisfied</span>
              </div>
            </div>

            {/* Tags */}
            <div className={styles.tags}>
              <span className={styles.tag}><RiCodeSSlashLine size={11} /> MERN Stack</span>
              <span className={styles.tag}><RiLayoutGridLine size={11} /> Next.js</span>
            </div>

            {/* CTA inside card */}
            <button className={styles.cardCta} onClick={() => goto('ping')}>
              Contact Me
            </button>
          </div>

          {/* Decorative glow under card */}
          <div className={styles.cardGlow} />
        </div>
      </div>

      {/* Scroll cue */}
      <button className={styles.scrollCue} onClick={() => goto('origin')} aria-label="Scroll down">
        <RiArrowDownLine size={15} />
      </button>
    </section>
  );
}
