'use client';
import { useEffect, useRef, useCallback } from 'react';

/**
 * Reusable scroll-reveal hook.
 * Usage: const ref = useScrollReveal();  <div ref={ref} className="reveal">
 * Or for staggered children: <div ref={useScrollReveal(true)} data-stagger>
 */
export function useScrollReveal(stagger = false) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');

        if (stagger) {
          const children = entry.target.querySelectorAll('[data-stagger]');
          children.forEach((child, i) => {
            child.style.transitionDelay = `${i * 100}ms`;
            child.classList.add('is-visible');
          });
        }
        io.unobserve(entry.target);
      }),
      { threshold: 0.12 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [stagger]);

  return ref;
}

/**
 * Animated counter hook — counts from 0 to `target` when in view.
 */
export function useCounter(target, duration = 1600) {
  const ref       = useRef(null);
  const started   = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting || started.current) return;
      started.current = true;

      const isFloat  = String(target).includes('.');
      const numTarget = parseFloat(target);
      const start  = performance.now();

      const tick = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased    = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current  = eased * numTarget;
        el.textContent = isFloat
          ? current.toFixed(1)
          : Math.floor(current).toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
        else el.textContent = isFloat ? numTarget.toFixed(1) : numTarget.toLocaleString();
      };

      requestAnimationFrame(tick);
      io.unobserve(el);
    }, { threshold: 0.5 });

    io.observe(el);
    return () => io.disconnect();
  }, [target, duration]);

  return ref;
}
