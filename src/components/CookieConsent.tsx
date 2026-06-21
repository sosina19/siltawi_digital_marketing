import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useApp } from '../context/AppContext';
import { ShieldAlert } from 'lucide-react';

export const CookieConsent: React.FC = () => {
  const { t } = useApp();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('siltawi_cookies_accepted');
    if (!consent) {
      const timer = setTimeout(() => {
        setVisible(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('siltawi_cookies_accepted', 'true');
    setVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('siltawi_cookies_accepted', 'false');
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          id="cookie-banner"
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed bottom-6 left-6 right-6 md:left-auto md:max-w-md z-50 p-5 rounded-2xl glass-panel shadow-2xl border border-slate-100 dark:border-slate-800"
        >
          <div className="flex gap-4 items-start">
            <div className="bg-brand-cyan/10 p-2 rounded-xl text-brand-cyan shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t('cookieConsent')}
              </p>
              <div className="mt-4 flex gap-3">
                <button
                  id="cookie-accept-btn"
                  onClick={handleAccept}
                  type="button"
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-brand-cyan text-slate-900 hover:bg-brand-teal hover:text-white transition-colors duration-200 cursor-pointer"
                >
                  {t('cookieAccept')}
                </button>
                <button
                  id="cookie-decline-btn"
                  onClick={handleDecline}
                  type="button"
                  className="px-4 py-2 text-xs font-medium rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors duration-200 cursor-pointer"
                >
                  {t('cookieDecline')}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
