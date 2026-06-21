import React from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export const NotFound: React.FC = () => {
  const { t } = useApp();

  return (
    <div id="not-found-page-container" className="min-h-[60vh] flex flex-col items-center justify-center p-6 text-center space-y-6 max-w-lg mx-auto select-none">
      
      <motion.div
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeOut' }}
        className="p-5 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center border border-rose-500/20"
      >
        <ShieldAlert className="w-10 h-10" />
      </motion.div>

      <div className="space-y-2">
        <h1 className="font-display font-black text-3xl sm:text-5xl text-slate-900 dark:text-white leading-none">
          404
        </h1>
        <h3 className="font-display font-bold text-lg sm:text-xl text-slate-800 dark:text-slate-200">
          {t('error404Title')}
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          {t('error404Sub')}
        </p>
      </div>

      <div className="pt-4">
        <NavLink
          id="not-found-back-home-link"
          to="/"
          className="px-6 py-3 rounded-xl bg-brand-cyan hover:bg-brand-teal text-slate-950 hover:text-white font-bold text-xs tracking-wider uppercase transition-colors shadow-md shadow-brand-cyan/10 flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('backToHome')}
        </NavLink>
      </div>

    </div>
  );
};
