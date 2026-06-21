import React, { useEffect, useState, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ArrowRight, Star, TrendingUp, CheckCircle, Zap, Shield, Sparkles, Code, Play, Users, Palette, DollarSign, Clock, BarChart3, HeartHandshake } from 'lucide-react';
import { motion, animate } from 'motion/react';
import { STATS, SERVICES, TESTIMONIALS, BLOGS } from '../data/companyData';

// Custom CountUp Component to handle the numeric counter effects elegantly on scroll
const Counter: React.FC<{ valueStr: string }> = ({ valueStr }) => {
  const numericVal = parseInt(valueStr.replace(/[^0-9]/g, ''), 10) || 0;
  const suffix = valueStr.replace(/[0-9]/g, '');
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated) {
        setHasAnimated(true);
        const controls = animate(0, numericVal, {
          duration: 1.5,
          ease: 'easeOut',
          onUpdate: (latest) => setCurrent(Math.floor(latest)),
        });
        return () => controls.stop();
      }
    }, { threshold: 0.1 });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [numericVal, hasAnimated]);

  return (
    <span ref={ref}>
      {current}
      {suffix}
    </span>
  );
};

export const Home: React.FC = () => {
  const { t, language } = useApp();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-play the testimonials ticker preview
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const whyChooseUs = [
    {
      id: 'team',
      icon: Users,
      title: language === 'en' ? 'Experienced Digital Team' : 'ልምድ ያለው የዲጂታል ቡድን',
      desc: language === 'en' 
        ? 'Our experienced professionals work together to deliver high-quality digital marketing, branding, web development, and SEO solutions.'
        : 'ልምድ ያላቸው ባለሙያዎቻችን ከፍተኛ ጥራት ያለውን ዲጂታል ማርኬቲንግ፣ ብራንዲንግ፣ የዌብሳይት ልማት እና የSEO መፍትሄዎችን ለማድረስ በጋራ ይሰራሉ።'
    },
    {
      id: 'design',
      icon: Palette,
      title: language === 'en' ? 'Creative & Modern Designs' : 'አዳዲስ እና ዘመናዊ ዲዛይኖች',
      desc: language === 'en'
        ? 'We create visually appealing and user-friendly digital experiences that strengthen brand identity and improve customer engagement.'
        : 'የምርት ስም መለያን የሚያጠናክሩ እና የደንበኞችን ተሳትፎ የሚያሻሽሉ ማራኪ እና ለተጠቃሚ ምቹ የሆኑ ዲጂታል ተሞክሮዎችን እንፈጥራለን።'
    },
    {
      id: 'affordable',
      icon: DollarSign,
      title: language === 'en' ? 'Affordable Solutions' : 'ተመጣጣኝ መፍትሄዎች',
      desc: language === 'en'
        ? 'We provide cost-effective digital services designed to meet the needs of startups, small businesses, and growing organizations without compromising quality.'
        : 'ጥራቱን ሳይቀንሱ የጀማሪዎችን፣ የአነስተኛ ንግዶችን እና እያደጉ ያሉ ድርጅቶችን ፍላጎቶች ለማሟላት የተነደፉ ወጪ ቆጣቢ ዲጂታል አገልግሎቶችን እናቀርባለን።'
    },
    {
      id: 'delivery',
      icon: Clock,
      title: language === 'en' ? 'Fast Project Delivery' : 'ፈጣን የፕሮጀክት አቅርቦት',
      desc: language === 'en'
        ? 'We follow efficient development processes to deliver projects on time while maintaining high standards of quality.'
        : 'ከፍተኛ ጥራትን በመጠበቅ ፕሮጀክቶችን በሰዓቱ ለማድረስ ቀልጣፋ የአሰራር ሂደቶችን እንከተላለን።'
    },
    {
      id: 'data',
      icon: BarChart3,
      title: language === 'en' ? 'Data-Driven Marketing' : 'መረጃ-ተኮር ማርኬቲንግ',
      desc: language === 'en'
        ? 'Every strategy is supported by research, analytics, and measurable performance to maximize return on investment.'
        : 'በኢንቨስትመንት ላይ የሚገኘውን ትርፍ ከፍ ለማድረግ እያንዳንዱ ስትራቴጂ በምርምር፣ በአናሊቲክስ እና በሚለካ አፈጻጸም የተደገፈ ነው።'
    },
    {
      id: 'support',
      icon: HeartHandshake,
      title: language === 'en' ? 'Ongoing Support & Consultation' : 'ቀጣይነት ያለው ድጋፍ እና የምክር አገልግሎት',
      desc: language === 'en'
        ? 'Our relationship with clients continues after project completion through continuous support, maintenance, and expert consultation.'
        : 'ፕሮጀክት ከተጠናቀቀ በኋላም ቢሆን ከደንበኞቻችን ጋር ያለን ግንኙነት በቀጣይነት በተመሳሳይ ድጋፍ፣ ጥገና እና የባለሙያ ምክክር ይቀጥላል።'
    }
  ];

  return (
    <div id="home-page-container" className="space-y-24 md:space-y-36">
      
      {/* SECTION 1: HERO SECTION */}
      <section id="hero-section" className="relative pt-6 md:pt-16 px-6 overflow-hidden">
        
        {/* Soft elegant ambient background blobs */}
        <div className="absolute top-1/4 left-1/4 -translate-y-1/2 -translate-x-1/2 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-blue-500/10 dark:bg-blue-600/5 blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 -translate-y-1/2 translate-x-1/2 w-80 sm:w-[480px] h-80 sm:h-[480px] rounded-full bg-cyan-500/10 dark:bg-cyan-500/5 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 py-6 sm:py-12">
          
          {/* Left Text and CTAs */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Tagline badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:bg-blue-500/10 dark:text-cyan-400 border border-blue-500/10 dark:border-cyan-500/10 text-xs font-bold uppercase tracking-wider"
            >
              <Sparkles className="w-3.5 h-3.5 text-blue-500 dark:text-cyan-400" />
              <span>{language === 'en' ? "Addis Ababa's Premier Growth Agency" : 'የአዲስ አበባ ምርጥ የንግድ እደገት ኤጀንሲ'}</span>
            </motion.div>

            {/* Core Header */}
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6.5xl tracking-tight text-slate-900 leading-[1.12] dark:text-white">
              {t('heroTitle')}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 font-black">
                {t('heroTitleHighlight')}
              </span>
            </h1>

            {/* Subtext description with 1.7 line height and ideal width */}
            <p className="text-sm sm:text-base md:text-lg text-slate-700 dark:text-slate-300 leading-[1.75] max-w-2xl font-medium">
              {t('heroSubtitle')}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 pt-2">
              <NavLink
                id="hero-cta-contact"
                to="/contact"
                className="px-8 py-3.5 rounded-full btn-primary-gradient text-xs uppercase tracking-wider font-bold shadow-lg shadow-blue-500/15"
              >
                {t('contactUs')}
              </NavLink>
              <NavLink
                id="hero-cta-works"
                to="/portfolio"
                className="px-8 py-3.5 rounded-full border border-slate-300 dark:border-slate-800 hover:border-blue-600 dark:hover:border-brand-cyan bg-white/40 dark:bg-slate-900/30 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-200 hover:-translate-y-0.5 font-bold text-xs uppercase tracking-wider text-slate-800 dark:text-white flex items-center gap-2"
              >
                <span>{t('watchWorks')}</span>
                <ArrowRight className="w-4 h-4 text-blue-500 dark:text-cyan-400" />
              </NavLink>
            </div>

            {/* Dynamic statistics summary bar */}
            <div className="pt-8 mt-2 border-t border-slate-200/60 dark:border-slate-800/60 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {STATS.map((st) => (
                <div key={st.id} className="space-y-1 text-left">
                  <div className="text-2xl sm:text-3xl font-display font-extrabold text-slate-900 dark:text-brand-cyan tracking-tight">
                    <Counter valueStr={st.value} />
                  </div>
                  <div className="text-[10px] sm:text-xs text-slate-705 uppercase tracking-widest font-semibold dark:text-slate-300">
                    {language === 'en' ? st.label : st.labelAm}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Professional Interactive Illustration */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="relative w-full max-w-sm sm:max-w-md aspect-square"
            >
              {/* Outer decorative halo ring */}
              <div className="absolute inset-[-12px] border border-blue-500/5 rounded-[40px] pointer-events-none" />

              {/* Backplate Glow */}
              <div className="absolute inset-8 rounded-full bg-blue-500/10 filter blur-3xl" />

              {/* Central Illustration Body (Marketing Metrics & Design) */}
              <div className="absolute inset-0 flex items-center justify-center p-4 bg-white/50 dark:bg-slate-900/40 rounded-[32px] border border-slate-200/50 dark:border-white/5 shadow-xl backdrop-blur-md">
                <img
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=650&q=80"
                  alt="Marketing Analytics"
                  className="w-full h-full object-cover rounded-2xl border border-slate-100 dark:border-slate-800 shadow-lg"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* FLOATING CARD 1: ROI metrics indicator */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 p-4 rounded-2xl glass-panel shadow-lg flex items-center gap-3"
              >
                <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
                  <TrendingUp className="w-4.5 h-4.5" />
                </div>
                <div className="text-left">
                  <h4 className="text-[9px] font-mono tracking-wider text-slate-700 dark:text-slate-300 uppercase">Growth Rate</h4>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">+200% ROI</p>
                </div>
              </motion.div>

              {/* FLOATING CARD 2: Interactive Dev Tech Indicator */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-4 -left-4 p-4 rounded-2xl glass-panel shadow-lg flex items-center gap-3"
              >
                <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                  <Code className="w-4.5 h-4.5" />
                </div>
                <div className="text-left">
                  <h4 className="text-[9px] font-mono tracking-wider text-slate-700 dark:text-slate-300 uppercase">React Stack</h4>
                  <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">Ultralight UI</p>
                </div>
              </motion.div>

              {/* FLOATING SHAPES */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
                className="absolute top-1/4 -left-10 w-8 h-8 rounded-full border-4 border-dashed border-cyan-500/20 pointer-events-none"
              />
              <motion.div
                animate={{ y: [-5, 5, -5] }}
                transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
                className="absolute bottom-1/4 -right-6 w-5 h-5 rounded-lg bg-blue-500/20 rotate-45 pointer-events-none"
              />

            </motion.div>
          </div>

        </div>
      </section>

      {/* SECTION 2: ROLLING LOGO CAROUSEL */}
      <section id="logo-carousel-section" className="py-8 bg-white/40 dark:bg-slate-900/10 border-y border-slate-200/50 dark:border-white/5 select-none">
        <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-4">
          <p className="text-[11px] uppercase tracking-[0.2em] font-bold text-slate-800 dark:text-slate-300 text-center">
            {language === 'en' ? 'Empowering Visionary Global and Regional Brands' : 'አገር አቀፍ እና ዓለም አቀፍ ብራንዶችን እናሳድጋለን'}
          </p>
          <div className="w-full overflow-hidden flex relative">
            <div className="flex gap-12 py-3 animate-infinite-scroll w-max text-slate-700 dark:text-slate-300 font-display font-medium text-[14px] sm:text-base whitespace-nowrap">
              {['Awash Coffee', 'Noah Real Estate', 'Skylight Hotel', 'EthioTech Hub', 'Addis Finance', 'Hilton Addis', 'Bole Luxury PLC'].map((logo, idx) => (
                <span key={idx} className="hover:text-blue-600 dark:hover:text-brand-cyan transition-colors duration-200 shrink-0">
                  ⚡ {logo}
                </span>
              ))}
              {/* Duplicated for seamless loop */}
              {['Awash Coffee', 'Noah Real Estate', 'Skylight Hotel', 'EthioTech Hub', 'Addis Finance', 'Hilton Addis', 'Bole Luxury PLC'].map((logo, idx) => (
                <span key={`dup-${idx}`} className="hover:text-blue-600 dark:hover:text-brand-cyan transition-colors duration-200 shrink-0">
                  ⚡ {logo}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: SERVICES PREVIEW GRID */}
      <section id="services-preview-section" className="px-6 max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            Interactive Services
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
            {t('servicesTitle')}
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-[1.7] max-w-2xl mx-auto">
            {t('servicesSubtitle')}
          </p>
        </div>

        {/* Dynamic Service Grid with Refined Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.slice(0, 3).map((srv) => (
            <motion.div
              whileHover={{ y: -6 }}
              transition={{ duration: 0.2 }}
              key={srv.id}
              className="p-8 rounded-3xl bg-white dark:bg-slate-900/20 border border-slate-200/50 dark:border-white/5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full space-y-6"
            >
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 dark:bg-blue-500/10 dark:text-cyan-400 flex items-center justify-center font-bold text-base shadow-sm">
                ✦
              </div>
              <h3 className="font-display font-bold text-xl text-slate-900 dark:text-white leading-tight">
                {language === 'en' ? srv.title : srv.titleAm}
              </h3>
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-[1.7] flex-grow font-medium">
                {language === 'en' ? srv.description : srv.descriptionAm}
              </p>
              <NavLink
                to="/services"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 dark:text-cyan-400 hover:text-blue-700 dark:hover:text-cyan-300 transition-colors uppercase tracking-wider"
              >
                <span>{t('readMore')}</span>
                <ArrowRight className="w-4.5 h-4.5" />
              </NavLink>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE SILTAWI DIGITAL MARKETING */}
      <section id="why-choose-us-section" className="px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider">
            {language === 'en' ? 'Why Siltawi' : 'ለምን ሲልታዊ'}
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-slate-900 dark:text-white">
            {language === 'en' ? 'Why Choose Siltawi Digital Marketing' : 'ለምን ሲልታዊ ዲጂታል ማርኬቲንግን ይመርጣሉ?'}
          </h2>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-[1.7] max-w-2xl mx-auto font-medium">
            {language === 'en'
              ? "We combine creativity, technology, and data-driven strategies to help businesses build a strong digital presence and achieve measurable growth. Our team is committed to delivering high-quality digital solutions tailored to each client's needs."
              : 'የንግድ ድርጅቶች ጠንካራ ዲጂታል መገኘት እንዲኖራቸው እና ሊለካ የሚችል እድገት እንዲያስመዘግቡ እኛ ፈጠራን፣ ቴክኖሎጂን እና መረጃን መሠረት ያደረጉ ስልቶችን እናጣምራለን። ቡድናችን ለእያንዳንዱ ደንበኛ ፍላጎት የተበጁ ከፍተኛ ጥራት ያላቸውን ዲጂታል መፍትሄዎች ለማቅረብ ቁርጠኛ ነው።'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-2">
          {whyChooseUs.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ y: -6, scale: 1.01 }}
                className="p-8 rounded-[28px] bg-white dark:bg-slate-900/30 border border-slate-200/50 dark:border-white/5 shadow-sm hover:shadow-xl hover:border-blue-500/20 dark:hover:border-cyan-500/20 transition-all duration-300 flex flex-col space-y-5"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 text-blue-600 dark:text-cyan-400 flex items-center justify-center shadow-inner shrink-0">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display font-bold text-lg sm:text-xl text-slate-900 dark:text-white leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-[1.65] font-medium">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* SECTION 4B: COMPANY STATISTICS */}
      <section id="statistics-highlights-section" className="px-6 max-w-7xl mx-auto">
        <div className="relative rounded-[40px] px-8 py-16 md:py-20 overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100/50 dark:from-slate-900/40 dark:to-slate-900/10 border border-slate-200/50 dark:border-white/5">
          <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-blue-500/5 dark:bg-cyan-500/5 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-indigo-500/5 dark:bg-blue-600/5 blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-5xl mx-auto text-center space-y-12">
            <div className="space-y-2">
              <span className="text-[10px] font-mono tracking-widest text-blue-600 dark:text-cyan-400 font-extrabold uppercase">
                {language === 'en' ? 'Performance Metrics' : 'የአፈጻጸም መለኪያዎች'}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white tracking-tight">
                {language === 'en' ? 'Siltawi in Numbers' : 'ሲልታዊ በቁጥር'}
              </h2>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-y border-slate-200 dark:divide-slate-800/60 divide-y-0 md:divide-x md:divide-y-0">
              <div className="space-y-2 p-4">
                <div className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-blue-600 dark:text-cyan-400 tracking-tight">
                  <Counter valueStr="100+" />
                </div>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {language === 'en' ? 'Projects Completed' : 'የተጠናቀቁ ፕሮጀክቶች'}
                </p>
              </div>
              
              <div className="space-y-2 p-4">
                <div className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-blue-600 dark:text-cyan-400 tracking-tight">
                  <Counter valueStr="50+" />
                </div>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {language === 'en' ? 'Active Clients' : 'ንቁ ደንበኞች'}
                </p>
              </div>

              <div className="space-y-2 p-4">
                <div className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-blue-600 dark:text-cyan-400 tracking-tight">
                  <Counter valueStr="15" />
                </div>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {language === 'en' ? 'Team Members' : 'የቡድን አባላት'}
                </p>
              </div>

              <div className="space-y-2 p-4">
                <div className="text-4xl sm:text-5xl lg:text-6xl font-display font-black text-blue-600 dark:text-cyan-400 tracking-tight">
                  <Counter valueStr="95%" />
                </div>
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  {language === 'en' ? 'Client Satisfaction' : 'የደንበኞች እርካታ'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4C: CALL TO ACTION SECTION */}
      <section id="cta-growth-section" className="px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-[40px] px-8 py-16 md:py-24 overflow-hidden bg-slate-900 border border-slate-800 text-center"
        >
          {/* Neon cosmic background details */}
          <div className="absolute top-0 right-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-blue-600/20 blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-1/4 translate-y-1/2 w-96 h-96 rounded-full bg-cyan-500/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <h2 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
              {language === 'en' ? 'Ready to Grow Your Business?' : 'ንግድዎን ለማሳደግ ዝግጁ ነዎት?'}
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-[1.75] max-w-2xl mx-auto font-medium">
              {language === 'en'
                ? "Partner with Siltawi Digital Marketing to build your online presence, increase customer engagement, and achieve sustainable business growth through innovative digital solutions."
                : 'የእርስዎን የዲጂታል ገጽታ ለመገንባት፣ የደንበኞችዎን ተሳትፎ ለመጨመር እና በአዳዲስ የዲጂታል መፍትሄዎች አማካኝነት ዘላቂ የንግድ እድገትን ለማስመዝገብ ከሲልታዊ ዲጂታል ማርኬቲንግ ጋር አብረው ይስሩ።'}
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-4">
              <NavLink
                id="cta-contact-button"
                to="/contact"
                className="px-8 py-4 rounded-full btn-primary-gradient text-xs uppercase tracking-wider font-bold shadow-lg shadow-blue-500/25 text-white"
              >
                {language === 'en' ? 'Contact Us' : 'ያግኙን'}
              </NavLink>
              <NavLink
                id="cta-services-button"
                to="/services"
                className="px-8 py-4 rounded-full border border-slate-700 bg-slate-800/40 hover:bg-slate-800 hover:border-cyan-400 text-white transition-all duration-200 font-bold text-xs uppercase tracking-wider flex items-center gap-2"
              >
                <span>{language === 'en' ? 'Explore Our Services' : 'አገልግሎቶቻችንን ይመልከቱ'}</span>
                <ArrowRight className="w-4 h-4 text-cyan-400" />
              </NavLink>
            </div>
          </div>
        </motion.div>
      </section>

      {/* SECTION 5: ACCELERATED BLOG HIGHLIGHTS */}
      <section id="blog-preview-section" className="px-6 max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1 px-3 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-full text-xs font-semibold uppercase tracking-wider">
            Blog & Spotlights
          </div>
          <h2 className="font-display font-semibold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            {t('blogTitle')}
          </h2>
          <p className="text-sm sm:text-base text-slate-705 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {t('blogSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
          {BLOGS.map((blog) => (
            <div
              key={blog.id}
              className="group flex flex-col sm:flex-row gap-6 p-6 rounded-[28px] bg-white dark:bg-slate-900/20 border border-slate-200/50 dark:border-white/5 overflow-hidden hover:shadow-xl hover:border-slate-300/60 transition-all duration-300"
            >
              <div className="w-full sm:w-1/3 aspect-video sm:aspect-square rounded-2xl overflow-hidden shrink-0 select-none">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex flex-col justify-between space-y-4">
                <div className="space-y-2 text-left">
                  <span className="text-[10px] font-mono tracking-widest text-slate-700 dark:text-cyan-400 font-bold uppercase">
                    {blog.category}
                  </span>
                  <h3 className="font-display font-bold text-base sm:text-lg text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {language === 'en' ? blog.title : blog.titleAm}
                  </h3>
                  <p className="text-slate-700 dark:text-slate-300 text-xs leading-[1.6] line-clamp-3 font-medium">
                    {language === 'en' ? blog.excerpt : blog.excerptAm}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono pt-2 border-t border-slate-100/60 dark:border-slate-800/60">
                  <span>{blog.date}</span>
                  <span>{blog.readTime}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
