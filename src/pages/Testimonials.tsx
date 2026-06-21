import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { TESTIMONIALS } from '../data/companyData';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Testimonials: React.FC = () => {
  const { t, language } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<'left' | 'right' | null>(null);

  // Auto play slides
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 5500);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const handlePrev = () => {
    setDirection('left');
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setDirection('right');
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <div id="testimonials-page-container" className="space-y-16 px-6 max-w-7xl mx-auto py-12">
      
      {/* SECTION 1: HEADER */}
      <section id="testimonials-header" className="text-center space-y-4 max-w-3xl mx-auto pt-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-500/10 text-blue-600 border border-blue-500/10 rounded-full text-xs font-bold uppercase tracking-wider dark:text-cyan-400 dark:bg-blue-950/20">
          Reliable Outcomes
        </div>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.12] dark:text-white">
          {t('testimonialTitle')}
        </h1>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-[1.7] max-w-2xl mx-auto font-medium">
          {t('testimonialSubtitle')}
        </p>
      </section>

      {/* SECTION 2: SLIDER CONTAINER (MOTION TESTIMONIALS ENGINE) */}
      <section id="custom-testimonial-motion-slider" className="max-w-4xl mx-auto relative px-4 text-center">
        
        {/* Glow behind client */}
        <div className="absolute inset-4 sm:inset-10 bg-blue-500/5 filter blur-3xl rounded-full pointer-events-none" />

        <div className="relative z-10 py-12 px-6 sm:px-16 bg-white dark:bg-slate-900/20 border border-slate-200/50 dark:border-white/5 rounded-[32px] flex flex-col items-center gap-8 shadow-sm hover:shadow-lg transition-all duration-300 min-h-[380px] justify-center">
          
          <Quote className="w-12 h-12 text-blue-600/10 absolute top-8 left-8" />
          
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: direction === 'right' ? 30 : -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction === 'right' ? -30 : 30 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="space-y-6 max-w-2xl flex flex-col items-center"
            >
              
              {/* Rating representation */}
              <div className="flex gap-1">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Text quotation block with 1.7 line height */}
              <p className="text-lg sm:text-xl font-display font-medium text-slate-900 dark:text-slate-200 leading-[1.7] italic">
                "{language === 'en' ? current.text : current.textAm}"
              </p>

              {/* Client Profile details */}
              <div className="flex items-center gap-4 pt-6 border-t border-slate-100 dark:border-slate-800/80 w-full justify-center">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-blue-600 select-none shrink-0">
                  <img
                    src={current.image}
                    alt={current.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="text-left space-y-1">
                  <h4 className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white leading-tight">
                    {language === 'en' ? current.name : current.nameAm}
                  </h4>
                  <div className="text-[10px] sm:text-xs text-slate-700 font-mono leading-none dark:text-slate-400">
                    <span className="text-blue-600 dark:text-cyan-400 font-bold">{language === 'en' ? current.role : current.roleAm}</span> @ {current.company}
                  </div>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>

        </div>

        {/* Carousel controls - Left arrow */}
        <button
          id="testimonial-prev-arrow"
          onClick={handlePrev}
          type="button"
          className="absolute -left-2 sm:-left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 shadow-md hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all cursor-pointer z-20"
          title="Previous Testimonial"
        >
          <ChevronLeft className="w-5 h-5 text-slate-800 dark:text-slate-200" />
        </button>

        {/* Carousel controls - Right arrow */}
        <button
          id="testimonial-next-arrow"
          onClick={handleNext}
          type="button"
          className="absolute -right-2 sm:-right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 shadow-md hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-105 active:scale-95 transition-all cursor-pointer z-20"
          title="Next Testimonial"
        >
          <ChevronRight className="w-5 h-5 text-slate-800 dark:text-slate-200" />
        </button>

        {/* Ticker direct pagination dots */}
        <div className="flex gap-2 justify-center mt-8 relative z-20">
          {TESTIMONIALS.map((_, index) => (
            <button
              id={`testimonial-pagination-dot-${index}`}
              key={index}
              onClick={() => {
                setDirection(index > activeIndex ? 'right' : 'left');
                setActiveIndex(index);
              }}
              type="button"
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeIndex === index
                  ? 'bg-blue-600 w-5'
                  : 'bg-slate-300 dark:bg-slate-700 hover:bg-blue-600/50 w-2.5'
              }`}
              title={`View slide ${index + 1}`}
            />
          ))}
        </div>

      </section>

      {/* SECTION 3: DEEP STATS CARD GRID */}
      <section id="additional-satisfaction-metrics" className="pt-16 max-w-4xl mx-auto border-t border-slate-200/50 dark:border-slate-800/60">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 text-left select-none">
          <div className="space-y-2">
            <h4 className="font-display font-extrabold text-3xl tracking-tight text-slate-900 dark:text-cyan-400 leading-none">95%</h4>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">Client retention rate</p>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-semibold">{language === 'en' ? 'Our enterprises choose to renew their marketing/web operations with us yearly.' : 'ደንበኞቻችን ወርሃዊ እና ዓመታዊ ስራዎቻቸውን ከእኛ ጋር ማደስ ይመርጣሉ።'}</p>
          </div>
          <div className="space-y-2">
            <h4 className="font-display font-extrabold text-3xl tracking-tight text-slate-900 dark:text-cyan-400 leading-none">2.3x</h4>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">Average sales conversions</p>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-semibold">{language === 'en' ? 'Average marketing funnel growth across real estate and retail portfolios.' : 'በእኛ ዘመቻዎች አማካኝነት ደንበኞች የሚያገኙት የሽያጭ እና የገቢ አማካይ ዕድገት።'}</p>
          </div>
          <div className="space-y-2 sm:col-span-2 md:col-span-1">
            <h4 className="font-display font-extrabold text-3xl tracking-tight text-slate-900 dark:text-cyan-400 leading-none">1.1s</h4>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">Average page speed loading</p>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-semibold">{language === 'en' ? 'Engineered React 19 company profiles achieve top velocity benchmarks.' : 'እኛ የምንሰራቸው የReact እና Vite ዌብሳይቶች እጅግ ፈጣን መጫን አላቸው።'}</p>
          </div>
        </div>
      </section>

    </div>
  );
};
