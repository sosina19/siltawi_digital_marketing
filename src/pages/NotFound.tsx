import React from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export const NotFound: React.FC = () => {
  const { t } = useApp();

  return (
    <div id="not-found-page-container" className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center space-y-8 max-w-lg mx-auto select-none">
      
      <motion.div
        animate={{ rotate: [0, -10, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeOut' }}
        className="p-5 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center border border-rose-500/20"
      >
        <ShieldAlert className="w-10 h-10" />
      </motion.div>

      <div className="space-y-3.5">
        <h1 className="font-display font-black text-6xl sm:text-7xl text-slate-900 dark:text-white leading-none tracking-tight">
          404
        </h1>
        <h3 className="font-display font-black text-xl sm:text-2xl text-slate-800 dark:text-slate-100">
          {t('error404Title')}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
          {t('error404Sub')}
        </p>
      </div>

      <div className="pt-2">
        <NavLink
          id="not-found-back-home-link"
          to="/"
          className="px-8 py-3.5 rounded-full btn-primary-gradient text-white font-extrabold text-xs tracking-widest uppercase transition-all shadow-lg shadow-blue-500/10 flex items-center gap-2 cursor-pointer hover:-translate-y-0.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{t('backToHome')}</span>
        </NavLink>
      </div>

    </div>
  );
};
