import React, { useEffect, useState } from 'react';
import { Download, Smartphone, WifiOff, X } from 'lucide-react';
import { UI_STRINGS } from '../data/i18n';
import { UiLanguage } from '../types/atlas';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    setIsInstalled(isStandalone);

    const ua = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(ua));

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);

    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  return isOnline;
}

export const PWAInstallButton: React.FC<{ uiLang: UiLanguage; compact?: boolean }> = ({
  uiLang,
  compact = false,
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const t = UI_STRINGS[uiLang];

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center justify-center gap-2 px-4 py-2 min-h-[44px] rounded-xl text-sm font-semibold whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
        style={{
          backgroundColor: 'var(--ui-accent)',
          color: 'var(--ui-accent-contrast)',
        }}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>{compact ? (uiLang === 'ar' ? 'تثبيت' : 'Install') : t.pwa.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center justify-center gap-2 px-3.5 py-2 min-h-[44px] rounded-xl border text-xs font-medium whitespace-nowrap shrink-0 transition-colors"
          style={{
            backgroundColor: 'var(--ui-surface-2)',
            borderColor: 'var(--ui-border)',
            color: 'var(--ui-text)',
          }}
        >
          <Smartphone className="w-4 h-4 shrink-0" />
          <span>{t.pwa.installIOS}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 bg-black/65 flex items-center justify-center p-4">
            <div
              className="w-full max-w-sm rounded-2xl border p-5 shadow-2xl space-y-4"
              style={{
                backgroundColor: 'var(--ui-surface)',
                borderColor: 'var(--ui-border)',
                color: 'var(--ui-text)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-semibold">{t.pwa.iosGuideTitle}</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="p-1.5 rounded-lg"
                  style={{ color: 'var(--ui-muted)' }}
                  aria-label={t.quiz.close}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ol className="space-y-2 text-sm list-decimal list-inside" style={{ color: 'var(--ui-muted)' }}>
                <li>{t.pwa.iosGuideStep1}</li>
                <li>{t.pwa.iosGuideStep2}</li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2.5 rounded-xl text-sm font-semibold"
                style={{
                  backgroundColor: 'var(--ui-accent)',
                  color: 'var(--ui-accent-contrast)',
                }}
              >
                {t.quiz.close}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC<{ uiLang: UiLanguage }> = ({ uiLang }) => {
  const isOnline = useOnlineStatus();
  const t = UI_STRINGS[uiLang];
  const isAndroidApk =
    typeof window !== 'undefined' && window.location.hostname === 'appassets.androidplatform.net';

  if (isOnline || isAndroidApk) return null;

  return (
    <div
      role="status"
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-4 sm:max-w-md z-50 flex items-center gap-2.5 rounded-xl border px-3.5 py-2.5 text-xs font-medium shadow-xl"
      style={{
        backgroundColor: 'var(--ui-surface)',
        borderColor: '#d97706',
        color: 'var(--ui-text)',
      }}
    >
      <WifiOff className="w-4 h-4 text-amber-500 shrink-0" />
      <span>{t.pwa.offlineBanner}</span>
    </div>
  );
};
