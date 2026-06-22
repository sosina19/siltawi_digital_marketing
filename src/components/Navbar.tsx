import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Sun, Moon, Globe, ArrowRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export const Navbar: React.FC = () => {
  const { language, setLanguage, theme, toggleTheme, t } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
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
    setMobileOpen(false);
  };

  return (
    <header
      id="main-navigation-header"
      className={`fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 dark:bg-slate-950/95 backdrop-blur-md shadow-sm border-b border-slate-200/50 dark:border-slate-850/80 py-3.5'
          : 'bg-transparent py-5 sm:py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo Node */}
        <a 
          id="nav-brand-logo-link" 
          href="/" 
          onClick={handleLogoClick} 
          className="flex items-center gap-2.5 sm:gap-3 group transition-transform duration-200 select-none cursor-pointer"
        >
          <img
            id="nav-brand-logo-img"
            src="https://workshop.siltawi.com/siltawi_logo_normal_eng_v2.svg"
            alt="Siltawi Logo"
            className="h-8 sm:h-9.5 w-auto transition-transform duration-300 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col text-left">
            <span id="brand-word-title" className="font-display font-bold text-lg sm:text-xl leading-tight tracking-wide text-slate-900 dark:text-white transition-colors group-hover:text-primary-blue dark:group-hover:text-brand-cyan">
              {t('brandName')}
            </span>
            <span id="brand-word-subtitle" className="text-[9px] sm:text-[10px] font-mono tracking-widest text-slate-500 dark:text-slate-400 capitalize">
              {t('brandSubtitle')}
            </span>
          </div>
        </a>

        {/* Desktop Links Container */}
        <nav id="desktop-links-nav" className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink
              id={`nav-link-${item.path.replace('/', '') || 'home'}`}
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-sm font-semibold tracking-wide transition-all duration-250 relative py-2 px-1 hover:text-primary-blue dark:hover:text-brand-cyan select-none ${
                  isActive
                    ? 'text-primary-blue dark:text-brand-cyan'
                    : 'text-slate-650 dark:text-slate-205'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.name}</span>
                  {/* High-end hover indicator animation line */}
                  <span
                    className={`absolute bottom-0 left-0 h-[2.5px] bg-primary-blue dark:bg-brand-cyan transition-all duration-350 rounded-full ${
                      isActive ? 'w-full scale-x-100' : 'w-0 hover:w-full scale-x-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Control utility cluster */}
        <div id="desktop-controls-panel" className="hidden lg:flex items-center gap-4">
          
          {/* Light / Dark Mode Toggle */}
          <button
            id="theme-toggler"
            onClick={toggleTheme}
            type="button"
            className="p-2.5 rounded-full bg-slate-100/50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/80 transition-colors text-slate-600 dark:text-slate-350 cursor-pointer"
            title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          >
            {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-amber-500" /> : <Moon className="w-4.5 h-4.5 text-slate-550 dark:text-slate-350" />}
          </button>

          {/* Amharic / English toggle */}
          <button
            id="language-switcher"
            onClick={handleLanguageToggle}
            type="button"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-100/50 hover:bg-slate-100 dark:bg-slate-800/40 dark:hover:bg-slate-800/80 transition-colors text-xs font-bold text-slate-600 dark:text-slate-300 cursor-pointer animate-none"
          >
            <Globe className="w-3.5 h-3.5 text-slate-400" />
            <span>{language === 'en' ? 'AM' : 'EN'}</span>
          </button>

          {/* Nav Call to action */}
          <NavLink
            id="nav-cta-btn"
            to="/contact"
            className="flex items-center gap-2 px-6 py-2.5 rounded-full btn-primary-gradient text-xs uppercase tracking-wider font-extrabold cursor-pointer"
          >
            <span>{t('getStarted')}</span>
            <ArrowRight className="w-4 h-4" />
          </NavLink>
        </div>

        {/* Mobile controls & hamburger cluster */}
        <div id="mobile-control-actions" className="flex items-center gap-2 lg:hidden">
          
          <button
            id="mobile-theme-utility"
            onClick={toggleTheme}
            type="button"
            className="p-2 rounded-lg bg-slate-100/40 dark:bg-slate-800/30 text-slate-600 dark:text-slate-300"
          >
            {theme === 'dark' ? <Sun className="w-4.5 h-4.5 text-amber-500" /> : <Moon className="w-4.5 h-4.5" />}
          </button>

          <button
            id="mobile-language-utility"
            onClick={handleLanguageToggle}
            type="button"
            className="px-3 py-1.5 rounded-lg bg-slate-100/40 dark:bg-slate-800/30 text-slate-600 dark:text-slate-300 font-bold text-xs"
          >
            {language === 'en' ? 'AM' : 'EN'}
          </button>

          <button
            id="mobile-menu-drawer-toggler"
            onClick={() => setMobileOpen(!mobileOpen)}
            type="button"
            className="p-2 rounded-lg bg-slate-100/40 dark:bg-slate-800/30 text-slate-600 dark:text-slate-300 flex items-center justify-center cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5.5 h-5.5" /> : <Menu className="w-5.5 h-5.5" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Slide Panel overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Dark blur background shield */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 top-[65px] bg-slate-900/60 dark:bg-black/70 backdrop-blur-sm z-30 lg:hidden"
            />
            
            {/* Sliding cabinet menu */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed top-[65px] right-0 bottom-0 w-80 max-w-full bg-white dark:bg-slate-950 border-l border-slate-200/50 dark:border-slate-800/80 shadow-2xl z-40 p-6 flex flex-col justify-between overflow-y-auto lg:hidden"
            >
              <div className="flex flex-col gap-2 pt-4">
                {navItems.map((item) => (
                  <NavLink
                    id={`mobile-link-${item.path.replace('/', '') || 'home'}`}
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `text-base font-bold py-3.5 px-4 rounded-xl transition-all flex items-center justify-between ${
                        isActive
                          ? 'bg-blue-600/10 text-primary-blue dark:bg-cyan-500/10 dark:text-brand-cyan'
                          : 'text-slate-800 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-900/50'
                      }`
                    }
                  >
                    <span>{item.name}</span>
                    <ArrowRight className="w-4 h-4 text-slate-450" />
                  </NavLink>
                ))}
              </div>

              <div className="pt-6 border-t border-slate-100 dark:border-slate-800/85">
                <NavLink
                  id="mobile-cta-btn"
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2.5 w-full py-4 rounded-xl btn-primary-gradient text-xs uppercase tracking-wider font-extrabold"
                >
                  <span>{t('getStarted')}</span>
                  <ArrowRight className="w-4.5 h-4.5" />
                </NavLink>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

    </header>
  );
};
