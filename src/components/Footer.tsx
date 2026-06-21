import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, Send, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';
import { motion } from 'motion/react';

export const Footer: React.FC = () => {
  const { t, language } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    // Simulate successful newsletter subscribe
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  const currentYear = new Date().getFullYear();

  const companyServices = [
    { name: language === 'en' ? 'Digital Marketing' : 'ዲጂታል ማርኬቲንግ', path: '/services' },
    { name: language === 'en' ? 'Website Development' : 'የዌብሳይት ልማት', path: '/services' },
    { name: language === 'en' ? 'Branding & Identity' : 'ብራንዲንግ እና መለያ', path: '/services' },
    { name: language === 'en' ? 'Content Creation' : 'ይዘት ፈጠራ እና ፅሁፍ', path: '/services' },
    { name: language === 'en' ? 'Search Engine Optimization' : 'የፍለጋ ሞተር ማመቻቸት', path: '/services' },
  ];

  const quickLinks = [
    { name: t('home'), path: '/' },
    { name: t('about'), path: '/about' },
    { name: t('services'), path: '/services' },
    { name: t('portfolio'), path: '/portfolio' },
    { name: t('team'), path: '/team' },
    { name: t('testimonials'), path: '/testimonials' },
    { name: t('contact'), path: '/contact' },
  ];

  return (
    <footer id="main-application-footer" className="bg-slate-900 text-slate-400 py-16 px-6 border-t border-slate-800 relative z-10 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        
        {/* Brand Information Column */}
        <div className="flex flex-col gap-5">
          <NavLink id="footer-logo-link" to="/" className="flex items-center gap-3">
            <img
              src="https://workshop.siltawi.com/siltawi_logo_normal_eng_v2.svg"
              alt="Siltawi Logo"
              className="h-8 w-auto brightness-110"
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col">
              <span className="font-display font-medium text-white tracking-wider text-base">{t('brandName')}</span>
              <span className="text-[9px] font-mono tracking-widest uppercase text-brand-cyan">{t('brandSubtitle')}</span>
            </div>
          </NavLink>
          <p className="text-sm leading-relaxed text-slate-400">
            {language === 'en' 
              ? 'Empowering East African enterprises with elite digital campaigns, professional web services, and targeted client-acquisition funnels.' 
              : 'አስተማማኝ የዲጂታል ማስታወቂያዎችን፣ የዌብሳይት ልማት ስራዎችን እና የደንበኛ ማፍሪያ የሽያጭ መስመሮችን በመዘርጋት የንግድ ድርጅቶችን አቅም እናሳድጋለን።'}
          </p>
          
          {/* Direct Contacts Info */}
          <div className="flex flex-col gap-2 mt-2">
            <div className="flex items-center gap-3 text-xs">
              <Phone className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
              <span>+251 900 000 000</span>
            </div>
            <div className="flex items-center gap-3 text-xs">
              <Mail className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
              <span>info@siltawi.com</span>
            </div>
            <div className="flex items-center gap-3 text-xs leading-tight">
              <MapPin className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
              <span>{t('officeAddressVal')}</span>
            </div>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h4 className="text-white font-display font-semibold text-sm tracking-wider uppercase mb-5 border-l-2 border-brand-cyan pl-2">
            {t('quickLinks')}
          </h4>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {quickLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  id={`footer-quick-link-${link.path.replace('/', '') || 'home'}`}
                  to={link.path}
                  className="hover:text-brand-cyan hover:underline transition-colors duration-200 block py-1 font-medium"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Services column */}
        <div>
          <h4 className="text-white font-display font-semibold text-sm tracking-wider uppercase mb-5 border-l-2 border-brand-cyan pl-2">
            {t('services')}
          </h4>
          <ul className="flex flex-col gap-3 text-sm">
            {companyServices.map((srv, index) => (
              <li key={index}>
                <NavLink
                  to={srv.path}
                  className="hover:text-brand-cyan hover:underline transition-colors duration-200 block font-medium"
                >
                  {srv.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* News Column */}
        <div className="flex flex-col gap-5">
          <div>
            <h4 className="text-white font-display font-semibold text-sm tracking-wider uppercase mb-2 border-l-2 border-brand-cyan pl-2">
              {t('newsletterTitle')}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {t('newsletterSubtitle')}
            </p>
          </div>

          <form id="newsletter-form" onSubmit={handleSubmit} className="relative mt-2">
            <input
              id="newsletter-email-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('newsletterInput')}
              required
              className="w-full bg-slate-800 text-white rounded-xl py-3 px-4 pr-12 text-xs border border-slate-700 focus:outline-none focus:border-brand-cyan transition-all"
            />
            <button
              id="newsletter-submit-btn"
              type="submit"
              className="absolute right-1.5 top-1.5 bottom-1.5 p-2 bg-brand-cyan text-slate-900 rounded-lg hover:bg-brand-teal hover:text-white transition-colors duration-200 cursor-pointer flex items-center justify-center"
              title={t('newsletterBtn')}
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

          {subscribed && (
            <motion.p
              id="newsletter-success-msg"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-brand-cyan font-semibold"
            >
              {t('newsletterSuccess')}
            </motion.p>
          )}

          {/* Social icons */}
          <div className="flex items-center gap-4 mt-2">
            {[
              { icon: <Linkedin className="w-4 h-4" />, href: 'https://linkedin.com/' },
              { icon: <Twitter className="w-4 h-4" />, href: 'https://twitter.com/' },
              { icon: <Facebook className="w-4 h-4" />, href: 'https://facebook.com/' },
              { icon: <Instagram className="w-4 h-4" />, href: 'https://instagram.com/' },
            ].map((soc, idx) => (
              <a
                key={idx}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-xl bg-slate-800 hover:bg-brand-cyan hover:text-slate-900 transition-all duration-200 text-slate-400"
              >
                {soc.icon}
              </a>
            ))}
          </div>
        </div>

      </div>

      {/* Underbar Copyright */}
      <div className="max-w-7xl mx-auto border-t border-slate-800/80 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <span>
          &copy; {currentYear} Siltawi Digital Marketing. {t('allRightsReserved')}
        </span>
        <div className="flex items-center gap-6">
          <NavLink id="footer-privacy-link" to="/privacy-policy" className="hover:text-brand-cyan transition-colors">
            {t('privacyPolicy')}
          </NavLink>
          <span>{language === 'en' ? 'Addis Ababa, Ethiopia' : 'አዲስ አበባ፣ ኢትዮጵያ'}</span>
        </div>
      </div>
    </footer>
  );
};
