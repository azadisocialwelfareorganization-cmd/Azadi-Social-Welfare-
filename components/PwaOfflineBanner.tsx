import React, { useState, useEffect } from 'react';
import { WifiOff, Download, X, CheckCircle2 } from 'lucide-react';
import { useApp } from '../AppContext';

export const PwaOfflineBanner: React.FC = () => {
  const { lang } = useApp();
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallBanner, setShowInstallBanner] = useState(false);
  const [installed, setInstalled] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Only show banner if user hasn't dismissed it in this session
      if (!sessionStorage.getItem('pwa_banner_dismissed')) {
        setShowInstallBanner(true);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    window.addEventListener('appinstalled', () => {
      setInstalled(true);
      setShowInstallBanner(false);
      setDeferredPrompt(null);
    });

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      console.log('[PWA] User accepted install prompt');
      setInstalled(true);
    }
    setDeferredPrompt(null);
    setShowInstallBanner(false);
  };

  const handleDismissInstall = () => {
    setShowInstallBanner(false);
    sessionStorage.setItem('pwa_banner_dismissed', 'true');
  };

  return (
    <div className="fixed bottom-20 lg:bottom-6 left-4 right-4 md:left-auto md:right-6 z-50 flex flex-col gap-3 max-w-md pointer-events-none">
      
      {/* Offline Alert Toast */}
      {isOffline && (
        <div className="pointer-events-auto bg-amber-600 text-white p-4 rounded-2xl shadow-2xl border border-amber-400/30 flex items-center gap-3 animate-in slide-in-from-bottom-5 duration-300">
          <WifiOff size={22} className="flex-shrink-0 animate-pulse text-amber-200" />
          <div className="flex-grow text-xs md:text-sm font-semibold leading-snug">
            <p className="font-bold">
              {lang === 'bn' ? 'আপনার ডিভাইসটি অফলাইনে আছে' : 'You are currently offline'}
            </p>
            <p className="opacity-90 text-[11px] font-normal">
              {lang === 'bn' 
                ? 'সংরক্ষিত পেজসমূহ আপনি এখনো ব্যবহার করতে পারবেন।' 
                : 'Pre-cached pages remain available offline.'}
            </p>
          </div>
        </div>
      )}

      {/* PWA Install Prompt Banner */}
      {showInstallBanner && !installed && (
        <div className="pointer-events-auto bg-emerald-950 text-white p-4 rounded-2xl shadow-2xl border border-emerald-500/30 flex items-center justify-between gap-3 animate-in slide-in-from-bottom-5 duration-300">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 flex items-center justify-center text-white font-black text-sm flex-shrink-0 shadow-inner">
              A
            </div>
            <div>
              <p className="text-xs md:text-sm font-black text-emerald-100 leading-tight">
                {lang === 'bn' ? 'অ্যাপ হিসেবে ইন্সটল করুন' : 'Install Azadi Welfare App'}
              </p>
              <p className="text-[10px] text-emerald-300/80 font-medium mt-0.5">
                {lang === 'bn' ? 'অফলাইনে দ্রুত ব্যবহারের জন্য' : 'Fast, offline access from your home screen'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleInstallClick}
              className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-white font-black text-xs rounded-xl shadow-lg transition-all flex items-center gap-1.5"
            >
              <Download size={14} />
              {lang === 'bn' ? 'ইন্সটল' : 'Install'}
            </button>
            <button
              onClick={handleDismissInstall}
              className="p-1.5 text-emerald-300 hover:text-white transition-colors"
              title="Dismiss"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Install Success Toast */}
      {installed && (
        <div className="pointer-events-auto bg-emerald-700 text-white p-3 rounded-xl shadow-xl flex items-center gap-2 text-xs font-bold animate-in fade-in duration-300">
          <CheckCircle2 size={16} />
          <span>{lang === 'bn' ? 'আজাদী অ্যাপ সাফল্যজনকভাবে ইন্সটল হয়েছে!' : 'Azadi App installed successfully!'}</span>
        </div>
      )}

    </div>
  );
};

export default PwaOfflineBanner;
