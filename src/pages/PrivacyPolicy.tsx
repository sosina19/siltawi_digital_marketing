import React from 'react';
import { useApp } from '../context/AppContext';
import { Shield, BookOpen, Clock } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  const { t, language } = useApp();

  return (
    <div id="privacy-policy-page-container" className="max-w-3xl mx-auto px-6 py-12 space-y-10">
      
      {/* HEADER SECTION */}
      <div className="flex gap-4 items-center pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="p-3 bg-brand-cyan/10 text-brand-cyan rounded-xl">
          <Shield className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white leading-tight">
            {t('privacyPolicy')}
          </h1>
          <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono mt-1">
            <Clock className="w-3.5 h-3.5" />
            <span>LAST MODIFIED: JUNE 21, 2026</span>
          </div>
        </div>
      </div>

      {/* COMPLIANCE STATEMENTS (BILINGUAL LAYOUT) */}
      <div className="space-y-8 text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
        
        {/* Paragraph 1: Scope */}
        <section className="space-y-3">
          <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            📚 1. {language === 'en' ? 'Scope of Privacy' : 'የመረጃ አሰባሰብ ወሰን'}
          </h3>
          <p>
            {language === 'en'
              ? 'Siltawi Digital Marketing operates in Addis Ababa, Ethiopia. We respect user configuration states and personal data submitted through our contact forms. Any submitted records (including name, email formats, and cellular indicators) are used solely to schedule business consultation sessions and deliver direct agency estimates.'
              : 'ሲልታዊ ዲጂታል ማርኬቲንግ በአዲስ አበባ፣ ኢትዮጵያ ውስጥ ይሰራል። በድረ-ገጻችን ላይ ባሉ ቅጾች አማካኝነት የሚልኩልንን ማናቸውንም መረጃዎች (ስም፣ ኢሜል እና የስልክ ቁጥር) የምንጠቀመው ከእርስዎ ጋር የንግድ ስብሰባዎችን ለማመቻቸት ብቻ ነው። ለመጀመሪያ ጊዜ በሚላኩልን መረጃዎች ላይ ጥብቅ ምስጢራዊነትን እንይዛለን።'}
          </p>
        </section>

        {/* Paragraph 2: Cookies */}
        <section className="space-y-3">
          <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            🍪 2. {language === 'en' ? 'Cookies & Browser Storage' : 'ኩኪዎች እና የአካባቢ ማከማቻ'}
          </h3>
          <p>
            {language === 'en'
              ? 'We use persistent cookies to save selected configuration preferences such as User Language (English/Amharic) and Color Palette styles (Light/Dark themes) locally in your browser. No sensitive diagnostic data or analytics arrays are transmitted to foreign third parties without direct explicit authorization.'
              : 'የድረ-ገጹን የአጠቃቀም ቅንጅቶች (ይኸውም ቋንቋ እና የገጽታ ቀለም) በአካባቢዎ ድረ-ገጽ ላይ ለማስቀመጥ ኩኪዎችን እና የአካባቢ ማህደረ መረጃን እንጠቀማለን። የእርስዎ የግል መረጃዎች ያለ እርስዎ ፍቃድ ለሌላ ሶስተኛ ወገን ፈጽሞ አይተላለፉም።'}
          </p>
        </section>

        {/* Paragraph 3: Data Integrity */}
        <section className="space-y-3">
          <h3 className="font-display font-semibold text-lg text-slate-900 dark:text-white flex items-center gap-2">
            🔒 3. {language === 'en' ? 'Data Security Policies' : 'ቀጣይነት ያለው የመረጃ ደህንነት'}
          </h3>
          <p>
            {language === 'en'
              ? 'Your communications and project files are secured under robust access mechanisms. Any inquiry details are kept indexed in offline archives unless deletion is requested at our corporate address: info@siltawi.com.'
              : 'የሚልኩልን ጥያቄዎች እና መልዕክቶች ደህንነታቸው በተጠበቁ ማህደሮች ውስጥ ይቀመጣሉ። መረጃዎ እንዲሰረዝልዎ ከፈለጉ ሁል ጊዜ በኢሜል አድራሻችን ሊያገኙን ይችላሉ፦ info@siltawi.com።'}
          </p>
        </section>

      </div>

    </div>
  );
};
