import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Sun, Moon, Globe, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export const Navbar: React.FC = () => {
  const { language, setLanguage, theme, toggleTheme, t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route changes
  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const navItems = [
    { name: t('home'), path: '/' },
    { name: t('about'), path: '/about' },
    { name: t('services'), path: '/services' },
    { name: t('portfolio'), path: '/portfolio' },
    { name: t('team'), path: '/team' },
    { name: t('testimonials'), path: '/testimonials' },
    { name: t('contact'), path: '/contact' },
  ];

  const handleLanguageToggle = () => {
    setLanguage(language === 'en' ? 'am' : 'en');
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="main-navigation-header"
      className="fixed top-0 left-0 right-0 z-40 w-full px-4 sm:px-6 lg:px-8 pt-4 pointer-events-none"
    >
      <div
        className={`mx-auto max-w-6xl w-full rounded-2xl md:rounded-full pointer-events-auto transition-all duration-300 ${
          scrolled
            ? 'glass-nav shadow-lg shadow-slate-900/10 py-3 px-6'
            : 'bg-white/40 dark:bg-slate-900/20 border border-slate-200/50 dark:border-white/5 py-4 px-5 sm:px-6'
        } flex items-center justify-between`}
      >
        
        {/* Brand Logo Node */}
        <a id="nav-brand-logo-link" href="/" onClick={handleLogoClick} className="flex items-center gap-2.5 group transition-transform duration-200 hover:scale-[1.02]">
          <img
            id="nav-brand-logo-img"
            src="https://workshop.siltawi.com/siltawi_logo_normal_eng_v2.svg"
            alt="Siltawi Logo"
            className="h-8 sm:h-9 w-auto transition-transform duration-200 group-hover:rotate-6"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col select-none text-left">
            <span id="brand-word-title" className="font-display font-bold text-base sm:text-lg leading-tight tracking-wide text-slate-900 dark:text-white group-hover:text-primary-blue dark:group-hover:text-brand-cyan transition-colors">
              {t('brandName')}
            </span>
            <span id="brand-word-subtitle" className="text-[9px] sm:text-[10px] font-mono tracking-widest text-slate-700 dark:text-slate-400 capitalize">
              {t('brandSubtitle')}
            </span>
          </div>
        </a>

        {/* Desktop Links Container */}
        <nav id="desktop-links-nav" className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <NavLink
              id={`nav-link-${item.path.replace('/', '') || 'home'}`}
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-[13px] font-medium tracking-wide transition-all duration-200 relative py-1.5 px-0.5 hover:text-primary-blue dark:hover:text-brand-cyan hover:-translate-y-0.5 group flex flex-col items-center select-none ${
                  isActive
                    ? 'text-primary-blue dark:text-brand-cyan font-semibold'
                    : 'text-slate-600 dark:text-slate-300'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative z-10">{item.name}</span>
                  {/* Growing underline from center */}
                  <span
                    className={`absolute bottom-0 h-[2.5px] bg-primary-blue dark:bg-brand-cyan transition-all duration-300 origin-center rounded-full ${
                      isActive ? 'w-full scale-x-100' : 'w-full scale-x-0 group-hover:scale-x-100'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Global Controls Panel (Desktop) */}
        <div id="desktop-controls-panel" className="hidden lg:flex items-center gap-3">
          
          {/* Theme Shift Utility */}
          <button
            id="theme-toggler"
            onClick={toggleTheme}
            type="button"
            className="p-2 rounded-full border border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700 hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors cursor-pointer text-slate-600 dark:text-slate-300"
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Lang Selector Switch */}
          <button
            id="language-switcher"
            onClick={handleLanguageToggle}
            type="button"
            className="flex items-center gap-1 px-3 py-2 rounded-full border border-slate-200 hover:border-slate-300 dark:border-slate-800 dark:hover:border-slate-700 hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors cursor-pointer text-xs font-semibold text-slate-600 dark:text-slate-300"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{language === 'en' ? 'AM' : 'EN'}</span>
          </button>

          {/* Core Get Started Action */}
          <NavLink
            id="nav-cta-btn"
            to="/contact"
            className="flex items-center gap-1.5 px-4.5 py-2 rounded-full btn-primary-gradient text-xs uppercase tracking-wider font-bold cursor-pointer"
          >
            <span>{t('getStarted')}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </NavLink>
        </div>

        {/* Mobile Nav Actions */}
        <div id="mobile-control-actions" className="flex items-center gap-1.5 lg:hidden">
          
          <button
            id="mobile-theme-utility"
            onClick={toggleTheme}
            type="button"
            className="p-2 rounded-lg hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors text-slate-600 dark:text-slate-300"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            id="mobile-language-utility"
            onClick={handleLanguageToggle}
            type="button"
            className="p-2 rounded-lg hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors text-slate-600 dark:text-slate-300 font-mono text-xs font-bold"
          >
            {language === 'en' ? 'AM' : 'EN'}
          </button>

          {/* Animated custom hamburger-to-close toggle button */}
          <button
            id="mobile-menu-drawer-toggler"
            onClick={() => setMobileOpen(!mobileOpen)}
            type="button"
            className="p-2 rounded-lg hover:bg-slate-100/80 dark:hover:bg-slate-800/80 transition-colors text-slate-600 dark:text-slate-300 flex flex-col justify-center items-end gap-1.5 w-9 h-9 cursor-pointer"
            aria-label="Toggle menu"
          >
            <span className={`h-0.5 bg-current transition-all duration-300 rounded-full ${mobileOpen ? 'w-5 translate-y-2 rotate-45' : 'w-5'}`} />
            <span className={`h-0.5 bg-current transition-all duration-200 rounded-full ${mobileOpen ? 'w-0 opacity-0' : 'w-3.5'}`} />
            <span className={`h-0.5 bg-current transition-all duration-300 rounded-full ${mobileOpen ? 'w-5 -translate-y-2 -rotate-45' : 'w-4'}`} />
          </button>
        </div>

      </div>

      {/* Mobile Menu Drawer Slide List Container */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="lg:hidden mt-2 pointer-events-auto w-full max-w-md mx-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="px-5 py-5 flex flex-col gap-3">
              {navItems.map((item) => (
                <NavLink
                  id={`mobile-link-${item.path.replace('/', '') || 'home'}`}
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `text-sm font-semibold py-2.5 px-3 rounded-xl transition-all duration-150 flex items-center justify-between ${
                      isActive
                        ? 'bg-blue-50/50 text-blue-600 dark:bg-blue-950/20 dark:text-brand-cyan'
                        : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/50'
                    }`
                  }
                >
                  <span>{item.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </NavLink>
              ))}

              <div className="pt-3.5 mt-1 border-t border-slate-100 dark:border-slate-800/85">
                <NavLink
                  id="mobile-cta-btn"
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl btn-primary-gradient text-xs uppercase tracking-wider font-bold"
                >
                  <span>{t('getStarted')}</span>
                  <ArrowRight className="w-4 h-4" />
                </NavLink>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
};
