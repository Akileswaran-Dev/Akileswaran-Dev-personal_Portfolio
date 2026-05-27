'use client';
import { useEffect, useRef } from 'react';
import styles from '@/styles/CustomCursor.module.css';

export default function CustomCursor() {
  const dotRef   = useRef(null);
  const ringRef  = useRef(null);
  const pos      = useRef({ x: -100, y: -100 });
  const ring     = useRef({ x: -100, y: -100 });
  const rafId    = useRef(null);
  const hovering = useRef(false);

  useEffect(() => {
    const onMove = e => { pos.current = { x: e.clientX, y: e.clientY }; };

    const onEnter = () => { hovering.current = true; };
    const onLeave = () => { hovering.current = false; };

    // Lerp ring towards dot
    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12;
      ring.current.y += (pos.current.y - ring.current.y) * 0.12;

      if (dotRef.current) {
        dotRef.current.style.transform  = `translate(${pos.current.x}px, ${pos.current.y}px)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ring.current.x}px, ${ring.current.y}px)`;
        ringRef.current.style.width     = hovering.current ? '52px' : '36px';
        ringRef.current.style.height    = hovering.current ? '52px' : '36px';
        ringRef.current.style.opacity   = hovering.current ? '0.5' : '1';
        ringRef.current.style.borderColor = hovering.current
          ? 'var(--c-accent)' : 'var(--c-primary)';
      }
      rafId.current = requestAnimationFrame(animate);
    };

    const links = document.querySelectorAll('a, button, [role="button"]');
    links.forEach(el => { el.addEventListener('mouseenter', onEnter); el.addEventListener('mouseleave', onLeave); });

    window.addEventListener('mousemove', onMove);
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className={styles.dot}  aria-hidden="true" />
      <div ref={ringRef} className={styles.ring} aria-hidden="true" />
    </>
  );
}
