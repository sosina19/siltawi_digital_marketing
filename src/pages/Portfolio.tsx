import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PROJECTS } from '../data/companyData';
import { Project } from '../types';
import { Calendar, User, CheckSquare, X, ArrowUpRight, Award, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export const Portfolio: React.FC = () => {
  const { t, language } = useApp();
  const [activeCategory, setActiveCategory] = useState<'All' | 'Website' | 'Branding' | 'SEO' | 'Marketing'>('All');
  const [selectedProj, setSelectedProj] = useState<Project | null>(null);

  const categories = [
    { label: t('filterAll'), value: 'All' },
    { label: t('filterWebsite'), value: 'Website' },
    { label: t('filterBranding'), value: 'Branding' },
    { label: t('filterSEO'), value: 'SEO' },
    { label: t('filterMarketing'), value: 'Marketing' },
  ];

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div id="portfolio-page-container" className="space-y-16 pb-16">
      
      {/* SECTION 1: HEADER */}
      <section id="portfolio-header" className="relative pt-12 md:pt-24 px-6 overflow-hidden text-center">
        {/* Glow Effects */}
        <div className="absolute top-1/4 right-1/4 -translate-y-1/2 w-80 sm:w-[500px] h-80 sm:h-[500px] rounded-full bg-blue-550/10 dark:bg-blue-600/5 blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-555/5 text-blue-600 border border-blue-500/10 text-xs font-bold uppercase tracking-widest dark:bg-blue-955/20 dark:text-cyan-400">
            <Sparkles className="w-3.5 h-3.5 text-blue-500 dark:text-cyan-400" />
            <span>Creative Showcase</span>
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.12] dark:text-white">
            {t('portfolioTitle')}
          </h1>
          <p className="text-sm sm:text-base text-slate-650 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto font-medium">
            {t('portfolioSubtitle')}
          </p>
        </div>
      </section>

      {/* SECTION 2: CATEGORIES FILTER BAR */}
      <section id="portfolio-filters" className="px-6 flex flex-wrap justify-center gap-2.5 max-w-2xl mx-auto select-none">
        {categories.map((cat) => (
          <button
            id={`filter-btn-${cat.value.toLowerCase()}`}
            key={cat.value}
            onClick={() => setActiveCategory(cat.value as any)}
            type="button"
            className={`px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest transition-all duration-250 cursor-pointer ${
              activeCategory === cat.value
                ? 'btn-primary-gradient text-white shadow-lg shadow-blue-500/15'
                : 'bg-white dark:bg-slate-900/30 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </section>

      {/* SECTION 3: PROJECTS GRID SHOWCASE */}
      <section id="portfolio-grid" className="px-6 max-w-7xl mx-auto">
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                key={proj.id}
                onClick={() => setSelectedProj(proj)}
                className="group relative cursor-pointer overflow-hidden rounded-[32px] bg-slate-950 border border-slate-205 dark:border-slate-850/80 aspect-video md:aspect-[4/3] lg:aspect-video shadow-sm hover:shadow-2xl transition-all duration-300"
              >
                {/* Background image */}
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 opacity-80 group-hover:opacity-85"
                  referrerPolicy="no-referrer"
                />

                {/* Cover Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-85 group-hover:opacity-90 transition-opacity" />

                {/* Details info (Bottom overlay) */}
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="text-[10px] uppercase tracking-widest font-extrabold text-cyan-400 font-mono block">
                      {proj.category}
                    </span>
                    <h3 className="font-display font-black text-lg sm:text-2xl text-white group-hover:text-cyan-400 transition-colors leading-tight">
                      {language === 'en' ? proj.title : proj.titleAm}
                    </h3>
                  </div>
                  <div className="p-3 rounded-full bg-white/10 dark:bg-slate-900/40 text-white group-hover:bg-blue-600 group-hover:text-white transition-all duration-200 shrink-0">
                    <ArrowUpRight className="w-4.5 h-4.5" />
                  </div>
                </div>

              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* PROJECT LIGHTBOX MODAL */}
      <AnimatePresence>
        {selectedProj && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Dark translucent backing */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProj(null)}
              className="absolute inset-0 bg-slate-950/60 backdrop-blur-md"
            />

            {/* Modal layout body */}
            <motion.div
              layoutId={`project-lightbox-${selectedProj.id}`}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-[32px] p-6 sm:p-10 border border-slate-200/50 dark:border-slate-800/80 shadow-2xl z-10 space-y-8 text-left"
            >
              
              {/* Exit anchor */}
              <button
                id="close-portfolio-lightbox-btn"
                onClick={() => setSelectedProj(null)}
                type="button"
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 dark:text-slate-550 transition-colors cursor-pointer"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Title & metadata info */}
              <div className="space-y-1">
                <span className="text-[10px] font-mono tracking-widest uppercase font-extrabold text-blue-600 dark:text-cyan-400 block">
                  {selectedProj.category} Case study
                </span>
                <h3 className="font-display font-black text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight pr-8">
                  {language === 'en' ? selectedProj.title : selectedProj.titleAm}
                </h3>
              </div>

              {/* Cover Banner with matching rounded corner */}
              <div className="w-full h-48 sm:h-72 rounded-2xl overflow-hidden border border-slate-205 dark:border-slate-800 shadow-sm select-none">
                <img
                  src={selectedProj.image}
                  alt={selectedProj.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Main content grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-6 border-t border-slate-105 dark:border-slate-800/60">
                
                {/* Meta details sidebar */}
                <div className="md:col-span-4 space-y-5 md:border-r md:border-slate-100 dark:md:border-slate-800/60 pr-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-650 dark:text-cyan-400 shrink-0">
                      <User className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-400 uppercase text-[9px] tracking-widest font-mono">{language === 'en' ? 'Client' : 'ደንበኛ'}</h4>
                      <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5 text-xs sm:text-sm">{selectedProj.client}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-650 dark:text-cyan-400 shrink-0">
                      <Calendar className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-slate-400 uppercase text-[9px] tracking-widest font-mono">{language === 'en' ? 'Commissioned' : 'የተጠናቀቀበት ጊዜ'}</h4>
                      <p className="font-bold text-slate-800 dark:text-slate-200 mt-0.5 text-xs sm:text-sm">{selectedProj.date}</p>
                    </div>
                  </div>
                </div>

                {/* Explanatory blocks */}
                <div className="md:col-span-8 space-y-6">
                  
                  {/* Challenge aspect */}
                  <div className="space-y-1.5">
                    <h4 className="font-display font-black text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
                      ⚔ {language === 'en' ? 'The Case Challenge' : 'ያጋጠመው ችግር'}
                    </h4>
                    <p className="text-slate-650 dark:text-slate-300 leading-relaxed text-xs sm:text-sm font-semibold">
                      {language === 'en' ? selectedProj.challenge : selectedProj.challengeAm}
                    </p>
                  </div>

                  {/* Solution aspect */}
                  <div className="space-y-1.5">
                    <h4 className="font-display font-black text-slate-900 dark:text-white flex items-center gap-2 text-sm sm:text-base">
                      💡 {language === 'en' ? 'Our Implemented Solution' : 'የተገበረው መፍትሄ'}
                    </h4>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-xs sm:text-sm font-medium">
                      {language === 'en' ? selectedProj.solution : selectedProj.solutionAm}
                    </p>
                  </div>

                  {/* Numerical results */}
                  <div className="space-y-3.5 p-6 rounded-2xl bg-blue-500/5 dark:bg-blue-950/20 border border-blue-500/10 dark:border-white/5 shadow-sm">
                    <h4 className="font-display font-bold text-slate-900 dark:text-white flex items-center gap-2 uppercase tracking-wide font-mono text-[10px]">
                      <Award className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                      {language === 'en' ? 'Quantifiable Growth Metrics' : 'የተመዘገቡ ውጤቶች'}
                    </h4>
                    <ul className="space-y-2.5 text-left">
                      {(language === 'en' ? selectedProj.results : selectedProj.resultsAm).map((res, index) => (
                        <li key={index} className="flex gap-2.5 items-start text-xs sm:text-sm font-bold text-blue-650 dark:text-cyan-400">
                          <CheckSquare className="w-4.5 h-4.5 shrink-0 mt-0.5 text-blue-650 dark:text-cyan-400" />
                          <span className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">{res}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

              </div>

              {/* Lower modal close option */}
              <div className="pt-6 border-t border-slate-105 dark:border-slate-800/60 flex justify-end">
                <button
                  id="close-lightbox-btn-lower"
                  onClick={() => setSelectedProj(null)}
                  type="button"
                  className="px-6 py-2.5 rounded-full bg-slate-100 hover:bg-slate-250 dark:bg-slate-800 dark:hover:bg-slate-750 text-xs font-bold uppercase tracking-widest text-slate-800 dark:text-slate-300 cursor-pointer transition-all duration-200"
                >
                  {language === 'en' ? 'Close Case' : 'ዝጋ'}
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
