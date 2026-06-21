import React from 'react';
import { useApp } from '../context/AppContext';
import { TEAM } from '../data/companyData';
import { Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';
import { motion } from 'motion/react';

export const Team: React.FC = () => {
  const { t, language } = useApp();

  const getSocialIcon = (network: string) => {
    switch (network) {
      case 'linkedin': return <Linkedin className="w-4 h-4" />;
      case 'twitter': return <Twitter className="w-4 h-4" />;
      case 'facebook': return <Facebook className="w-4 h-4" />;
      case 'instagram': return <Instagram className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div id="team-page-container" className="space-y-16 px-6 max-w-7xl mx-auto py-12">
      
      {/* SECTION 1: HEADER */}
      <section id="team-header" className="text-center space-y-4 max-w-3xl mx-auto pt-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-500/10 text-blue-600 border border-blue-500/10 rounded-full text-xs font-bold uppercase tracking-wider dark:text-cyan-400 dark:bg-blue-950/20">
          The Intellect Pool
        </div>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.12] dark:text-white">
          {t('teamTitle')}
        </h1>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-[1.7] max-w-2xl mx-auto font-medium">
          {t('teamSubtitle')}
        </p>
      </section>

      {/* SECTION 2: MEMBERS CARDS */}
      <section id="team-cards-grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {TEAM.map((member, index) => (
          <motion.div
            whileHover={{ y: -6 }}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.08, duration: 0.35 }}
            key={member.id}
            className="group flex flex-col h-full bg-white dark:bg-slate-900/20 border border-slate-200/50 dark:border-white/5 rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 text-left"
          >
            {/* Staff image holding frame with grayscale/color filter transitions */}
            <div className="relative aspect-square w-full overflow-hidden select-none">
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/40 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
            </div>

            {/* Content card body */}
            <div className="p-8 sm:p-10 flex flex-col justify-between h-full flex-grow space-y-6">
              <div className="space-y-3">
                <span className="text-[10px] font-mono tracking-widest uppercase font-extrabold text-blue-600 dark:text-cyan-400 block pb-1.5">
                  {language === 'en' ? member.role : member.roleAm}
                </span>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight">
                  {language === 'en' ? member.name : member.nameAm}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-[1.65] font-medium">
                  {language === 'en' ? member.bio : member.bioAm}
                </p>
              </div>

              {/* Social links handles row */}
              <div className="pt-6 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                <span className="text-[9px] uppercase font-extrabold tracking-widest text-slate-700 dark:text-slate-400">CONNECT IN ADDIS</span>
                <div className="flex items-center gap-2.5">
                  {Object.entries(member.socials).map(([net, url]) => (
                    <a
                      key={net}
                      href={url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-blue-600 dark:hover:bg-cyan-400 hover:text-white dark:hover:text-slate-950 transition-all duration-200"
                      title={net}
                    >
                      {getSocialIcon(net)}
                    </a>
                  ))}
                </div>
              </div>

            </div>

          </motion.div>
        ))}
      </section>

      {/* SECTION 3: RECRUITMENT CALL OUT */}
      <section id="team-career-section" className="p-8 sm:p-12 rounded-[32px] bg-white dark:bg-slate-900/10 border border-slate-200/50 dark:border-white/5 shadow-sm hover:shadow-md transition-all duration-300 max-w-4xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 text-left">
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-bold uppercase dark:bg-emerald-950/20 dark:text-emerald-400">
            Hiring Engineers & Planners
          </div>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight">
            {language === 'en' ? 'Join Our Creative Space' : 'የስራ እድል በሲልታዊ'}
          </h3>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-[1.65] font-medium">
            {language === 'en'
              ? 'We are constantly searching for outstanding copywriters, video directors, and React developers. Check our list and send your CV.'
              : 'ድርጅታችን ሁል ጊዜ አዳዲስ ኮፒራይተሮችን፣ የቪዲዮ ቀራጮችን እና የReact አልሚዎችን ለመቅጠር ዝግጁ ነው። ሲቪዎን ይላኩልን።'}
          </p>
        </div>
        <a
          id="career-apply-link"
          href="mailto:info@siltawi.com?subject=Career%20Application"
          className="px-6 py-3 rounded-full btn-primary-gradient text-xs uppercase tracking-wider font-bold cursor-pointer shrink-0 transition-all duration-200 hover:-translate-y-0.5"
        >
          {language === 'en' ? 'Review Openings' : 'ክፍት የስራ መደቦች'}
        </a>
      </section>

    </div>
  );
};
