import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { SERVICES } from '../data/companyData';
import { Service } from '../types';
import { Megaphone, Code, Palette, Camera, Search, X, Check, CheckCircle2, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export const Services: React.FC = () => {
  const { t, language } = useApp();
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Helper mapping string to Lucide icon components with beautiful gradient colors
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Megaphone': return <Megaphone className="w-5.5 h-5.5 text-blue-600 dark:text-cyan-400" />;
      case 'Code': return <Code className="w-5.5 h-5.5 text-blue-600 dark:text-cyan-400" />;
      case 'Palette': return <Palette className="w-5.5 h-5.5 text-blue-600 dark:text-cyan-400" />;
      case 'Camera': return <Camera className="w-5.5 h-5.5 text-blue-600 dark:text-cyan-400" />;
      case 'Search': return <Search className="w-5.5 h-5.5 text-blue-600 dark:text-cyan-400" />;
      default: return <Megaphone className="w-5.5 h-5.5 text-blue-600 dark:text-cyan-400" />;
    }
  };

  const targetIndustries = [
    { name: language === 'en' ? 'Startups & Tech' : 'ጀማሪ ድርጅቶች', desc: 'Accelerated MVPs and growth ads' },
    { name: language === 'en' ? 'Hotels & Hospitality' : 'ሆቴሎች እና አገልግሎቶች', desc: 'Booking funnels, Google Maps local SEO' },
    { name: language === 'en' ? 'Real Estate' : 'ሪል እስቴት እና ቤቶች', desc: 'Qualified luxury buyer lead captures' },
    { name: language === 'en' ? 'E-commerce' : 'የኢ-ኮሜርስ ንግድ', desc: 'Secure local Telebirr payment Checkouts' },
  ];

  return (
    <div id="services-page-container" className="space-y-24 md:space-y-36 pb-16">
      
      {/* SECTION 1: HEADER & INTRO */}
      <section id="services-header" className="relative pt-12 md:pt-24 px-6 overflow-hidden text-center">
        {/* Glow */}
        <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-80 sm:w-[500px] h-80 sm:h-[500px] rounded-full bg-blue-550/10 dark:bg-blue-600/5 blur-3xl pointer-events-none" />
        
        <div className="max-w-3xl mx-auto space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-550/5 text-blue-605 border border-blue-500/10 text-xs font-bold uppercase tracking-widest dark:bg-blue-955/20 dark:text-cyan-400">
            <Sparkles className="w-3.5 h-3.5 text-blue-505 dark:text-cyan-400" />
            <span>Creative & Engineering Solutions</span>
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.12] dark:text-white">
            {t('servicesTitle')}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto font-medium">
            {t('servicesSubtitle')}
          </p>
        </div>
      </section>

      {/* SECTION 2: DYNAMIC SERVICES CARDS GRID */}
      <section id="services-grid" className="px-6 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {SERVICES.map((srv) => (
          <motion.div
            layoutId={`service-card-${srv.id}`}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.2 }}
            key={srv.id}
            className="p-8 sm:p-10 rounded-[32px] bg-white dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-850/60 shadow-sm hover:shadow-xl hover:border-blue-500/10 dark:hover:border-cyan-500/10 transition-all duration-350 flex flex-col justify-between h-full space-y-8 text-left group"
          >
            <div className="space-y-5">
              {/* Icon Panel */}
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center shrink-0">
                {getServiceIcon(srv.iconName)}
              </div>
              
              <div className="space-y-1.5">
                <span className="text-[10px] uppercase tracking-widest font-extrabold text-[#4f46e5] dark:text-cyan-400 block">
                  {srv.category}
                </span>
                <h3 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight group-hover:text-blue-650 dark:group-hover:text-cyan-400 transition-colors">
                  {language === 'en' ? srv.title : srv.titleAm}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium line-clamp-3">
                {language === 'en' ? srv.description : srv.descriptionAm}
              </p>
            </div>

            {/* Learn more interactive trigger */}
            <div className="pt-6 border-t border-slate-105 dark:border-slate-800/60">
              <button
                id={`btn-learn-more-${srv.id}`}
                onClick={() => setSelectedService(srv)}
                type="button"
                className="w-full py-3.5 rounded-full border border-slate-200 dark:border-slate-800 hover:border-slate-305 dark:hover:border-slate-750 bg-slate-50/50 hover:bg-slate-50 dark:bg-slate-900/40 dark:hover:bg-slate-850 text-slate-800 dark:text-slate-205 text-xs font-black tracking-widest uppercase transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 hover:-translate-y-0.5"
              >
                <span>{t('learnMore')}</span>
                <ChevronRight className="w-4 h-4 text-blue-600 dark:text-cyan-400 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </motion.div>
        ))}
      </section>

      {/* SECTION 3: TARGET AUDIENCES METRICS */}
      <section id="industries-coverage" className="px-6 max-w-7xl mx-auto space-y-16 pt-12 border-t border-slate-200/50 dark:border-slate-800/80">
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-cyan-555/5 text-cyan-600 dark:bg-cyan-550/10 dark:text-cyan-400 rounded-full text-xs font-bold uppercase tracking-widest">
            Our Breadth
          </div>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-900 dark:text-white leading-tight">
            {language === 'en' ? 'Industries We Empower' : 'የምናግዛቸው የንግድ ዘርፎች'}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
            {language === 'en'
              ? 'Our campaigns and layouts are strategically calibrated specifically for key regional domains.'
              : 'የምናዘጋጃቸው ማስታወቂያዎች እና ዲዛይኖች የእያንዳንዱን ዘርፍ ነባራዊ ገበያ ያገናዘቡ ናቸው።'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {targetIndustries.map((ind, idx) => (
            <div key={idx} className="p-6 sm:p-7 rounded-[24px] bg-white dark:bg-slate-900/30 border border-slate-200/50 dark:border-slate-850/60 shadow-sm flex items-start gap-4">
              <div className="p-2 rounded-xl bg-blue-500/10 text-blue-600 dark:text-cyan-400 shrink-0">
                <Check className="w-4.5 h-4.5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-tight">{ind.name}</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold leading-tight">{ind.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DETAILED DIALOG MODAL (LEARN MORE DETAILS) */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Blurry dim backing */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
            />

            {/* Modal layout body with standard system cursor constraint */}
            <motion.div
              layoutId={`service-card-${selectedService.id}`}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-[32px] p-6 sm:p-10 border border-slate-200/60 dark:border-slate-800/80 shadow-2xl z-10 flex flex-col space-y-6 text-left"
            >
              
              {/* Dynamic exit Control */}
              <button
                id="close-services-modal-btn"
                onClick={() => setSelectedService(null)}
                type="button"
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-805 text-slate-400 dark:text-slate-550 transition-colors cursor-pointer"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center shrink-0">
                  {getServiceIcon(selectedService.iconName)}
                </div>
                <div>
                  <span className="text-[10px] font-mono font-extrabold tracking-widest uppercase text-blue-600 dark:text-cyan-400 block">
                    {selectedService.category}
                  </span>
                  <h3 className="font-display font-black text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight">
                    {language === 'en' ? selectedService.title : selectedService.titleAm}
                  </h3>
                </div>
              </div>

              {/* Scope descriptions */}
              <div className="space-y-6 pt-6 border-t border-slate-105 dark:border-slate-800/60">
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-semibold">
                  {language === 'en' ? selectedService.description : selectedService.descriptionAm}
                </p>

                <div className="space-y-3">
                  <h4 className="font-display font-medium text-xs tracking-wider uppercase text-slate-400 dark:text-slate-500">
                    {language === 'en' ? 'Core Deliverables List:' : 'ዋና ዋና የሥራ ዝርዝሮች፦'}
                  </h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {(language === 'en' ? selectedService.details : selectedService.detailsAm).map((det, index) => (
                      <li key={index} className="flex gap-2.5 items-start text-xs sm:text-sm">
                        <CheckCircle2 className="w-4.5 h-4.5 text-blue-650 dark:text-cyan-400 shrink-0 mt-0.5" />
                        <span className="text-slate-705 dark:text-slate-300 font-medium leading-relaxed">{det}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action prompts inside modal */}
              <div className="pt-6 border-t border-slate-105 dark:border-slate-800/60 flex justify-end gap-3 items-center">
                <button
                  id="modal-close-utility-btn"
                  onClick={() => setSelectedService(null)}
                  type="button"
                  className="px-5 py-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 cursor-pointer"
                >
                  {language === 'en' ? 'Close Window' : 'ዝጋ'}
                </button>
                <NavLink
                  id="modal-trigger-contact-btn"
                  to="/contact"
                  className="px-6 py-2.5 rounded-full btn-primary-gradient text-xs uppercase tracking-wider font-extrabold shadow-md shadow-blue-500/10 cursor-pointer flex items-center gap-1.5 animate-none"
                >
                  {t('contactUs')}
                  <ArrowRight className="w-4 h-4" />
                </NavLink>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
