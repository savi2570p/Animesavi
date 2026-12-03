import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { applyWinterTheme, readWinterTheme } from '@/lib/winterTheme';

export function allowsWinterSnowfall(pathname: string): boolean {
  return pathname === '/' || /^\/welcome\/?$/.test(pathname) || /^\/anime\/[^/]+\/?$/.test(pathname);
}

/** Snowfall is decorative only on Welcome, Home and anime details, never players. */
export function WinterSnowfallHost() {
  const { pathname } = useLocation();
  const [on, setOn] = useState(() => document.documentElement.classList.contains('winter-mode'));
  useEffect(() => {
    const el = document.documentElement;
    if (readWinterTheme()) { applyWinterTheme(true); setOn(true); }
    const mo = new MutationObserver(() => setOn(el.classList.contains('winter-mode')));
    mo.observe(el, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, []);
  return on && allowsWinterSnowfall(pathname) ? createPortal(<WinterSnowfall />, document.body) : null;
}

/** Canvas snowfall: flakes drift down with gentle sway; pauses in hidden tabs. */
export function WinterSnowfall() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, last = performance.now();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => { w = window.innerWidth; h = window.innerHeight; canvas.width = w * dpr; canvas.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize();
    const count = Math.round(Math.min(140, Math.max(40, (w * h) / 14000)));
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h, r: 0.8 + Math.random() * 2.4,
      v: 25 + Math.random() * 55, sway: Math.random() * Math.PI * 2, o: 0.4 + Math.random() * 0.5,
    }));
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        if (!reduced) { f.y += f.v * dt; f.sway += dt; f.x += Math.sin(f.sway) * 12 * dt; }
        if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w; }
        if (f.x > w + 5) f.x = -5; else if (f.x < -5) f.x = w + 5;
        ctx.globalAlpha = f.o; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    const onVis = () => { cancelAnimationFrame(raf); if (document.visibilityState === 'visible' && !reduced) { last = performance.now(); raf = requestAnimationFrame(draw); } };
    window.addEventListener('resize', resize); document.addEventListener('visibilitychange', onVis);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); document.removeEventListener('visibilitychange', onVis); };
  }, []);
  return <canvas ref={ref} className="winter-snowfall" aria-hidden="true" />;
}
