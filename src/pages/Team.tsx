import React from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  ArrowRight, 
  Award, 
  Megaphone, 
  Code, 
  Palette, 
  Video, 
  Search, 
  Building2 
} from 'lucide-react';
import { motion } from 'motion/react';

interface Department {
  id: string;
  name: string;
  nameAm: string;
  title: string;
  titleAm: string;
  description: string;
  descriptionAm: string;
  badge: string;
  badgeAm: string;
  iconName: string;
  accentClass: string;
  badgeClass: string;
  iconContainerClass: string;
}

const DEPARTMENTS: Department[] = [
  {
    id: 'dept-presidential',
    name: 'Presidential Desk',
    nameAm: 'ፕሬዝዳንታዊ ቢሮ (Presidential Desk)',
    title: 'CEO & Founder',
    titleAm: 'ዋና ስራ አስፈፃሚ እና መስራች',
    description: 'Leads company strategy, business development, client relationships, and organizational growth while ensuring innovation and service excellence.',
    descriptionAm: 'የድርጅቱን ስትራቴጂ፣ የንግድ ልማት፣ የደንበኞች ግንኙነት እና ድርጅታዊ እድገትን ይመራል፤ እንዲሁም ፈጠራን እና አገልግሎትን በላቀ ደረጃ ያረጋግጣል።',
    badge: 'Verified Leadership',
    badgeAm: 'የተረጋገጠ አመራር',
    iconName: 'Award',
    accentClass: 'text-indigo-600 dark:text-indigo-400',
    badgeClass: 'bg-indigo-50/70 text-indigo-700 dark:bg-indigo-950/40 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-900/40',
    iconContainerClass: 'bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100/50 dark:border-indigo-900/30'
  },
  {
    id: 'dept-growth',
    name: 'Growth Campaigns',
    nameAm: 'የማስታወቂያ ዘመቻዎች (Growth Campaigns)',
    title: 'Marketing Manager',
    titleAm: 'የማርኬቲንግ ስራ አስኪያጅ',
    description: 'Plans and manages digital marketing campaigns, oversees client success, analyzes campaign performance, and develops growth strategies.',
    descriptionAm: 'የዲጂታል ማርኬቲንግ ዘመቻዎችን ያቅዳል፣ ያስተዳድራል፤ የደንበኞችን ስኬት ይከታተላል፣ የአፈጻጸም ትንተና ያደርጋል፣ እንዲሁም የእድገት ስትራቴጂዎችን ይነድፋል።',
    badge: 'Verified Department',
    badgeAm: 'የተረጋገጠ ክፍል',
    iconName: 'Megaphone',
    accentClass: 'text-blue-600 dark:text-cyan-400',
    badgeClass: 'bg-blue-50/70 text-blue-700 dark:bg-blue-950/40 dark:text-cyan-305 border border-blue-105 dark:border-blue-900/40',
    iconContainerClass: 'bg-blue-50 dark:bg-blue-950/40 border border-blue-100/50 dark:border-blue-900/30'
  },
  {
    id: 'dept-web',
    name: 'Web Development',
    nameAm: 'የዌብ ልማት (Web Development)',
    title: 'Web Development Team',
    titleAm: 'የዌብሳይት ልማት ቡድን',
    description: 'Designs and develops responsive websites, web applications, landing pages, and digital platforms using modern technologies.',
    descriptionAm: 'ዘመናዊ ቴክኖሎጂዎችን በመጠቀም ምላሽ ሰጪ ዌብሳይቶችን፣ የዌብ መተግበሪያዎችን፣ ማረፊያ ገጾችን እና የዲጂታል መድረኮችን ይነድፋል፣ ያለማል።',
    badge: 'Technical Department',
    badgeAm: 'የቴክኒክ ክፍል',
    iconName: 'Code',
    accentClass: 'text-emerald-600 dark:text-emerald-400',
    badgeClass: 'bg-emerald-50/70 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-305 border border-emerald-105 dark:border-emerald-900/40',
    iconContainerClass: 'bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100/50 dark:border-emerald-900/30'
  },
  {
    id: 'dept-branding',
    name: 'Branding & Creative',
    nameAm: 'ብራንዲንግ እና ፈጠራ (Branding & Creative)',
    title: 'Graphic Design Team',
    titleAm: 'የግራፊክ ዲዛይን ቡድን',
    description: 'Creates logos, brand identity systems, marketing materials, UI/UX designs, and visual assets that strengthen business branding.',
    descriptionAm: 'የድርጅት ምልክቶችን፣ የምርት መለያ ስርዓቶችን፣ የግብይት ቁሳቁሶችን፣ የUI/UX ዲዛይኖችን እና የንግድ ብራንዲንጉን የሚያጠናክሩ የእይታ ይዘቶችን ያዘጋጃል።',
    badge: 'Creative Department',
    badgeAm: 'የፈጠራ ክፍል',
    iconName: 'Palette',
    accentClass: 'text-fuchsia-600 dark:text-fuchsia-400',
    badgeClass: 'bg-fuchsia-50/70 text-fuchsia-700 dark:bg-fuchsia-955/40 dark:text-fuchsia-305 border border-fuchsia-105 dark:border-fuchsia-900/40',
    iconContainerClass: 'bg-fuchsia-50 dark:bg-fuchsia-955/40 border border-fuchsia-100/50 dark:border-fuchsia-900/30'
  },
  {
    id: 'dept-media',
    name: 'Media Production',
    nameAm: 'የሚዲያ ዝግጅት (Media Production)',
    title: 'Content Creation Team',
    titleAm: 'የይዘት ዝግጅት ቡድን',
    description: 'Produces photography, videos, social media content, promotional materials, and creative storytelling for digital campaigns.',
    descriptionAm: 'ለዲጂታል ዘመቻዎች የሚሆኑ ፎቶግራፊዎችን፣ ቪዲዮዎችን፣ የማህበራዊ ሚዲያ ይዘቶችን፣ የማስተዋወቂያ ቁሳቁሶችን እና የፈጠራ ታሪኮችን ያዘጋጃል።',
    badge: 'Media Department',
    badgeAm: 'የሚዲያ ክፍል',
    iconName: 'Video',
    accentClass: 'text-rose-600 dark:text-rose-400',
    badgeClass: 'bg-rose-50/70 text-rose-700 dark:bg-rose-955/40 dark:text-rose-305 border border-rose-105 dark:border-rose-900/40',
    iconContainerClass: 'bg-rose-50 dark:bg-rose-955/40 border border-rose-100/50 dark:border-rose-900/30'
  },
  {
    id: 'dept-seo',
    name: 'Search Optimization',
    nameAm: 'የፍለጋ ሞተር ማሻሻያ (Search Optimization)',
    title: 'SEO Specialists',
    titleAm: 'የSEO ባለሙያዎች',
    description: 'Improve website visibility through technical SEO, on-page optimization, keyword research, local SEO, and performance monitoring.',
    descriptionAm: 'በቴክኒክ SEO፣ በኦን-ፔጅ ማሻሻያ፣ በቁልፍ ቃላት ጥናት፣ በአካባቢ SEO እና በአፈጻጸም ክትትል አማካኝነት የዌብሳይት ተደራሽነትን ያሳድጋል።',
    badge: 'Optimization Department',
    badgeAm: 'የማሻሻያ ክፍል',
    iconName: 'Search',
    accentClass: 'text-cyan-600 dark:text-cyan-400',
    badgeClass: 'bg-cyan-50/70 text-cyan-700 dark:bg-cyan-950/40 dark:text-cyan-305 border border-cyan-105 dark:border-cyan-900/40',
    iconContainerClass: 'bg-cyan-50 dark:bg-cyan-950/40 border border-cyan-100/50 dark:border-cyan-900/30'
  }
];

export const Team: React.FC = () => {
  const { language } = useApp();

  const getDepartmentIcon = (iconName: string, className: string) => {
    const iconSizeClass = "w-6 h-6 " + className;
    switch (iconName) {
      case 'Award': return <Award className={iconSizeClass} />;
      case 'Megaphone': return <Megaphone className={iconSizeClass} />;
      case 'Code': return <Code className={iconSizeClass} />;
      case 'Palette': return <Palette className={iconSizeClass} />;
      case 'Video': return <Video className={iconSizeClass} />;
      case 'Search': return <Search className={iconSizeClass} />;
      default: return <Building2 className={iconSizeClass} />;
    }
  };

  return (
    <div id="team-page-container" className="space-y-24 md:space-y-36 pb-16">
      
      {/* SECTION 1: HEADER */}
      <section id="team-header" className="relative pt-12 md:pt-24 px-6 overflow-hidden text-center">
        {/* Ambient Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-[500px] h-80 sm:h-[500px] rounded-full bg-blue-550/10 dark:bg-blue-600/5 blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-555/5 text-blue-600 border border-blue-500/10 text-xs font-bold uppercase tracking-widest dark:bg-blue-955/20 dark:text-cyan-400 animate-none">
            <Sparkles className="w-3.5 h-3.5 text-blue-555 dark:text-cyan-400" />
            <span>{language === 'en' ? 'Team Structure' : 'የአደረጃጀት መዋቅር'}</span>
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.12] dark:text-white">
            {language === 'en' ? 'Our Organization' : 'የእኛ ድርጅት'}
          </h1>
          <p className="text-sm sm:text-base text-slate-650 dark:text-slate-305 leading-relaxed max-w-2xl mx-auto font-medium">
            {language === 'en' 
              ? 'Siltawi Digital Marketing is built on specialized departments working together to deliver creative digital solutions, high-quality web development, strategic marketing campaigns, branding, and search engine optimization for businesses across Ethiopia.'
              : 'ሲልታዊ ዲጂታል ማርኬቲንግ በኢትዮጵያ ዙሪያ ላሉ ድርጅቶች የላቀ የፈጠራ ዲጂታል መፍትሄዎችን፣ ጥራት ያላቸውን የዌብሳይት ዝግጅቶችን፣ ስልታዊ የማርኬቲንግ ዘመቻዎችን፣ ብራንዲንግን እና የፍለጋ ሞተር ማሻሻያዎችን (SEO) ለማቅረብ አብረው በሚሰሩ ልዩ ክፍሎች ላይ የተመሰረተ ነው።'}
          </p>
        </div>
      </section>

      {/* SECTION 2: DEPARTMENTS GRID SHOWCASE */}
      <section id="team-cards-grid" className="px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DEPARTMENTS.map((dept, index) => (
            <motion.div
              whileHover={{ y: -6 }}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05, duration: 0.2 }}
              key={dept.id}
              className="group relative flex flex-col justify-between h-full bg-white dark:bg-slate-900/35 border border-slate-200/55 dark:border-slate-850/80 rounded-[32px] p-8 sm:p-10 shadow-sm hover:shadow-xl hover:border-slate-300 dark:hover:border-slate-750 transition-all duration-200 text-left overflow-hidden space-y-6"
            >
              {/* Card top banner row with Logo and Badge */}
              <div className="flex items-center justify-between w-full">
                {/* Official Siltawi Logo endorsement */}
                <div className="flex items-center gap-1.5 opacity-40 group-hover:opacity-60 transition-opacity">
                  <img
                    src="https://workshop.siltawi.com/siltawi_logo_normal_eng_v2.svg"
                    alt="Siltawi Logo Logo"
                    className="h-4.5 w-auto"
                    referrerPolicy="no-referrer"
                  />
                  <span className="text-[9px] font-mono font-bold tracking-widest text-slate-500 uppercase">{language === 'en' ? 'SILTAWI' : 'ሲልታዊ'}</span>
                </div>

                {/* Badge component */}
                <span className={`px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider ${dept.badgeClass}`}>
                  {language === 'en' ? dept.badge : dept.badgeAm}
                </span>
              </div>

              {/* Icon Container with beautiful micro accent colors */}
              <div className="space-y-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${dept.iconContainerClass}`}>
                  {getDepartmentIcon(dept.iconName, dept.accentClass)}
                </div>

                {/* Division title & functional header */}
                <div className="space-y-1">
                  <h3 className="font-display font-black text-xl sm:text-2xl text-slate-900 dark:text-white leading-tight group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {language === 'en' ? dept.name : dept.nameAm}
                  </h3>
                  <span className={`text-[11px] font-mono tracking-widest uppercase font-extrabold block ${dept.accentClass}`}>
                    {language === 'en' ? dept.title : dept.titleAm}
                  </span>
                </div>

                {/* Tiny decorative divider expanding on card hover */}
                <div className="w-10 h-1 rounded-full bg-slate-200 dark:bg-slate-800/80 group-hover:w-16 group-hover:bg-blue-600 dark:group-hover:bg-cyan-455 transition-all duration-200" />

                {/* Substantive description of operations */}
                <p className="text-xs sm:text-sm text-slate-650 dark:text-slate-300 leading-relaxed font-semibold">
                  {language === 'en' ? dept.description : dept.descriptionAm}
                </p>
              </div>

              {/* Ambient visual back-glow card detail */}
              <div className="absolute inset-x-0 -bottom-32 h-64 bg-gradient-to-t from-blue-500/5 to-transparent rounded-full filter blur-3xl pointer-events-none group-hover:from-blue-605/10 transition-all duration-300" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* SECTION 3: RECRUITMENT CALL OUT */}
      <section id="team-career-section" className="px-6 max-w-7xl mx-auto">
        <div className="p-8 sm:p-12 rounded-[32px] bg-slate-50 dark:bg-slate-900/15 border border-slate-200 dark:border-slate-850/80 shadow-sm max-w-4xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 text-left relative overflow-hidden">
          {/* subtle decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-cyan-500/5 blur-xl pointer-events-none" />

          <div className="space-y-3.5 max-w-xl relative z-10">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 text-xs font-bold uppercase dark:bg-emerald-950/20 dark:text-emerald-450 animate-none">
              {language === 'en' ? 'Hiring Engineers & Planners' : 'ቅጥር ለባለሙያዎች'}
            </div>
            <h3 className="font-display font-black text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight">
              {language === 'en' ? 'Join Our Creative Space' : 'የስራ እድል በሲልታዊ'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed font-semibold">
              {language === 'en'
                ? 'We are constantly searching for outstanding copywriters, video directors, and React developers. Check our list and send your CV.'
                : 'ድርጅታችን ሁል ጊዜ አዳዲስ ኮፒራይተሮችን፣ የቪዲዮ ቀራጮችን እና የReact አልሚዎችን ለመቅጠር ዝግጁ ነው። ሲቪዎን ይላኩልን።'}
            </p>
          </div>
          <a
            id="career-apply-link"
            href="mailto:info@siltawi.com?subject=Career%20Application"
            className="px-8 py-3.5 rounded-full btn-primary-gradient text-xs uppercase tracking-wider font-extrabold cursor-pointer shrink-0 transition-all duration-200 hover:-translate-y-0.5 flex items-center gap-1.5 relative z-10"
          >
            <span>{language === 'en' ? 'Apply Now' : 'አሁን ያመልክቱ'}</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

    </div>
  );
};
