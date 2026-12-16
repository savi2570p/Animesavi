import { useState, useEffect } from 'react';
import { X, Download, Share, Plus } from 'lucide-react';
import { SeasonalLogo } from '@/components/layout/SeasonalLogo';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function PWAInstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Skip entirely on embed routes
    const p = window.location.pathname;
    if (p.startsWith('/embed/') || p.startsWith('/embed-') || p.startsWith('/s2')) return;
    // Check if already installed or dismissed
    const dismissed = localStorage.getItem('pwa_install_dismissed');
    const dismissedDate = dismissed ? new Date(dismissed) : null;
    const daysSinceDismissed = dismissedDate 
      ? (Date.now() - dismissedDate.getTime()) / (1000 * 60 * 60 * 24) 
      : Infinity;

    // Check if running in standalone mode (already installed)
    const standalone = window.matchMedia('(display-mode: standalone)').matches 
      || (window.navigator as any).standalone === true;
    setIsStandalone(standalone);

    if (standalone || daysSinceDismissed < 7) {
      return;
    }

    // Detect iOS
    const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    setIsIOS(iOS);

    // For iOS, show custom prompt after delay
    if (iOS && !standalone) {
      const timer = setTimeout(() => {
        if (!document.body.classList.contains('clone-mode')) setShowPrompt(true);
      }, 3000);
      return () => clearTimeout(timer);
    }

    // For Android/Desktop, listen for beforeinstallprompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
      setTimeout(() => {
        if (!document.body.classList.contains('clone-mode')) setShowPrompt(true);
      }, 3000);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowPrompt(false);
      }
      setDeferredPrompt(null);
    }
  };

  const handleDismiss = () => {
    localStorage.setItem('pwa_install_dismissed', new Date().toISOString());
    setShowPrompt(false);
  };

  // Don't show if already installed
  if (isStandalone || !showPrompt) return null;

  // One compact bar for every device; iOS shows the Share steps instead of an Install button.
  return (
    <aside className="app-global-overlay install-bar-v9" role="dialog" aria-label="Install AnimeSavi+">
      <SeasonalLogo alt="" className="install-bar-v9-logo" />
      <div className="install-bar-v9-copy">
        <p className="install-bar-v9-title">Install AnimeSavi+</p>
        {isIOS ? (
          <p className="install-bar-v9-hint">
            Tap <Share aria-label="Share" /> then <Plus aria-hidden /> Add to Home Screen
          </p>
        ) : (
          <p className="install-bar-v9-hint">Quick home-screen access</p>
        )}
      </div>
      {!isIOS && (
        <button type="button" className="install-bar-v9-cta" onClick={handleInstall} disabled={!deferredPrompt}>
          <Download aria-hidden />Install
        </button>
      )}
      <button type="button" className="install-bar-v9-close" onClick={handleDismiss} aria-label="Dismiss">
        <X aria-hidden />
      </button>
    </aside>
  );
}
