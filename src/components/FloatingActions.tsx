import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageSquare, Phone, Mail, ArrowUp, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const FloatingActions: React.FC = () => {
  const { t } = useApp();
  const [showScroll, setShowScroll] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="floating-actions" className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 items-end">
      
      {/* Contact Channels Expander */}
      <div className="relative flex flex-col gap-3 items-end">
        <AnimatePresence>
          {isOpen && (
            <div className="flex flex-col gap-3 items-end mb-1">
              
              {/* WhatsApp Action */}
              <motion.a
                id="floating-whatsapp"
                href="https://wa.me/251900000000"
                target="_blank"
                rel="noreferrer"
                initial={{ scale: 0, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0, opacity: 0, y: 15 }}
                title={t('chatWhatsApp')}
                className="p-3 rounded-full bg-emerald-500 text-white shadow-lg hover:bg-emerald-600 hover:scale-110 transition-all duration-200 cursor-pointer flex items-center justify-center"
              >
                <MessageSquare className="w-5 h-5" />
              </motion.a>

              {/* Dial Call Action */}
              <motion.a
                id="floating-call"
                href="tel:+251900000000"
                initial={{ scale: 0, opacity: 0, y: 10 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0, opacity: 0, y: 10 }}
                transition={{ delay: 0.05 }}
                title={t('callUs')}
                className="p-3 rounded-full bg-blue-500 text-white shadow-lg hover:bg-blue-600 hover:scale-110 transition-all duration-200 cursor-pointer flex items-center justify-center"
              >
                <Phone className="w-5 h-5" />
              </motion.a>

              {/* Email Send Action */}
              <motion.a
                id="floating-email"
                href="mailto:info@siltawi.com"
                initial={{ scale: 0, opacity: 0, y: 5 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0, opacity: 0, y: 5 }}
                transition={{ delay: 0.1 }}
                title={t('emailUs')}
                className="p-3 rounded-full bg-rose-500 text-white shadow-lg hover:bg-rose-600 hover:scale-110 transition-all duration-200 cursor-pointer flex items-center justify-center"
              >
                <Mail className="w-5 h-5" />
              </motion.a>
            </div>
          )}
        </AnimatePresence>

        {/* Master Toggle Trigger */}
        <button
          id="floating-channels-toggler"
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          className="p-4 rounded-full bg-brand-cyan text-slate-950 shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer flex items-center justify-center z-10"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6 animate-pulse" />}
        </button>
      </div>

      {/* Back to top Trigger */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            id="back-to-top-btn"
            onClick={scrollToTop}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            type="button"
            className="p-3 rounded-full bg-slate-900/90 hover:bg-black text-white dark:bg-slate-800 dark:hover:bg-slate-700 shadow-md hover:scale-110 transition-all duration-200 cursor-pointer flex items-center justify-center border border-slate-700/50"
            title={t('backToTop')}
          >
            <ArrowUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
};
