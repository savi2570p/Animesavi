import { useSyncExternalStore } from 'react';
import originalLogo from '@/assets/animesavi-original-logo.jpeg.asset.json';
import winterLogo from '@/assets/animesavi-winter-logo.jpeg.asset.json';
import { isWinterThemeAvailable, readWinterTheme, applyWinterTheme, WINTER_THEME_KEY } from './winterTheme';

export function selectSeasonalLogo(winter: boolean): string {
  return winter ? winterLogo.url : originalLogo.url;
}

const ready = new Set<string>();
const listeners = new Set<() => void>();
let winter = readWinterTheme();
const notify = () => listeners.forEach(listener => listener());

// Start both requests as soon as the navbar module loads, not after navigation.
for (const url of [originalLogo.url, winterLogo.url]) {
  const image = new Image();
  image.onload = async () => {
    try { await image.decode(); } catch { /* Loaded images remain usable without decode support. */ }
    ready.add(url);
    notify();
  };
  image.src = url;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const observer = new MutationObserver(() => {
    winter = document.documentElement.classList.contains('winter-mode');
    notify();
  });
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  const onStorage = (event: StorageEvent) => {
    if (event.key !== WINTER_THEME_KEY && event.key !== null) return;
    winter = readWinterTheme();
    applyWinterTheme(winter);
    notify();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    observer.disconnect();
    window.removeEventListener('storage', onStorage);
  };
}

function snapshot() {
  const url = selectSeasonalLogo(isWinterThemeAvailable() && winter);
  return ready.has(url) ? url : undefined;
}

export function useSeasonalLogo() {
  return useSyncExternalStore(subscribe, snapshot, () => undefined);
}