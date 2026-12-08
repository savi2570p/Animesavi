import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Snowflake } from 'lucide-react';
import { isWinterThemeAvailable, readWinterTheme, saveWinterTheme, applyWinterTheme } from '@/lib/winterTheme';

export function WinterToggle() {
  const available = isWinterThemeAvailable();
  const [on, setOn] = useState(() => readWinterTheme());
  const [loading, setLoading] = useState<null | boolean>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => { applyWinterTheme(available && on); }, [on, available]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  if (!available) return null;
  const toggle = () => {
    if (loading !== null) return;
    const next = !on;
    setLoading(next);
    // Swap the theme as soon as the veil covers the page, then lift the veil.
    timers.current.push(window.setTimeout(() => { setOn(next); saveWinterTheme(next); }, 170));
    timers.current.push(window.setTimeout(() => { timers.current = []; setLoading(null); }, 720));
  };
  return (
    <>
      <button type="button" aria-label="Frozen start" aria-pressed={on} title="Frozen start"
        onClick={toggle} className={`winter-toggle ${on ? 'is-on' : ''}`}>
        <Snowflake className="h-[18px] w-[18px]" />
      </button>
      {loading !== null && createPortal(
        <div className="winter-loader" role="status" aria-live="polite">
          <div className="winter-loader-inner">
            <Snowflake className="winter-loader-flake" />
            <p className="winter-loader-title">{loading ? 'Frozen start…' : 'Thawing out…'}</p>
            <p className="winter-loader-sub">{loading ? 'Bringing winter to AnimeSavi+' : 'Switching back to the normal theme'}</p>
          </div>
        </div>, document.body)}
    </>
  );
}
