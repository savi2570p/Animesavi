import { useEffect, useState } from 'react';
import { Snowflake } from 'lucide-react';
import { isWinterThemeAvailable, readWinterTheme, saveWinterTheme, applyWinterTheme } from '@/lib/winterTheme';

export function WinterToggle() {
  const available = isWinterThemeAvailable();
  const [on, setOn] = useState(() => readWinterTheme());
  useEffect(() => { applyWinterTheme(available && on); }, [on, available]);
  if (!available) return null;
  return (
    <button type="button" aria-label="Frozen start" aria-pressed={on} title="Frozen start"
      onClick={() => { const next = !on; setOn(next); saveWinterTheme(next); }}
      className={`winter-toggle ${on ? 'is-on' : ''}`}>
      <Snowflake className="h-[18px] w-[18px]" />
    </button>
  );
}
