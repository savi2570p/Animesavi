import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Snowflake } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { isWinterThemeAvailable } from '@/lib/winterTheme';

const KEY = 'winter_notice_disabled';
const SESSION_KEY = 'winter_notice_seen_session';

export function WinterNotice() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (pathname !== '/' || !isWinterThemeAvailable()) return;
    try {
      if (localStorage.getItem(KEY) === 'true' || sessionStorage.getItem(SESSION_KEY)) return;
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch { return; }
    const t = window.setTimeout(() => setOpen(true), 1500);
    return () => clearTimeout(t);
  }, [pathname]);
  const never = () => { try { localStorage.setItem(KEY, 'true'); } catch { /* ignore */ } setOpen(false); };
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-sm">
        <div className="flex items-center gap-2 text-sky-200"><Snowflake className="h-5 w-5" /><span className="text-xs uppercase tracking-widest">Limited time</span></div>
        <DialogTitle>Winter Mode is here</DialogTitle>
        <DialogDescription>
          Tap the snowflake icon next to your profile for an icy theme with snowfall. Available until 31 January 2027 only.
        </DialogDescription>
        <div className="flex flex-wrap gap-2 pt-2">
          <Button onClick={() => setOpen(false)}>Got it</Button>
          <Button variant="outline" onClick={never}>Don't show again</Button>
          <Button variant="ghost" asChild><Link to="/notices" onClick={() => setOpen(false)}>View notices</Link></Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
