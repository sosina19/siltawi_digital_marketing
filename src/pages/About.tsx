import React from 'react';
import { useApp } from '../context/AppContext';
import { CORE_VALUES } from '../data/companyData';
import { ShieldCheck, Target, Eye, Lightbulb, Sparkles, Award, Users, BookOpen } from 'lucide-react';
import { motion } from 'motion/react';

export const About: React.FC = () => {
  const { t, language } = useApp();

  // Helper to map string to icon component dynamically
  const getIcon = (name: string) => {
    switch (name) {
      case 'Lightbulb': return <Lightbulb className="w-5 h-5 text-blue-600 dark:text-cyan-400" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-blue-600 dark:text-cyan-400" />;
      case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-cyan-400" />;
      case 'Award': return <Award className="w-5 h-5 text-blue-600 dark:text-cyan-400" />;
      case 'Users': return <Users className="w-5 h-5 text-blue-600 dark:text-cyan-400" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-blue-600 dark:text-cyan-400" />;
      default: return <ShieldCheck className="w-5 h-5 text-blue-600 dark:text-cyan-400" />;
    }
  };

  const agencyMilestones = [
    {
      year: '2023',
      title: language === 'en' ? 'Company Founded' : 'ተቋሙ ተመሰረተ',
      desc: language === 'en' 
        ? 'Henok Siltawi launched the boutique agency in Bole Atlas, Addis Ababa, focusing on high-intent Meta Lead Generation ads.'
        : 'ሄኖክ ሲልታዊ ጥራት ያላቸው የደንበኛ ማፍሪያ ማስታወቂያዎች ላይ በማተኮር በቦሌ አትላስ ድርጅቱን አቋቋመ።'
    },
    {
      year: '2024',
      title: language === 'en' ? 'Full-Stack Integration' : 'ሁሉን-አቀፍ አገልግሎቶች ማስፋፊያ',
      desc: language === 'en'
        ? 'Brought on senior developers and branding creatives, adding custom React/Vite development and cinematic shoots.'
        : 'ከፍተኛ የሶፍትዌር መሐንዲሶች እና ፈጣሪዎችን በመቅጠር በReact የዌብሳይት ልማት እና የቪዲዮ ቀረጻዎችን ጀመርን።'
    },
    {
      year: '2025',
      title: language === 'en' ? 'Regional Domain Power' : 'አካባቢያዊ የበላይነት',
      desc: language === 'en'
        ? 'Scaled operations to manage over 50+ enterprise contracts concurrently and secured high Google SEO mappings.'
        : 'በተመሳሳይ ጊዜ ከ50 በላይ የታወቁ ደንበኞችን ኮንትራት ማስተዳደር ጀመርን፣ በጎግል SEO የደረጃ የበላይነትን አረጋገጥን።'
    },
    {
      year: '2026',
      title: language === 'en' ? 'Enterprise Leadership' : 'የኢንተርፕራይዝ መሪነት',
      desc: language === 'en'
        ? 'Expanded office arrays, maintaining an average 95% client satisfaction rate and pioneering digital agency solutions.'
        : 'የቢሮ አውታራችንን አስፋፋን፤ የደንበኞች እርካታን በአማካይ 95% ላይ በማቆየት ቀዳሚነታችንን አስቀጠልን።'
    }
  ];

  const whyChooseUsDetails = [
    {
      title: language === 'en' ? 'Data-Driven Strategies' : 'በመረጃ የተደገፉ ስልቶች',
      desc: language === 'en' 
        ? 'We do not shoot in the dark. Every campaign parameter is set based on in-depth competitor research.'
        : 'በጨለማ ውስጥ አንተኩስም። እያንዳንዱ ዘመቻ በተወዳዳሪዎች ጥናት እና በቁጥር የተደገፈ ነው።'
    },
    {
      title: language === 'en' ? 'Elite Local Copywriting' : 'ምርጥ የሀገር ውስጥ ፅሁፎች',
      desc: language === 'en'
        ? 'Our bilingual experts write messages in English and Amharic that align specifically with cultural values.'
        : 'ኢትዮጵያዊ እሴቶችን ያገናዘቡ ማራኪ ፅሁፎችን በአማርኛ እና በእንግሊዝኛ በተሻለ እናዘጋጃለን።'
    },
    {
      title: language === 'en' ? 'Technical Superiority' : 'ደረጃውን የጠበቀ ኢንጂነሪንግ',
      desc: language === 'en'
        ? 'Our custom React applications offer outstanding navigation, fast loading, and absolute security structures.'
        : 'የእኛ ዌብሳይቶች ፈጣን፣ ለሞባይል ምቹ እና ሙሉ የደህንነት መስፈርቶችን ያሟሉ ናቸው።'
    }
  ];

  return (
    <div id="about-page-container" className="space-y-24 md:space-y-32 px-6 max-w-7xl mx-auto py-12">
      
      {/* SECTION 1: HEADER & STORY INTRO */}
      <section id="about-intro-section" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center pt-8">
        <div className="lg:col-span-6 space-y-6 text-left">
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-500/10 text-blue-600 border border-blue-500/10 rounded-full text-xs font-bold uppercase tracking-wider dark:text-cyan-400 dark:bg-blue-950/20"
          >
            Siltawi Agency Profile
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.15] dark:text-white"
          >
            {language === 'en' 
              ? 'Pioneering Creative Digital Growth in East Africa' 
              : 'በምስራቅ አፍሪካ የዲጂታል ፈጠራዎችን እና እድገትን እንመራለን'}
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-[1.75] font-medium"
          >
            {language === 'en'
              ? 'Founded in 2023, Siltawi began with a mission to eliminate low-performing marketing methods and replace them with high-converting engineering patterns and intelligent ad funnels. Based in Addis Ababa, Ethiopia, we merge visual design expertise with custom React development to serve startups and enterprises.'
              : 'በ2023 የተቋቋመው ሲልታዊ፤ ውጤታማ ያልሆኑ ማስታወቂያዎችን በማስቀረት በቴክኖሎጂ እና ጥናት የተደገፉ የደንበኛ ማፍሪያ መንገዶችን ለመዘርጋት ተልዕኮ ሰንቆ ተነሳ። አዲስ አበባ ላይ መሰረት ያደረገው ኤጀንሲያችን የዲዛይን ጥበብን ከሶፍትዌር ኢንጂነሪንግ ጋር በማጣመር ያገለግላል።'}
          </motion.p>
        </div>

        <div className="lg:col-span-6 relative flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-lg aspect-[4/3] rounded-[32px] overflow-hidden shadow-sm hover:shadow-lg border border-slate-200/50 dark:border-white/5 transition-all duration-300"
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80"
              alt="Siltawi Collaborative Session"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>
      
      {/* SECTION 2: MISSION & VISION DASHBOARD */}
      <section id="mission-vision-section" className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Mission Box */}
        <motion.div
          whileHover={{ y: -6 }}
          className="p-8 sm:p-10 rounded-[32px] bg-white dark:bg-slate-900/20 border border-slate-200/50 dark:border-white/5 flex flex-col gap-6 shadow-sm hover:shadow-xl transition-all duration-300"
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center shrink-0">
            <Target className="w-6 h-6 text-blue-600" />
          </div>
          <div className="space-y-3 text-left">
            <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
              {t('ourMission')}
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-[1.7] font-medium">
              {language === 'en'
                ? 'To empower businesses with innovative digital marketing solutions that drive growth, enhance brand visibility, and create meaningful customer connections.'
                : 'ንግድ ድርጅቶች ቀጣይነት ያለው እድገት እንዲያስመዘግቡ፣ የምርት ስማቸውን ተደራሽነት እንዲጨምሩ እና ጠቃሚ የደንበኛ ግንኙነቶችን እንዲፈጥሩ በዘመናዊ የዲጂታል መፍትሄዎች ማብቃት።'}
            </p>
          </div>
        </motion.div>

        {/* Vision Box */}
        <motion.div
          whileHover={{ y: -6 }}
          className="p-8 sm:p-10 rounded-[32px] bg-white dark:bg-slate-900/20 border border-slate-200/50 dark:border-white/5 flex flex-col gap-6 shadow-sm hover:shadow-xl transition-all duration-300"
        >
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 text-cyan-600 flex items-center justify-center shrink-0">
            <Eye className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
          </div>
          <div className="space-y-3 text-left">
            <h3 className="font-display font-bold text-2xl text-slate-900 dark:text-white">
              {t('ourVision')}
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-[1.7] font-medium">
              {language === 'en'
                ? 'To become one of Africa\'s leading digital marketing agencies by delivering creative, data-driven, and results-oriented digital solutions.'
                : 'ተፅዕኖ ፈጣሪ፣ በመረጃ የተደገፉ እና ውጤት ተኮር ዲጂታል መፍትሄዎችን በማቅረብ በአፍሪካ ግንባር ቀደም ከሆኑ የዲጂታል ማርኬቲንግ ኤጀንሲዎች አንዱ መሆን።'}
            </p>
          </div>
        </motion.div>

      </section>

      {/* SECTION 3: MILESTONE TIMELINE */}
      <section id="agency-timeline-section" className="space-y-12">
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1 px-3 py-1 bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 rounded-full text-xs font-semibold uppercase tracking-wider">
            Our Timeline
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
            {t('timeline')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
            {language === 'en' ? 'A breakdown of high-velocity growth and structural expansion.' : 'ወደ ስኬት የተጓዝንባቸውን ዋና ዋና ታሪኮች ማሳያ።'}
          </p>
        </div>

        <div className="relative border-l-2 border-slate-200 dark:border-slate-800 max-w-3xl mx-auto pl-8 sm:pl-10 space-y-12 text-left">
          {agencyMilestones.map((stone, idx) => (
            <div key={idx} className="relative group">
              {/* Outer timeline indicator dot with glowing pulse background */}
              <div className="absolute -left-[41px] sm:-left-[49px] w-5 h-5 rounded-full bg-blue-600 border-4 border-white dark:border-[#0F172A] shadow-md group-hover:scale-110 transition-transform duration-200" />
              <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                <span className="font-mono font-extrabold text-base text-blue-600 dark:text-cyan-400 shrink-0">{stone.year}</span>
                <div className="space-y-1.5">
                  <h4 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">{stone.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">{stone.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE US BREAKDOWN */}
      <section id="why-choose-us-section" className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12 items-center border-t border-slate-200/60 dark:border-slate-800/60">
        <div className="lg:col-span-5 space-y-4 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-cyan-400 rounded-full text-xs font-bold uppercase">
            {t('whyChooseUs')}
          </div>
          <h2 className="font-display font-extrabold text-3xl text-slate-900 dark:text-white leading-[1.18]">
            {language === 'en' 
              ? 'Achieving High-Velocity Business Conversions' 
              : 'ፈጣን እና አስተማማኝ የሽያጭ እና የደንበኛ እድገት'}
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-semibold">
            {language === 'en'
              ? 'Our competitive advantage is deep integration between artistic brand creation and top tier engineering systems.'
              : 'የእኛ ልዩ ጥንካሬ በፈጠራ ብራንዲንግ ጥበብ እና በደረጃ ሶፍትዌር ኢንጂነሪንግ መካከል ያለው ጥልቅ ትስስር ነው።'}
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {whyChooseUsDetails.map((item, idx) => (
            <div key={idx} className="p-6 sm:p-8 rounded-[28px] bg-white dark:bg-slate-900/20 border border-slate-200/50 dark:border-white/5 space-y-3 shadow-sm hover:shadow-lg transition-all duration-300 text-left">
              <h4 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white">✓ {item.title}</h4>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: CORE VALUES BENTO GRID */}
      <section id="about-core-values-section" className="space-y-12">
        <div className="text-center space-y-4 max-w-xl mx-auto">
          <div className="inline-flex items-center gap-1 px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-cyan-400 rounded-full text-xs font-semibold uppercase tracking-wider">
            Our Ideals
          </div>
          <h2 className="font-display font-bold text-3xl tracking-tight text-slate-900 dark:text-white">
            {t('coreValues')}
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
            {language === 'en' 
              ? 'Our decisions are driven by key values that safeguard high-performance collaboration.' 
              : 'የእኛ እለታዊ ስራዎች እና ውሳኔዎች የሚመሩት ደንበኛን ስኬታማ በሚያደርጉ እሴቶቻችን ነው።'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CORE_VALUES.map((val, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -6 }}
              className="p-8 rounded-[32px] bg-white dark:bg-slate-900/20 border border-slate-200/50 dark:border-white/5 space-y-5 text-left shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center shrink-0">
                {getIcon(val.icon)}
              </div>
              <div className="space-y-2">
                <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white">
                  {language === 'en' ? val.title : val.titleAm}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-[1.65] font-medium">
                  {language === 'en' ? val.description : val.descriptionAm}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};
