import React, { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { ParticleBackground } from '../components/ParticleBackground';
import { AnimatedCursor } from '../components/AnimatedCursor';
import { FloatingActions } from '../components/FloatingActions';
import { CookieConsent } from '../components/CookieConsent';
import { AnimatePresence, motion } from 'motion/react';

export const SharedLayout: React.FC = () => {
  const { loading, language } = useApp();
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();

  // Handle scroll depth calculation
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Soft scroll-to-top on route change to navigate screens cleanly
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-hidden selection:bg-blue-500/20 selection:text-blue-600 select-none md:select-text">
      
      {/* Elegant startup logo loader screen */}
      <AnimatePresence>
        {loading && (
          <motion.div
            id="initial-preloader-splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="fixed inset-0 z-50 bg-[#0F172A] flex flex-col items-center justify-center gap-6"
          >
            <div className="relative flex items-center justify-center">
              {/* Outer pulsing neon track orbit */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                className="w-20 h-20 rounded-full border-2 border-slate-800 border-t-blue-600"
              />
              {/* Core agency brand logo vector */}
              <img
                src="https://workshop.siltawi.com/siltawi_logo_normal_eng_v2.svg"
                alt="Siltawi Icon"
                className="absolute h-10 w-auto"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <div className="flex flex-col items-center select-none text-center">
              <motion.h1
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="font-display font-bold text-2xl tracking-widest text-white leading-normal"
              >
                SILTAWI
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="text-[10px] font-mono tracking-[0.4em] text-cyan-400 uppercase mt-1"
              >
                {language === 'en' ? 'Digital Marketing' : 'ዲጂታል ማርኬቲንግ'}
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
 
      {/* Floating Scroll Indicator progress bar */}
      <div id="scroll-progress-bar-track" className="fixed top-0 left-0 right-0 h-[3px] bg-slate-200/50 dark:bg-slate-900/50 z-50 pointer-events-none">
        <div
          id="scroll-progress-bar-filled"
          style={{ width: `${scrollProgress}%` }}
          className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 transition-all duration-75"
        />
      </div>


      {/* Constant network nodes digital mesh layer */}
      <ParticleBackground />

      {/* Sticky top interactive Navbar */}
      <Navbar />

      {/* Content Mount Point frame */}
      <main id="app-main-content-flow" className="flex-grow pt-24 pb-12 relative z-10">
        <Outlet />
      </main>

      {/* Persistent dynamic Footer */}
      <Footer />

      {/* Floating Call/WhatsApp toggler node */}
      <FloatingActions />

      {/* Dynamic Cookie Acceptance overlay banner */}
      <CookieConsent />

    </div>
  );
};
