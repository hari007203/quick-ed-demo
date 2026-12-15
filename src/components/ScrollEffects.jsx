import { useEffect, useRef } from 'react';
import './ScrollEffects.css';

export default function ScrollEffects() {
  const progress = useRef(null);
  useEffect(() => {
    const bar = progress.current;
    if (!bar) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobile = window.matchMedia('(max-width: 768px), (pointer: coarse)');
    const nav = document.querySelector('.qed-navbar');
    const layers = () => [...document.querySelectorAll('[data-scroll-layer]')];
    let frame = 0;
    let navHeight = 72;
    const measureNav = () => { navHeight = nav?.offsetHeight || 0; };
    const update = () => {
      frame = 0;
      const root = document.documentElement;
      const range = root.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0})`;
      bar.style.top = `${navHeight}px`;
      if (motion.matches || mobile.matches) return;
      const viewport = window.innerHeight;
      const positions = layers().map(layer => ({ layer, rect: layer.parentElement.getBoundingClientRect() }));
      positions.forEach(({ layer, rect }) => {
        if (rect.bottom < 0 || rect.top > viewport) return;
        const offset = Math.max(-1, Math.min(1, (viewport / 2 - (rect.top + rect.height / 2)) / viewport));
        layer.style.transform = `translate3d(0, ${offset * Number(layer.dataset.scrollLayer)}px, 0)`;
      });
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    const reset = () => { layers().forEach(layer => { layer.style.transform = ''; }); schedule(); };
    const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => { measureNav(); schedule(); }) : null;
    observer?.observe(document.body);
    if (nav) observer?.observe(nav);
    window.addEventListener('scroll', schedule, { passive: true });
    const resize = () => { measureNav(); schedule(); };
    window.addEventListener('resize', resize);
    motion.addEventListener('change', reset);
    mobile.addEventListener('change', reset);
    measureNav();
    schedule();
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', resize);
      motion.removeEventListener('change', reset);
      mobile.removeEventListener('change', reset);
      layers().forEach(layer => { layer.style.transform = ''; });
    };
  }, []);
  return <div className="site-scroll-progress" ref={progress} aria-hidden="true" />;
}

export function ScrollDecoration() {
  return <div className="scroll-decoration" aria-hidden="true">
    <span className="scroll-decoration-line" data-scroll-layer="24" />
    <span className="scroll-decoration-dot" data-scroll-layer="34" />
  </div>;
}
