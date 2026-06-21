import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useApp } from '../context/AppContext';
import { FAQS } from '../data/companyData';
import { Clock, MapPin, Mail, ChevronDown, CheckCircle, ChevronRight, AlertCircle, Map } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

// Contact Form Zod Schema (Production Validations)
const contactSchema = z.object({
  fullName: z.string().min(2, { message: 'Full Name must be at least 2 characters.' }),
  emailAddress: z.string().email({ message: 'Please enter a valid email address.' }),
  phoneNumber: z.string().min(8, { message: 'Phone number must be at least 8 digits.' }),
  subject: z.string().min(3, { message: 'Subject must be at least 3 characters.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters long.' }),
});

type ContactFormValues = z.infer<typeof contactSchema>;

// Interactive FAQ Accordion Single Element
const FAQAccordionItem: React.FC<{
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}> = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className="border-b border-slate-200 dark:border-slate-800 py-4">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex justify-between items-center text-left py-3 font-display font-bold text-sm sm:text-base text-slate-900 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors duration-200 cursor-pointer"
      >
        <span>{question}</span>
        <ChevronDown
          className={`w-5 h-5 text-slate-500 shrink-0 transition-transform duration-300 ${
            isOpen ? 'rotate-180 text-blue-600 dark:text-cyan-400' : ''
          }`}
        />
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden"
          >
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-[1.75] pt-1 pb-4 font-medium">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Contact: React.FC = () => {
  const { t, language } = useApp();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = (data: ContactFormValues) => {
    console.log('Sending message payload:', data);
    setSuccess(true);
    reset();
    setTimeout(() => setSuccess(false), 8000);
  };

  return (
    <div id="contact-page-container" className="space-y-24 md:space-y-32 px-6 max-w-7xl mx-auto py-12">
      
      {/* SECTION 1: HEADER */}
      <section id="contact-header" className="text-center space-y-4 max-w-3xl mx-auto pt-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-blue-500/10 text-blue-600 border border-blue-500/10 rounded-full text-xs font-bold uppercase tracking-wider dark:text-cyan-400 dark:bg-blue-950/20">
          Let's Collaborate In Addis
        </div>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl tracking-tight text-slate-900 leading-[1.15] dark:text-white">
          {t('contactTitle')}
        </h1>
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-[1.7] max-w-2xl mx-auto font-medium">
          {t('contactSubtitle')}
        </p>
      </section>

      {/* SECTION 2: FORM & CONTACT DETAILS SPLIT */}
      <section id="contact-body" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Office contact metadata */}
        <div className="lg:col-span-5 space-y-8 text-left">
          
          <div className="space-y-3.5">
            <h3 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              {language === 'en' ? 'Siltawi Headquarters' : 'ሲልታዊ ዋና መስሪያ ቤት'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-[1.75] font-medium">
              {language === 'en'
                ? 'Stop by our office for freshly brewed Awash coffee and a direct business mapping consultation.'
                : 'ለአማካሪ የንግድ ስብሰባ እና ለአዋሽ ቡና በቢሯችን ብቅ እንዲሉ እንጋብዝዎታለን።'}
            </p>
          </div>

          <div className="space-y-4">
            
            <div className="flex gap-4 p-6 sm:p-7 rounded-[24px] bg-white dark:bg-slate-900/20 border border-slate-200/50 dark:border-white/5 shadow-sm">
              <div className="p-3 bg-blue-500/10 text-blue-600 rounded-2xl shrink-0 h-11 w-11 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-[10px] tracking-widest uppercase font-mono text-slate-500 dark:text-slate-400">{t('officeAddress')}</h4>
                <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-300 leading-tight">{t('officeAddressVal')}</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 sm:p-7 rounded-[24px] bg-white dark:bg-slate-900/20 border border-slate-200/50 dark:border-white/5 shadow-sm">
              <div className="p-3 bg-blue-500/10 text-blue-600 rounded-2xl shrink-0 h-11 w-11 flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-600" />
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-[10px] tracking-widest uppercase font-mono text-slate-500 dark:text-slate-400">{t('businessHours')}</h4>
                <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-300 leading-normal">{t('businessHoursVal')}</p>
              </div>
            </div>

            <div className="flex gap-4 p-6 sm:p-7 rounded-[24px] bg-white dark:bg-slate-900/20 border border-slate-200/50 dark:border-white/5 shadow-sm">
              <div className="p-3 bg-blue-500/10 text-blue-600 rounded-2xl shrink-0 h-11 w-11 flex items-center justify-center">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-[10px] tracking-widest uppercase font-mono text-slate-500 dark:text-slate-400">{language === 'en' ? 'Direct Email' : 'የኢሜል አድራሻ'}</h4>
                <a href="mailto:info@siltawi.com" className="text-xs sm:text-sm font-bold text-blue-600 dark:text-cyan-400 hover:underline block leading-tight">info@siltawi.com</a>
              </div>
            </div>

          </div>

          {/* Interactive Mock Map Card */}
          <div className="p-4 rounded-[32px] border border-slate-200 dark:border-slate-800 bg-slate-900/5 dark:bg-slate-900/20 overflow-hidden relative group shadow-sm">
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/70 via-slate-950/20 to-transparent z-10 opacity-70" />
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80" 
              alt="Addis Coordinates Map Placeholder" 
              className="w-full h-44 object-cover rounded-[24px] grayscale group-hover:grayscale-0 transition-all duration-500 pointer-events-none"
              referrerPolicy="no-referrer"
            />
            {/* pin indicators */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-3 bg-blue-600 text-white rounded-full shadow-lg z-20 animate-bounce">
              <MapPin className="w-5 h-5" />
            </div>
            
            <div className="absolute bottom-5 left-5 right-5 z-20 text-white flex items-center justify-between text-xs font-sans">
              <span className="font-semibold flex items-center gap-1">
                <Map className="w-3.5 h-3.5 text-cyan-400" />
                Addis Ababa, Bole Atlas
              </span>
              <a 
                href="https://maps.google.com/?q=Bole+Atlas,+Addis+Ababa" 
                target="_blank" 
                rel="noreferrer" 
                className="px-3.5 py-1.5 bg-white/10 hover:bg-blue-600 hover:text-white text-[10px] uppercase font-bold tracking-wider rounded-full border border-white/20 transition-all cursor-pointer"
              >
                Open Google Maps
              </a>
            </div>
          </div>

        </div>

        {/* Right Side: Zod contact inquiry form */}
        <div id="contact-inquiry-form-frame" className="lg:col-span-7 bg-white dark:bg-slate-900/20 border border-slate-200/50 dark:border-white/5 p-6 sm:p-10 rounded-[32px] shadow-sm text-left">
          
          <form id="contact-zod-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            {success && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-5 rounded-2xl bg-teal-500/10 text-teal-600 dark:text-cyan-400 border border-teal-500/15 text-xs sm:text-sm font-semibold flex items-start gap-3"
              >
                <CheckCircle className="w-5 h-5 shrink-0" />
                <span>{t('formSuccess')}</span>
              </motion.div>
            )}

            {/* Row 1: Name and email input */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              <div className="space-y-2">
                <label className="text-[10px] font-mono tracking-wider font-extrabold text-slate-500 dark:text-slate-400 uppercase">{t('fullName')}</label>
                <input
                  id="form-name-input"
                  type="text"
                  {...register('fullName')}
                  className="w-full bg-slate-50 dark:bg-slate-950/60 rounded-xl py-3 px-4 border text-xs sm:text-sm border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:text-white transition-all text-slate-800"
                  placeholder="Henok Tadesse"
                />
                {errors.fullName && (
                  <span className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.fullName.message}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono tracking-wider font-extrabold text-slate-500 dark:text-slate-400 uppercase">{t('emailAddress')}</label>
                <input
                  id="form-email-input"
                  type="email"
                  {...register('emailAddress')}
                  className="w-full bg-slate-50 dark:bg-slate-950/60 rounded-xl py-3 px-4 border text-xs sm:text-sm border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:text-white transition-all text-slate-800"
                  placeholder="henok@gmail.com"
                />
                {errors.emailAddress && (
                  <span className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.emailAddress.message}
                  </span>
                )}
              </div>

            </div>

            {/* Row 2: Phone and Subject inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              
              <div className="space-y-2">
                <label className="text-[10px] font-mono tracking-wider font-extrabold text-slate-500 dark:text-slate-400 uppercase">{t('phoneNumber')}</label>
                <input
                  id="form-phone-input"
                  type="tel"
                  {...register('phoneNumber')}
                  className="w-full bg-slate-50 dark:bg-slate-950/60 rounded-xl py-3 px-4 border text-xs sm:text-sm border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:text-white transition-all text-slate-800"
                  placeholder="+251 911 00 00 00"
                />
                {errors.phoneNumber && (
                  <span className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.phoneNumber.message}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono tracking-wider font-extrabold text-slate-500 dark:text-slate-400 uppercase">{t('subject')}</label>
                <input
                  id="form-subject-input"
                  type="text"
                  {...register('subject')}
                  className="w-full bg-slate-50 dark:bg-slate-950/60 rounded-xl py-3 px-4 border text-xs sm:text-sm border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:text-white transition-all text-slate-800"
                  placeholder="Growth Ad Strategy Inquiry"
                />
                {errors.subject && (
                  <span className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1">
                    <AlertCircle className="w-3.5 h-3.5" />
                    {errors.subject.message}
                  </span>
                )}
              </div>

            </div>

            {/* Row 3: Message textarea */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono tracking-wider font-extrabold text-slate-500 dark:text-slate-400 uppercase">{t('message')}</label>
              <textarea
                id="form-message-input"
                rows={5}
                {...register('message')}
                className="w-full bg-slate-50 dark:bg-slate-950/60 rounded-xl py-3 px-4 border text-xs sm:text-sm border-slate-200 dark:border-slate-800 focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:text-white transition-all resize-none text-slate-800"
                placeholder={language === 'en' ? 'Provide details about your target client-acquisition goals...' : 'የስራዎን ዘርዝር እና የሚፈልጉትን ግብ ይግለጹልን...'}
              />
              {errors.message && (
                <span className="text-[10px] text-rose-500 font-bold flex items-center gap-1 mt-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {errors.message.message}
                </span>
              )}
            </div>

            {/* Submit Trigger with blue gradient CTA style */}
            <div className="pt-2">
              <button
                id="contact-form-submit-btn"
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-full btn-primary-gradient text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-md shadow-blue-500/10 disabled:opacity-50 cursor-pointer flex items-center justify-center gap-1.5 hover:-translate-y-0.5"
              >
                <span>{isSubmitting ? t('submitting') : t('submitBtn')}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

          </form>

        </div>

      </section>

      {/* SECTION 3: FAQ ACCORDION */}
      <section id="contact-faqs" className="max-w-4xl mx-auto space-y-12 pt-12 border-t border-slate-200 shadow-sm dark:border-slate-800 text-left">
        
        <div className="space-y-3 text-center">
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white">
            {t('faqTitle')}
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 max-w-xl mx-auto font-medium">
            {t('faqSubtitle')}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900/10 border border-slate-200/50 dark:border-white/5 p-6 sm:p-10 rounded-[32px] divide-y divide-slate-100 dark:divide-slate-800 shadow-sm">
          {FAQS.map((faq, idx) => (
            <FAQAccordionItem
              key={idx}
              question={language === 'en' ? faq.question : faq.questionAm}
              answer={language === 'en' ? faq.answer : faq.answerAm}
              isOpen={openFaqIndex === idx}
              onToggle={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
            />
          ))}
        </div>

      </section>

    </div>
  );
};
