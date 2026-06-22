import React from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Clock, Sparkles } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  const { t, language } = useApp();

  return (
    <div id="privacy-policy-page-container" className="max-w-4xl mx-auto px-6 pb-16 space-y-12">
      
      {/* HEADER SECTION */}
      <div className="relative pt-12 md:pt-24 text-center overflow-hidden">
        {/* Glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-blue-550/10 dark:bg-blue-600/5 blur-3xl pointer-events-none" />

        <div className="max-w-2xl mx-auto space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-555/5 text-blue-600 border border-blue-500/10 text-xs font-bold uppercase tracking-widest dark:bg-blue-955/20 dark:text-cyan-400">
            <Shield className="w-3.5 h-3.5 text-blue-500 dark:text-cyan-400" />
            <span>Compliance & Security</span>
          </div>
          <h1 className="font-display font-black text-4xl sm:text-5xl text-slate-900 dark:text-white leading-[1.12] tracking-tight">
            {t('privacyPolicy')}
          </h1>
          <div className="flex items-center justify-center gap-2 text-[10px] text-slate-500 font-bold font-mono tracking-wider uppercase dark:text-slate-400 mt-1">
            <Clock className="w-3.5 h-3.5" />
            <span>LAST MODIFIED: JUNE 21, 2026</span>
          </div>
        </div>
      </div>

      {/* COMPLIANCE STATEMENTS */}
      <div className="bg-white dark:bg-slate-900/30 border border-slate-200/55 dark:border-slate-850/80 p-6 sm:p-10 rounded-[32px] shadow-sm space-y-8 text-xs sm:text-sm text-slate-750 dark:text-slate-300 leading-relaxed font-semibold divide-y divide-slate-100 dark:divide-slate-800">
        
        {/* Paragraph 1: Scope */}
        <section className="space-y-3.5 pt-0">
          <h3 className="font-display font-black text-lg text-slate-900 dark:text-white flex items-center gap-2">
            📚 1. {language === 'en' ? 'Scope of Privacy' : 'የመረጃ አሰባሰብ ወሰን'}
          </h3>
          <p className="text-slate-655 dark:text-slate-350 leading-relaxed">
            {language === 'en'
              ? 'Siltawi Digital Marketing operates in Addis Ababa, Ethiopia. We respect user configuration states and personal data submitted through our contact forms. Any submitted records (including name, email formats, and cellular indicators) are used solely to schedule business consultation sessions and deliver direct agency estimates.'
              : 'ሲልታዊ ዲጂታል ማርኬቲንግ በአዲስ አበባ፣ ኢትዮጵያ ውስጥ ይሰራል። በድረ-ገጻችን ላይ ባሉ ቅጾች አማካኝነት የሚልኩልንን ማናቸውንም መረጃዎች (ስም፣ ኢሜል እና የስልክ ቁጥር) የምንጠቀመው ከእርስዎ ጋር የንግድ ስብሰባዎችን ለማመቻቸት ብቻ ነው። ለመጀመሪያ ጊዜ በሚላኩልን መረጃዎች ላይ ጥብቅ ምስጢራዊነትን እንይዛለን።'}
          </p>
        </section>

        {/* Paragraph 2: Cookies */}
        <section className="space-y-3.5 pt-8">
          <h3 className="font-display font-black text-lg text-slate-900 dark:text-white flex items-center gap-2">
            🍪 2. {language === 'en' ? 'Cookies & Browser Storage' : 'ኩኪዎች እና የአካባቢ ማከማቻ'}
          </h3>
          <p className="text-slate-655 dark:text-slate-350 leading-relaxed">
            {language === 'en'
              ? 'We use persistent cookies to save selected configuration preferences such as User Language (English/Amharic) and Color Palette styles (Light/Dark themes) locally in your browser. No sensitive diagnostic data or analytics arrays are transmitted to foreign third parties without direct explicit authorization.'
              : 'የድረ-ገጹን የአጠቃቀም ቅንጅቶች (ይኸውም ቋንቋ እና የገጽታ ቀለም) በአካባቢዎ ድረ-ገጽ ላይ ለማስቀመጥ ኩኪዎችን እና የአካባቢ ማህደረ መረጃን እንጠቀማለን። የእርስዎ የግል መረጃዎች ያለ እርስዎ ፍቃድ ለሌላ ሶስተኛ ወገን ፈጽሞ አይተላለፉም።'}
          </p>
        </section>

        {/* Paragraph 3: Data Integrity */}
        <section className="space-y-3.5 pt-8">
          <h3 className="font-display font-black text-lg text-slate-900 dark:text-white flex items-center gap-2">
            🔒 3. {language === 'en' ? 'Data Security Policies' : 'ቀጣይነት ያለው የመረጃ ደህንነት'}
          </h3>
          <p className="text-slate-655 dark:text-slate-350 leading-relaxed">
            {language === 'en'
              ? 'Your communications and project files are secured under robust access mechanisms. Any inquiry details are kept indexed in offline archives unless deletion is requested at our corporate address: info@siltawi.com.'
              : 'የሚልኩልን ጥያቄዎች እና መልዕክቶች ደህንነታቸው በተጠበቁ ማህደሮች ውስጥ ይቀመጣሉ። መረጃዎ እንዲሰረዝልዎ ከፈለጉ ሁል ጊዜ በኢሜል አድራሻችን ሊያገኙን ይችላሉ፦ info@siltawi.com።'}
          </p>
        </section>

      </div>

    </div>
  );
};
