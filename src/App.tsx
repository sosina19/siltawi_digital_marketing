import React from 'react';
import { BrowserRouter, HashRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider, Helmet } from 'react-helmet-async';
import { AppProvider, useApp } from './context/AppContext';
import { SharedLayout } from './layouts/SharedLayout';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Services } from './pages/Services';
import { Portfolio } from './pages/Portfolio';
import { Team } from './pages/Team';
import { Testimonials } from './pages/Testimonials';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';
import { PrivacyPolicy } from './pages/PrivacyPolicy';

const SEOHead: React.FC = () => {
  const { t, language } = useApp();

  const title = language === 'en'
    ? 'Siltawi Digital Marketing - Prime Web & Advertising Agency, Addis Ababa'
    : 'ሲልታዊ ዲጂታል ማርኬቲንግ - መሪ የዌብሳይት ልማት እና ማስታወቂያ ኤጀንሲ፣ አዲስ አበባ';

  const desc = language === 'en'
    ? 'Official profile of Siltawi Digital Marketing Agency, based in Bole, Addis Ababa, Ethiopia. Delivering expert social media ad campaigns, high-performance React websites, branding identity manuals, and Google Maps SEO audits.'
    : 'የሲልታዊ ዲጂታል ማርኬቲንግ እና የዌብሳይት ልማት ኤጀንሲ መግለጫ። አዲስ አበባ ውስጥ ለሚገኙ ንግዶች ጥራት ያላቸው ማስታወቂያዎችን፣ ፈጣን ድረ-ገጾችን እና የጉግል ማፕ SEO ስራዎችን እናቀርባለን።';

  // Real-time structured data JSON-LD injection for Google SEO crawlers
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    'name': 'Siltawi Digital Marketing',
    'image': 'https://workshop.siltawi.com/siltawi_logo_normal_eng_v2.svg',
    '@id': 'https://workshop.siltawi.com/',
    'url': 'https://workshop.siltawi.com/',
    'telephone': '+251900000000',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': 'Bole Atlas, 3rd Floor',
      'addressLocality': 'Addis Ababa',
      'addressCountry': 'ET',
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': '9.0115',
      'longitude': '38.7844',
    },
    'openingHoursSpecification': {
      '@type': 'OpeningHoursSpecification',
      'dayOfWeek': ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      'opens': '08:30',
      'closes': '17:30',
    },
    'sameAs': [
      'https://linkedin.com/',
      'https://twitter.com/',
      'https://facebook.com/',
      'https://instagram.com/',
    ],
  };

  return (
    <Helmet>
      {/* Prime Search Headers */}
      <title>{title}</title>
      <meta name="description" content={desc} />
      <meta name="keywords" content="Siltawi, Digital Marketing, Addis Ababa, Website Development, Ethiopia, SEO, Brand Agency, React, Social Media Ads" />
      <link rel="canonical" href="https://workshop.siltawi.com/" />
      <meta name="robots" content="index, follow" />

      {/* Open Graph Social Sharing */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80" />
      <meta property="og:url" content="https://workshop.siltawi.com/" />
      <meta property="og:site_name" content="Siltawi Digital Marketing" />

      {/* Twitter Card Sharing */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80" />

      {/* Script injection for structured LD-JSON */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

export default function App() {
  return (
    <HelmetProvider>
      <AppProvider>
        {/* We use HashRouter to support smooth reload in any sandboxed preview iframe context */}
        <HashRouter>
          <SEOHead />
          <Routes>
            <Route path="/" element={<SharedLayout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="services" element={<Services />} />
              <Route path="portfolio" element={<Portfolio />} />
              <Route path="team" element={<Team />} />
              <Route path="testimonials" element={<Testimonials />} />
              <Route path="contact" element={<Contact />} />
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </HashRouter>
      </AppProvider>
    </HelmetProvider>
  );
}
