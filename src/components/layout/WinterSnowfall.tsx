import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation } from 'react-router-dom';
import { applyWinterTheme, readWinterTheme } from '@/lib/winterTheme';
import { getPerfTier, type PerfTier } from '@/lib/performance/deviceTier';

// Pages that never host playback. Anything else (players, embeds, episode slugs,
// clone shells, unknown routes) stays snow-free to protect video performance.
const SNOW_PAGES = new Set([
  'welcome', 'browse', 'latest-series', 'latest-episodes', 'latest-movies', 'pending-upload', 'crunchy', 'musein',
  'eng-dub', 'sub-only', 'schedule', 'upcoming', 'release-notes', 'developers', 'favorites', 'history',
  'continue-watching', 'settings', 'profile', 'global-chat', 'chat-rules', 'chat-history', 'stats', 'watchlist',
  'notifications', 'notices', 'auth', '404', 'admin', 'upload',
]);

export function allowsWinterSnowfall(pathname: string): boolean {
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 0) return true;
  if (parts[0] === 'anime') return parts.length === 2;
  if (parts.includes('episode')) return false; // episode editor has a video preview
  return SNOW_PAGES.has(parts[0]);
}

const DENSITY: Record<PerfTier, { area: number; max: number; dpr: number }> = {
  high: { area: 14000, max: 140, dpr: 2 },
  medium: { area: 20000, max: 90, dpr: 1.5 },
  low: { area: 32000, max: 45, dpr: 1 },
};
export const MIN_FLAKES = 16;

/** Flake budget for a viewport: fewer on weaker devices and small screens. */
export function snowflakeCount(tier: PerfTier, width: number, height: number): number {
  const d = DENSITY[tier];
  return Math.round(Math.min(d.max, Math.max(MIN_FLAKES, (width * height) / d.area)));
}

/** Budget after a run of slow frames: shed a quarter, never below the floor. */
export function reduceFlakes(active: number): number {
  return Math.max(MIN_FLAKES, Math.floor(active * 0.75));
}

/** Snowfall is decorative on every regular page and never on players or embeds. */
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

type Flake = { x: number; y: number; r: number; v: number; sway: number; amp: number; layer: number };
const LAYER_ALPHA = [0.35, 0.6, 0.9];

/**
 * One canvas layer driven by requestAnimationFrame. Flakes have depth (far ones
 * are smaller, slower and fainter), density follows the device tier and drops
 * further if frames run slow. Stops in hidden tabs and for reduced motion.
 */
export function WinterSnowfall() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current; if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true, desynchronized: true }); if (!ctx) return;
    const tier = getPerfTier();
    const dpr = Math.min(window.devicePixelRatio || 1, DENSITY[tier].dpr);
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let w = 0, h = 0, raf = 0, resizeRaf = 0, last = 0, slow = 0, frames = 0;
    let flakes: Flake[] = [];
    let active = 0, shed = false;

    const make = (): Flake => {
      const z = Math.random();
      return {
        x: Math.random() * w, y: Math.random() * h, r: 0.7 + z * 2.4,
        v: 20 + z * 55 + Math.random() * 12, sway: Math.random() * Math.PI * 2,
        amp: 6 + z * 14, layer: z < 0.4 ? 0 : z < 0.8 ? 1 : 2,
      };
    };
    const paint = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#fff';
      // One path and one fill per depth layer keeps canvas state changes minimal.
      for (let layer = 0; layer < 3; layer++) {
        ctx.globalAlpha = LAYER_ALPHA[layer];
        ctx.beginPath();
        for (let i = 0; i < active; i++) {
          const f = flakes[i];
          if (f.layer !== layer) continue;
          ctx.moveTo(f.x + f.r, f.y);
          ctx.arc(f.x, f.y, f.r, 0, 6.2832);
        }
        ctx.fill();
      }
    };
    const size = () => {
      const nw = window.innerWidth, nh = window.innerHeight;
      if (nw === w && nh === h) return;
      const sx = w ? nw / w : 1, sy = h ? nh / h : 1;
      w = nw; h = nh;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const f of flakes) { f.x *= sx; f.y *= sy; }
      const budget = snowflakeCount(tier, w, h);
      const target = motion.matches ? Math.round(budget * 0.4) : budget;
      while (flakes.length < target) flakes.push(make());
      // Keep a budget already reduced for slow frames; otherwise use the full target.
      active = shed ? Math.min(active, target) : target;
      paint();
    };
    const tick = (now: number) => {
      const raw = last ? now - last : 16.7; last = now;
      const dt = Math.min(0.05, raw / 1000);
      for (let i = 0; i < active; i++) {
        const f = flakes[i];
        f.y += f.v * dt; f.sway += dt * 0.9; f.x += Math.sin(f.sway) * f.amp * dt;
        if (f.y > h + 6) { f.y = -6; f.x = Math.random() * w; }
        if (f.x > w + 6) f.x = -6; else if (f.x < -6) f.x = w + 6;
      }
      paint();
      // Shed flakes when the device cannot hold the frame rate.
      frames++; if (raw > 24) slow++;
      if (frames >= 120) {
        if (slow > 48 && active > MIN_FLAKES) { active = reduceFlakes(active); shed = true; }
        frames = 0; slow = slow > 48 ? 1 : 0;
      }
      raf = requestAnimationFrame(tick);
    };
    const stop = () => cancelAnimationFrame(raf);
    const start = () => {
      stop();
      if (document.visibilityState !== 'visible') return;
      if (motion.matches) { paint(); return; }
      last = 0; frames = 0;
      raf = requestAnimationFrame(tick);
    };
    const onResize = () => {
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(size);
    };
    const onMotion = () => { shed = false; w = 0; flakes = []; size(); start(); };

    size();
    start();
    window.addEventListener('resize', onResize, { passive: true });
    document.addEventListener('visibilitychange', start);
    window.addEventListener('pagehide', stop);
    window.addEventListener('pageshow', start);
    motion.addEventListener?.('change', onMotion);
    return () => {
      stop(); cancelAnimationFrame(resizeRaf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', start);
      window.removeEventListener('pagehide', stop);
      window.removeEventListener('pageshow', start);
      motion.removeEventListener?.('change', onMotion);
      // Release the bitmap straight away rather than waiting for garbage collection.
      canvas.width = 0; canvas.height = 0; flakes = [];
    };
  }, []);
  return <canvas ref={ref} className="winter-snowfall" aria-hidden="true" />;
}
