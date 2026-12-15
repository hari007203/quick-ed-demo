import { useEffect, useRef, useState } from 'react';
import logo from '../assets/quick-ed-logo.webp';
import './CinematicIntro.css';

const clamp = n => Math.max(0, Math.min(1, n));
const ease = n => n * n * (3 - 2 * n);
function shouldPlay() {
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function CinematicIntro({ children, onComplete }) {
  const [playing, setPlaying] = useState(shouldPlay);
  const overlayRef = useRef(null);
  const canvasRef = useRef(null);
  const finish = () => setPlaying(false);

  useEffect(() => {
    if (!playing) onComplete?.();
  }, [playing, onComplete]);

  useEffect(() => {
    if (!playing) return;
    const canvas = canvasRef.current;
    const overlay = overlayRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !overlay) { setPlaying(false); return; }
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    let frame = 0, stopped = false, width = 0, height = 0, particles = [], groups = [];
    let start = 0, last = 0, slowFrames = 0, quality = 1;
    let pointerX = -1000, pointerY = -1000;
    const img = new Image();
    const sample = document.createElement('canvas');
    const sampleCtx = sample.getContext('2d', { willReadFrequently: true });
    const colors = ['#F95D22', '#FCC53B', '#FFF9EF'];
    const random = (min, max) => min + Math.random() * (max - min);
    const resize = () => {
      width = window.innerWidth; height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, width < 768 ? 1 : 2);
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (img.complete && img.naturalWidth) sampleLogo();
    };
    const sampleLogo = () => {
      if (stopped || !sampleCtx || !width || !height) return;
      const sw = 180, sh = Math.round(sw * img.naturalHeight / img.naturalWidth);
      sample.width = sw; sample.height = sh;
      sampleCtx.drawImage(img, 0, 0, sw, sh);
      const pixels = sampleCtx.getImageData(0, 0, sw, sh).data;
      const points = [];
      for (let y = 0; y < sh; y += 2) for (let x = 0; x < sw; x += 2) {
        const i = (y * sw + x) * 4;
        if (Math.max(pixels[i], pixels[i + 1], pixels[i + 2]) > 65 && pixels[i + 3] > 100) {
          const tone = pixels[i + 2] > 140 ? 2 : pixels[i + 1] > 140 ? 1 : 0;
          points.push({ x: x / sw - .5, y: y / sh - .5, tone });
        }
      }
      const count = Math.min(width < 700 ? 360 : 1200, points.length);
      particles = Array.from({ length: count }, () => {
        const point = points[Math.floor(Math.random() * points.length)];
        const angle = random(0, Math.PI * 2);
        const depth = random(.6, 1.4);
        return { ...point, cos: Math.cos(angle), sin: Math.sin(angle),
          distance: random(.2, .72) * depth, depth, radius: random(.65, 1.5) };
      });
      groups = Array.from({ length: 9 }, () => []);
      particles.forEach((particle) => {
        particle.sparkTone = Math.floor(Math.random() * 3);
        particle.depthBand = Math.min(2, Math.floor((particle.depth - .6) / .27));
      });
    };
    const move = event => { pointerX = event.clientX; pointerY = event.clientY; };
    const leave = () => { pointerX = -1000; pointerY = -1000; };
    const change = () => { if (motion.matches) setPlaying(false); };
    const draw = time => {
      if (stopped) return;
      if (!start) start = time;
      if (last && time - last > 25) slowFrames++; else slowFrames = Math.max(0, slowFrames - 1);
      if (slowFrames > 8) { quality = Math.max(.4, quality - .15); slowFrames = 0; }
      last = time;
      const elapsed = Math.max(0, time - start);
      const emerge = ease(clamp(elapsed / 600));
      const converge = ease(clamp((elapsed - 600) / 1000));
      const assemble = ease(clamp((elapsed - 1600) / 900));
      const fade = 1 - ease(clamp((elapsed - 2500) / 600));
      const logoOpacity = ease(clamp((elapsed - 2500) / 600));
      const logoWidth = Math.min(width * .72, height * .7, 520);
      if (elapsed >= 2500) overlay.style.setProperty('--logo-opacity', String(logoOpacity));
      if (elapsed >= 3100) overlay.style.setProperty('--intro-opacity', String(1 - ease(clamp((elapsed - 3100) / 500))));
      ctx.clearRect(0, 0, width, height);
      if (fade > 0) {
        groups.forEach(group => { group.length = 0; });
        const limit = Math.floor(particles.length * quality);
        const turnCos = Math.cos(converge * 2.5), turnSin = Math.sin(converge * 2.5);
        const spread = Math.min(width, height) * (1 - converge * .76);
        for (let i = 0; i < limit; i++) {
        const p = particles[i];
        const distance = spread * p.distance;
        const vx = width / 2 + (p.cos * turnCos - p.sin * turnSin) * distance;
        const vy = height / 2 + (p.sin * turnCos + p.cos * turnSin) * distance * .7;
        let x = vx * (1 - assemble) + (width / 2 + p.x * logoWidth) * assemble;
        let y = vy * (1 - assemble) + (height / 2 + p.y * logoWidth * img.naturalHeight / img.naturalWidth) * assemble;
        const dx = x - pointerX, dy = y - pointerY;
        if (Math.abs(dx) < 85 && Math.abs(dy) < 85) {
          const d = Math.hypot(dx, dy);
          if (d > 0 && d < 85) { const force = (1 - d / 85) * 9 * p.depth; x += dx / d * force; y += dy / d * force; }
        }
        p.drawX = x; p.drawY = y;
        groups[(assemble > .65 ? p.tone : p.sparkTone) * 3 + p.depthBand].push(p);
        }
        groups.forEach((group, index) => {
          if (!group.length) return;
          ctx.globalAlpha = clamp(emerge * fade * (.55 + .3 * (.735 + (index % 3) * .27)));
          ctx.fillStyle = colors[Math.floor(index / 3)];
          ctx.beginPath();
          group.forEach(p => {
            const radius = Math.max(0, p.radius * p.depth);
            ctx.moveTo(p.drawX + radius, p.drawY);
            ctx.arc(p.drawX, p.drawY, radius, 0, Math.PI * 2);
          });
          ctx.fill();
        });
      }
      ctx.globalAlpha = 1;
      if (elapsed >= 3600) { setPlaying(false); return; }
      frame = requestAnimationFrame(draw);
    };
    img.onload = sampleLogo;
    img.src = logo;
    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerleave', leave);
    motion.addEventListener('change', change);
    frame = requestAnimationFrame(draw);
    return () => {
      stopped = true; cancelAnimationFrame(frame);
      img.onload = null;
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerleave', leave);
      motion.removeEventListener('change', change);
      document.body.style.overflow = previousOverflow;
    };
  }, [playing]);

  return (
    <>
      <div className={playing ? 'intro-waiting' : undefined} inert={playing || undefined}>{children}</div>
      {playing && <div className="cinematic-intro" ref={overlayRef} role="dialog" aria-modal="true" aria-label="Quick Ed Solutions introduction">
        <canvas ref={canvasRef} aria-hidden="true" />
        <img className="cinematic-logo" src={logo} alt="Quick Ed Solutions — Learn. Build. Succeed." width="896" height="732" fetchPriority="high" />
        <button className="cinematic-skip" type="button" onClick={finish} autoFocus>Skip Intro <span aria-hidden="true">→</span></button>
      </div>}
    </>
  );
}
