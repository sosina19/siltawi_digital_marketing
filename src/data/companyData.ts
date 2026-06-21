import { Service, Project, TeamMember, Testimonial, FAQItem, BlogPost } from '../types';

export const STATS = [
  { id: 'stat-projects', labelKey: 'statsContracts', value: '100+', label: 'Projects Completed', labelAm: 'የተጠናቀቁ ፕሮጀክቶች' },
  { id: 'stat-clients', labelKey: 'statsClients', value: '50+', label: 'Active Clients', labelAm: 'ንቁ ደንበኞች' },
  { id: 'stat-team', labelKey: 'statsTeam', value: '15', label: 'Team Members', labelAm: 'የቡድን አባላት' },
  { id: 'stat-satisfaction', labelKey: 'statsSatisfaction', value: '95%', label: 'Client Satisfaction', labelAm: 'የደንበኞች እርካታ' },
];

export const CORE_VALUES = [
  {
    icon: 'Lightbulb',
    title: 'Innovation',
    titleAm: 'ፈጠራ (Innovation)',
    description: 'We continuously search for and apply pioneering technologies and methods to exceed market standards.',
    descriptionAm: 'ለገበያው ደረጃውን የጠበቁ ምርጥ ዲጂታል ፈጠራዎችን እና ቴክኖሎጂዎችን በቀጣይነት እንፈልጋለን፣ ተግባራዊም እናደርጋለን።',
  },
  {
    icon: 'Sparkles',
    title: 'Creativity',
    titleAm: 'አዳዲስ ሀሳቦች (Creativity)',
    description: 'We believe inside-the-box thinking is dead. We construct campaigns and products that stand out visually and contextually.',
    descriptionAm: 'ከዕለት ተዕለት ልምድ የወጡና ዓይን የሚስቡ እና መልዕክት አስተላላፊ የሆኑ ዘመቻዎችን እና ምርቶችን እንፈጥራለን።',
  },
  {
    icon: 'ShieldCheck',
    title: 'Transparency',
    titleAm: 'ግልፅነት (Transparency)',
    description: 'Clear reporting, honest communication, and ethical marketing guidelines define our business relationship with every client.',
    descriptionAm: 'ግልጽ የአፈጻጸም ሪፖርት፣ ታማኝ ግንኙነት እና ስነ-ምግባራዊ የግብይት መመሪያዎች ከእያንዳንዱ ደንበኛ ጋር ያለንን ግንኙነት ይገልጻሉ።',
  },
  {
    icon: 'Award',
    title: 'Excellence',
    titleAm: 'ልቀት (Excellence)',
    description: 'We refuse median quality. Every asset, piece of code, and ad copy matches elite performance design elements.',
    descriptionAm: 'በመካከለኛ ጥራት አንስማማም። እያንዳንዱ ኮድ፣ ጽሑፍ እና የማስታወቂያ ግብዓቶች ከፍተኛ የአፈጻጸም ጥራትን ያሟላሉ።',
  },
  {
    icon: 'Users',
    title: 'Customer Success',
    titleAm: 'የደንበኞች ስኬት (Customer Success)',
    description: 'Our growth is a direct mathematical result of your growth. We focus specifically on your return on investment.',
    descriptionAm: 'የእኛ እድገት የናንተ እድገት ቀጥተኛ ውጤት ነው። በዋናነት ትኩረታችን በእርስዎ ኢንቨስትመንት ላይ ጠቃሚ ትርፍ ማስመዝገብ ነው።',
  },
  {
    icon: 'BookOpen',
    title: 'Continuous Learning',
    titleAm: 'ቀጣይነት ያለው ትምህርት (Continuous Learning)',
    description: 'The digital environment updates daily. Our engineers and marketers remain of advanced status through continuous research.',
    descriptionAm: 'ዲጂታሉ ዓለም በየቀኑ ይለወጣል። የእኛ መሐንዲሶችና የግብይት ባለሙያዎች በቀጣይ ጥናት እራሳቸውን ያዘምናሉ።',
  },
];

export const SERVICES: Service[] = [
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    titleAm: 'ዲጂታል ማርኬቲንግ',
    category: 'Marketing',
    description: 'Accelerate business visibility, generate high-intent leads, and maximize your ROI with data-driven social media and search campaigns.',
    descriptionAm: 'በመረጃ የተደገፉ የማህበራዊ ሚዲያ እና የፍለጋ ሞተር ዘመቻዎችን በመጠቀም የንግድዎን ተደራሽነት ያሳድጉ፣ ጥራት ያላቸው ደንበኞችን ያግኙ።',
    iconName: 'Megaphone',
    details: [
      'Social Media Marketing (SMM)',
      'Facebook & Instagram Lead Generation Ads',
      'Google Search & Display Ads',
      'High-Conversion Email Marketing campaigns',
      'Targeted Influencer Marketing strategies',
      'Detailed competitor & analytics reports'
    ],
    detailsAm: [
      'የማህበራዊ ሚዲያ ግብይት (SMM)',
      'የፌስቡክ እና የኢንስታግራም ደንበኛ ማፍሪያ ማስታወቂያዎች',
      'የጉግል ፍለጋ እና ምስል ማስታወቂያዎች (Google Ads)',
      'ከፍተኛ ውጤት የሚያስመዘግቡ የኢሜል ማስታወቂያዎች',
      'ትኩረቱን የጠበቀ የኢንፍሉዌንሰር ማርኬቲንግ ስትራቴጂ',
      'ዝርዝር የተፎካካሪዎች እና የአፈጻጸም ትንተና ሪፖርቶች'
    ]
  },
  {
    id: 'web-development',
    title: 'Website Development',
    titleAm: 'የዌብሳይት ልማት',
    category: 'Development',
    description: 'Stunning, blazing-fast, and responsive custom websites engineered using modern technology stacks and highly intuitive user experience.',
    descriptionAm: 'በዘመናዊ የቴክኖሎጂ ስታኮች የተገነቡ፣ ፈጣን፣ ለሞባይል ምቹ እና ማራኪ የሆኑ ብጁ ዌብሳይቶች ልማት።',
    iconName: 'Code',
    details: [
      'Corporate & Small Business Company Websites',
      'Fully responsive E-commerce platforms with local payment integrations',
      'High-conversion Landing Pages and Portfolios',
      'React & Next.js modern, dynamic web applications',
      'Reliable Website Maintenance & security support',
      'Performance speed optimization'
    ],
    detailsAm: [
      'የድርጅት እና የተቋማት ማስተዋወቂያ ዌብሳይቶች',
      'ንግድን የሚያሳድጉ የኢ-ኮሜርስ (E-commerce) ሲስተሞች ከክፍያ አማራጮች ጋር',
      'ውጤታማ የማረፊያ ገጾች (Landing Pages) እና ፖርትፎሊዮዎች',
      'በReact እና Next.js የሚሰሩ ዘመናዊ እና ፈጣን ዌብ መተግበሪያዎች',
      'አስተማማኝ የዌብሳይት ጥገና እና የደህንነት ክትትል',
      'የዌብሳይት ፍጥነት እና የአፈጻጸም ማመቻቸት (Speed Optimization)'
    ]
  },
  {
    id: 'branding',
    title: 'Branding & Identity',
    titleAm: 'ብራንዲንግ እና መለያ',
    category: 'Design',
    description: 'Transform your brand authority. We construct distinct brand guidelines, corporate layouts, and professional digital assets.',
    descriptionAm: 'የምርት ስምዎን እሴት እና ተዓማኒነት ይለውጡ። ልዩ የንግድ ምልክት መመሪያዎችን፣ አርማዎችን እና ሙያዊ ዲጂታል ምስሎችን እንፈጥራለን።',
    iconName: 'Palette',
    details: [
      'Custom Logo design & comprehensive vector asset packages',
      'Visual Identity Guidelines (Color palettes, Typography, Style boards)',
      'Corporate presentation materials and pitch decks',
      'Social media highlight and asset templates',
      'Bespoke UI/UX application interfaces'
    ],
    detailsAm: [
      'ብጁ የሎጎ (Logo) ዲዛይን እና የቬክተር ጥቅሎች',
      'የምስል መለያ መመሪያዎች (የቀለም ምርጫዎች፣ የአጻጻፍ ስልቶች)',
      'የድርጅት የዝግጅት አቀራረብ ማሳያ ቁሳቁሶች (Pitch Decks)',
      'ለማህበራዊ ሚዲያ የሚሆኑ የቴምፕሌት ዝግጅቶች',
      'ለየት ያሉ የUI/UX ዲዛይኖች ለዌብሳይት እና አፕሊኬሽኖች'
    ]
  },
  {
    id: 'content-creation',
    title: 'Content Creation & Copywriting',
    titleAm: 'ይዘት ፈጠራ እና ፅሁፍ',
    category: 'Content',
    description: 'Captivate your target audience with premium studio-grade videos, digital photography, and psychological copywriting that converts readers into loyalty.',
    descriptionAm: 'የደንበኞችን ቀልብ በሚስቡ ከፍተኛ ጥራት ያላቸው ቪዲዮዎች፣ ዲጂታል ፎቶግራፊ እና አሳማኝ ይዘቶች አንባቢዎችን ወደ ቋሚ ደንበኛ ይለውጡ።',
    iconName: 'Camera',
    details: [
      'Cinematic Commercial Video Production for campaigns',
      'Professional Product & Corporate staff Photography',
      'Persuasive Copywriting and blog article writing',
      'Creative Social Media Reels and TikTok content calendars',
      'Multi-format interactive visual layouts'
    ],
    detailsAm: [
      'ለዲጂታል ዘመቻዎች የሚሆኑ ሲኒማቲክ የማስታወቂያ ቪዲዮዎች',
      'ፕሮፌሽናል የምርት እና የሰራተኞች ፎቶግራፊ',
      'አሳማኝ የሽያጭ ፅሁፎች እና የብሎግ መጣጥፎች',
      'አዳዲስ የማህበራዊ ሚዲያ ሪልስ (Reels) እና የቲክቶክ ይዘቶች',
      'የተለያዩ አሳታፊ የተጠቃሚ በይነገፅ ዲዛይኖች'
    ]
  },
  {
    id: 'seo',
    title: 'Search Engine Optimization (SEO)',
    titleAm: 'የፍለጋ ሞተር ማመቻቸት (SEO)',
    category: 'SEO',
    description: 'Secure dominance on page 1 of Google. Our technical, local, and content audits scale organic visitor search traffic exponentially.',
    descriptionAm: 'በጉግል የመጀመሪያ ገጽ ላይ የበላይነትን ያረጋግጡ። የእኛ የቴክኒክ፣ የይዘት እና የአካባቢ SEO ስራዎች የድርጅትዎን ተጠቃሚዎች በከፍተኛ ሁኔታ ይጨምራሉ።',
    iconName: 'Search',
    details: [
      'In-depth Keyword research and competitor market mapping',
      'Comprehensive On-page HTML & Metadata structure optimization',
      'Technical SEO (Speed, XML Sitemaps, Robots.txt, Mobile compatibility)',
      'Google Business Profile & Local Google Maps SEO ranking',
      'Backlink acquisition audits & SEO strategy planning'
    ],
    detailsAm: [
      'ጥልቅ የቁልፍ ቃላት (Keyword) ጥናት እና የተፎካካሪዎች ትንተና',
      'የይዘት እና የሜታዳታ (Metadata) አወቃቀር ማመቻቸት (On-page SEO)',
      'የቴክኒክ SEO (ፍጥነት፣ Sitemap፣ Robots.txt፣ ለሞባይል ምቹነት)',
      'የጎግል ቢዝነስ አካውንት (Google Business) እና የካርታ ደረጃን ማሳደግ',
      'ደህንነቱ የተጠበቀ የጀርባ አገናኞች (Backlinks) እና የስትራቴጂ እቅድ'
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'E-commerce platform for Awash Coffee',
    titleAm: 'የአዋሽ ቡና የኢ-ኮሜርስ ዌብሳይት',
    category: 'Website',
    description: 'A customized, high-luxury web storefront developed for Awash Coffee, featuring complete digital payments, roasting-grade filters, and swift delivery booking.',
    descriptionAm: 'ለአዋሽ ቡና የተሰራ ዘመናዊ የኢ-ኮሜርስ የሽያጭ ዌብሳይት፤ የዲጂታል ክፍያዎችን እና የትዕዛዝ አስተዳደርን ያካተተ።',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=700&q=80',
    client: 'Awash Premium Coffee Roasters',
    date: 'February 2024',
    challenge: 'The client faced friction in managing overseas retail accounts, lacking direct-to-consumer order tracking and reliable local payment integrations.',
    challengeAm: 'ደንበኛው ከወዲሁ የተጠቃሚዎችን የችርቻሮ ትዕዛዞች ለመከታተል እና የሀገር ውስጥ ክፍያዎችን በተሳለጠ ሁኔታ ለማስተናገድ ይቸገር ነበር።',
    solution: 'Designed and deployed a highly optimized React 19 application backed by a fast caching layer and complete integrated gateway systems.',
    solutionAm: 'አዳዲስ አሰራሮችን የያዘና ከሀገር ውስጥ የክፍያ አማራጮች ጋር የተገናኘ ዘመናዊ የReact መተግበሪያ ሰራንላቸው።',
    results: [
      '230% increase in monthly direct consumer orders within 60 days.',
      'Average load speed reduced to 1.1s worldwide.',
      'Integrated Chapa and Telebirr mobile systems for smooth processing.'
    ],
    resultsAm: [
      'በ60 ቀናት ውስጥ ወርሃዊ ቀጥተኛ የደንበኞች ትዕዛዝ በ230% አድጓል።',
      'አማካይ የገጽ መጫን ፍጥነት በዓለም ዙሪያ ወደ 1.1 ሰከንድ ወርዷል።',
      'የቻፓ (Chapa) እና የቴሌብር (Telebirr) የክፍያ ስርዓቶች ተካተዋል።'
    ]
  },
  {
    id: 'proj-2',
    title: 'Brand Identity Concept for EthioTech Hub',
    titleAm: 'የኢትዮቴክ ኸብ የምርት ስም መለያ ዲዛይን',
    category: 'Branding',
    description: 'A modern, dynamic design overhaul reflecting innovation, technology infrastructure, and digital startup ecosystems in East Africa.',
    descriptionAm: 'በምስራቅ አፍሪካ ያለውን የቴክኖሎጂ ስነ-ምህዳር እና ፈጠራን የሚያንፀባርቅ ዘመናዊ የምርት ስም መለያ (Brand Identity) ዲዛይን ስራ።',
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=700&q=80',
    client: 'EthioTech Incubator Hub',
    date: 'November 2023',
    challenge: 'EthioTech had a confusing, outdated visual presence that failed to attract top Venture Capital funds and high-caliber startups.',
    challengeAm: 'ኢትዮቴክ የቆየ እና ግልጽ ያልሆነ የምስል መለያ የነበረው በመሆኑ ከፍተኛ ባለሀብቶችን እና ጀማሪዎችን ለመሳብ ተቸግሮ ነበር።',
    solution: 'Engineered a modern branding framework, geometric logo vector layouts, specialized UI elements, and clean brand aesthetic rules.',
    solutionAm: 'አዲስ የጂኦሜትሪክ አርማ (Logo)፣ የአጻጻፍ ስልት እና የድርጅት ምስል መገለጫዎችን በማዘጋጀት አዲስ መልክ ሰጠናቸው።',
    results: [
      'Attracted over $1.5M in seed investments post-rebranding.',
      'Unanimous client and developer approval rating of 100%.',
      'Standardized branding asset packet delivered across all digital/print formats.'
    ],
    resultsAm: [
      'ከድጋሚ ብራንዲንግ በኋላ ከ1.5 ሚሊዮን ዶላር በላይ የዘር ኢንቨስትመንት ስቧል።',
      'በደንበኞች እና በባለሙያዎች ዘንድ 100% አድናቆትን አትርፏል።',
      'ደረጃቸውን የጠበቁ የዲጂታል እና የሕትመት ብራንዲንግ ፋይሎች ተዘጋጅተዋል።'
    ]
  },
  {
    id: 'proj-3',
    title: 'SEO Domination Campaign for Skylight Hotel Services',
    titleAm: 'የስካይላይት ሆቴል አገልግሎቶች የSEO ማሽን',
    category: 'SEO',
    description: 'Optimizing technical structural indices and localized targeting to secure competitive Page 1 positionings globally.',
    descriptionAm: 'ዓለም አቀፍ ተኪዎችን እና የአገር ውስጥ ተጠቃሚዎችን ለመሳብ የስካይላይት ሆቴል አገልግሎቶች የድረ-ገጽ SEO ማሻሻያ እና ደረጃ የማሳደግ ዘመቻ።',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=700&q=80',
    client: 'Addis Skylight Hospitality Group',
    date: 'August 2023',
    challenge: 'Poor indexing of search terms and extreme competition on global hotel aggregation apps limited organic search room reservations.',
    challengeAm: 'በፍለጋ ሞተሮች ላይ የድርጅቱ ደካማ መገኘት እና በዓለም አቀፍ የቦታ ማስያዣ አፕሊኬሽኖች ላይ ያለው ከፍተኛ ውድድር ኦርጋኒክ ደንበኞችን ቀንሶት ነበር።',
    solution: 'Re-invented the URL hierarchy, overhauled Google Business rankings, fixed slow technical indicators, and established authority blogs.',
    solutionAm: 'የአድራሻዎችን አወቃቀር ቀየርን፣ የጎግል ቢዝነስ ደረጃን አሻሻልን፣ ቴክኒካዊ ችግሮችን ፈታን፣ እንዲሁም ጠቃሚ ፅሁፎችን አዘጋጀን።',
    results: [
      'Featured on Page 1 of Google for top Addis hospitality queries.',
      '310% growth in secure organic search monthly traffic.',
      '55% drop in monthly digital ad spend costs.'
    ],
    resultsAm: [
      'አዲስ አበባ ላይ ለሚደረጉ ዋና ዋና የሆቴል ፍለጋዎች በጉግል የመጀመሪያ ገጽ ላይ ወጥቷል።',
      'ኦርጋኒክ ወርሃዊ ፍለጋዎችን በ310% አሳድገናል።',
      'ለማስታወቂያ የሚወጣውን ወርሃዊ ወጪ በ55% ቀንሰናል።'
    ]
  },
  {
    id: 'proj-4',
    title: 'Lead Generation Funnel for Noah Real Estate',
    titleAm: 'የኖህ ሪል እስቴት የደንበኛ ማፍሪያ ዘመቻ',
    category: 'Marketing',
    description: 'Multi-platform social media and hyper-targeted advertising funnel generating qualified prospective property buyers.',
    descriptionAm: 'ለኖህ ሪል እስቴት ብቃት ያላቸውን የቤት ገዥዎችን ያፈራ ባለብዙ-ቻናል የማህበራዊ ሚዲያ እና የማስታወቂያ ዘመቻ።',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=700&q=80',
    client: 'Noah Real Estate Developer PLC',
    date: 'January 2024',
    challenge: 'Traditional billboard marketing and unfocused social media posts yielded lots of low-quality repetitive comments but few actual hot sales leads.',
    challengeAm: 'የተለመዱ የማስታወቂያ ሰሌዳዎች እና ያነጣጠሩ ያልነበሩ የማህበራዊ ሚዲያ ፖስቶች በርካታ አስተያየቶችን ቢያመጡም እውነተኛ ገዢዎችን ግን አያመጡም ነበር።',
    solution: 'Designed structural interactive digital forms and ran optimized Facebook/Instagram lead capture target funnels with continuous A/B tracking.',
    solutionAm: 'አሳታፊ የቅፅ ሲስተሞች ዘረጋን፣ እንዲሁም በፌስቡክ እና ኢንስታግራም በቀጣይ የA/B ሙከራዎች የታገዙ ሽያጭ መር ማስታወቂያዎችን አሳለፍን።',
    results: [
      'Over 1,200 verified property purchase leads collected in 3 months.',
      'Sales conversion rate optimized by 4.5x compared to historical indices.',
      'Acquired buyer cost reduced by 40%.'
    ],
    resultsAm: [
      'በ3 ወራት ውስጥ ከ1,200 በላይ የተረጋገጡ የቤት ገዥዎችን መረጃ አሰባስበናል።',
      'የሽያጭ መቀየር መጠኑን በ4.5 እጥፍ አሳድገናል።',
      'የደንበኛ ማግኛ ወጪን በ40% ቀንሰናል።'
    ]
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Henok Siltawi',
    nameAm: 'ሄኖክ ሲልታዊ',
    role: 'Founder & Managing Director',
    roleAm: 'መስራች እና ዋና ስራ አስኪያጅ',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80',
    bio: 'Henok is a digital marketing visionary with over 8 years of agency experience across East Africa. He designs the high-level growth frameworks for our corporate partners.',
    bioAm: 'ሄኖክ በምስራቅ አፍሪካ ከ8 ዓመታት በላይ የኤጀንሲ ልምድ ያለው የዲጂታል ማርኬቲንግ አርቆ አሳቢ ባለሙያ ነው። ለኮርፖሬት ደንበኞቻችን የእድገት ስትራቴጂዎችን ይነድፋል።',
    socials: {
      linkedin: 'https://linkedin.com/',
      twitter: 'https://twitter.com/',
      facebook: 'https://facebook.com/'
    }
  },
  {
    id: 'team-2',
    name: 'Frewini Abera',
    nameAm: 'ፍሬዊኒ አበራ',
    role: 'Head of Creative Engineering',
    roleAm: 'የክሪኤቲቭ እና ዲዛይን ኃላፊ',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&q=80',
    bio: 'With a highly refined sense of modern minimalism, Frewini guides the visual branding and digital asset creation team to build masterpieces.',
    bioAm: 'ፍሬዊኒ ከዘመናዊ እይታዎች ጋር በተጣጣመ መልኩ የምስል መለያዎችን እና የፈጠራ ስራዎችን የሚመራ የቡድናችን የፈጠራ ኃላፊ ናት።',
    socials: {
      linkedin: 'https://linkedin.com/',
      instagram: 'https://instagram.com/'
    }
  },
  {
    id: 'team-3',
    name: 'Michael Getachew',
    nameAm: 'ሚካኤል ጌታቸው',
    role: 'Lead Full-Stack Web Architect',
    roleAm: 'ዋና የሶፍትዌር መሐንዲስ',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=400&q=80',
    bio: 'Michael is a senior systems developer specializing in server-side logic, React client architecture, and high-performance, fast-loading cloud deployments.',
    bioAm: 'ሚካኤል በReact፣ በፈጣን የዌብ አፕሊኬሽኖች ልማት እና በደመና (Cloud Services) ቴክኖሎጂዎች ላይ ያተኮረ ከፍተኛ የሶፍትዌር መሐንዲስ ነው።',
    socials: {
      linkedin: 'https://linkedin.com/',
      twitter: 'https://twitter.com/'
    }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Dawit Tekle',
    nameAm: 'ዳዊት ተክሌ',
    role: 'Marketing Director',
    roleAm: 'የማርኬቲንግ ዳይሬክተር',
    company: 'Awash Coffee Roasters',
    rating: 5,
    text: 'Siltawi helped us increase our online sales by 200%. Their engineering and strategic paid ads completely changed our commercial distribution model.',
    textAm: 'ሲልታዊ ወርሃዊ የኦንላይን ሽያጫችንን በ200% እንድንጨምር ረድቶናል። የእነሱ የዌብሳይት ልማት እና የማስታወቂያ ስትራቴጂ የኮርፖሬት ሽያጭ አቅማችንን ሙሉ በሙሉ ቀይሮታል።',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 'test-2',
    name: 'Kalkidan Alemu',
    nameAm: 'ቃልኪዳን አለሙ',
    role: 'Operations Lead',
    roleAm: 'የስራ ማስኬጃ ኃላፊ',
    company: 'EthioTech Hub',
    rating: 5,
    text: 'Their website design transformed our business. Standardizing our brand guidelines gave us immediate international trust and accelerated startup signups.',
    textAm: 'የእነሱ የዌብሳይት ዲዛይን እና የምርት ስም ማሻሻያ ስራ ንግዳችንን የቀየረ ነው። የምርት መገለጫዎቻችንን ደረጃ ማውጣታችን ወዲያውኑ ዓለም አቀፍ አመኔታን እንድናገኝ ረድቶናል።',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: 'What industries does Siltawi Digital Marketing specialize in?',
    questionAm: 'ሲልታዊ በየትኞቹ ዘርፎች ላይ ያተኩራል?',
    answer: 'We serve a diverse range of sectors, including startups, restaurants, hotels, small businesses, educational institutions, NGOs, healthcare, real estate, and e-commerce companies throughout East Africa.',
    answerAm: 'ጀማሪዎችን (Startups)፣ ምግብ ቤቶችን፣ ሆቴሎችን፣ አነስተኛ ንግዶችን፣ ትምህርት ቤቶችን፣ መንግስታዊ ያልሆኑ ድርጅቶችን (NGOs)፣ ሪል እስቴት እና የኢ-ኮሜርስ ድርጅቶችን ጨምሮ በርካታ ዘርፎችን እናገለግላለን።'
  },
  {
    question: 'How long does a typical website development project take?',
    questionAm: 'የዌብሳይት ልማት ፕሮጀክት ምን ያህል ጊዜ ይወስዳል?',
    answer: 'A standard custom website takes about 3 to 6 weeks, depending on requirements, page count, and systems complexity. Simple landing pages can be developed in 1 to 2 weeks.',
    answerAm: 'እንደ ፍላጎቶቹ፣ የገጽ ብዛት እና የቴክኖሎጂው ውስብስብነት መደበኛ ድረ-ገጽ ከ3 እስከ 6 ሳምንታት ይወስዳል። ቀላል ማረፊያ ገጾች (Landing Pages) ደግሞ በ1 ወይም 2 ሳምንታት ውስጥ ሊጠናቀቁ ይችላሉ።'
  },
  {
    question: 'How do you structure digital marketing budgets?',
    questionAm: 'የዲጂታል ማርኬቲንግ በጀት እንዴት ነው የሚዋቀረው?',
    answer: 'We offer flexible packages based on goals. We divide costs transparently: an agency management fee, and a direct advertising budget (e.g., Google or Meta ad spend) that fits your target ROI.',
    answerAm: 'እንደ ደንበኛው ግብ የተለዋዋጭ በጀት ጥቅሎችን እናቀርባለን። ወጪዎችን በግልፅ እናካፍላለን፡ የኤጀንሲ የአገልግሎት ክፍያ እና የተጠቃሚዎች ማስታወቂያ በጀት (ለምሳሌ ለፌስቡክ ወይም ጉግል በቀጥታ የሚከፈል በጀት)።'
  },
  {
    question: 'Can you write content and design templates in both English and Amharic?',
    questionAm: 'በእንግሊዝኛ እና በአማርኛ ቋንቋ ይዘቶችን ማዘጋጀት ትችላላችሁ?',
    answer: 'Yes, we have professional in-house copywriters and linguists who create culturally resonant, highly engaging content in both English and Amharic to maximize local market penetration.',
    answerAm: 'አዎ፣ የአገር ውስጥ ገበያን በሚገባ የሚረዳ፣ የአማርኛ እና የእንግሊዝኛ ቋንቋ ፕሮፌሽናል ፀሀፊዎች (Copywriters) አሉን። በአማርኛም ሆነ በእንግሊዝኛ አሳማኝ ኮፒዎችን እናዘጋጃለን።'
  },
  {
    question: 'Do you provide maintenance and security updates after launching a website?',
    questionAm: 'ዌብሳይቱ ከተጠናቀቀ በኋላ ጥገና እና የደህንነት ክትትል ታደርጋላችሁ?',
    answer: 'Absolutely. We offer complete post-launch support plans that include proactive security patches, page loading speed audits, content additions, and regular performance optimization.',
    answerAm: 'በእርግጠኝነት። የደህንነት ማሻሻያዎችን፣ የፍጥነት ኦዲቶችን፣ የይዘት ማስተካከያዎችን እና አጠቃላይ የአፈጻጸም ማመቻቸትን የሚያካትት የማያቋርጥ የቴክኒክ ድጋፍ ጥቅሎችን እናቀርባለን።'
  }
];

export const BLOGS: BlogPost[] = [
  {
    id: 'blog-1',
    title: '5 Crucial Facebook Ads Mistakes Ethiopian Startups Make',
    titleAm: 'በኢትዮጵያ ውስጥ ጀማሪዎች በፌስቡክ ማስታወቂያ ላይ የሚሰሯቸው 5 ስህተቶች',
    excerpt: 'Avoid draining your ad budget on useless impressions. Learn target filters and ROI-centered lead capturing parameters suited for the regional environment.',
    excerptAm: 'የማስታወቂያ በጀትዎን ያለ ጥቅም ከማባከን ይቆጠቡ። የአካባቢውን ገበያ ያገናዘቡ የደንበኛ ማግኛ እና የማስታወቂያ ማሻሻያ መንገዶችን ይረዱ።',
    content: 'Running Meta ads in East Africa demands tailored geographic and interest layers. Most setups fail by leaving interests purely global or ignoring Telebirr and mobile wallet checkout user processes. Focus on high-intent lead generation forms and continuous A/B caption tests to achieve commercial success.',
    contentAm: 'በምስራቅ አፍሪካ የሚደረጉ የሜታ (Meta) ማስታወቂያዎች ጂኦግራፊያዊ እና የአካባቢውን ነባራዊ ሁኔታ መሰረት ያደረጉ መሆን አለባቸው። አብዛኛዎቹ ማስታወቂያዎች የቴሌብር እና የሞባይል ክፍያ አማራጮችን ካለመጠቀም ወይም ሁሉን-አቀፍ ፍላጎቶችን ብቻ ዒላማ በማድረግ ይከሽፋሉ።',
    image: 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=600&q=80',
    date: 'June 18, 2026',
    readTime: '5 min read',
    category: 'Digital Marketing'
  },
  {
    id: 'blog-2',
    title: 'The Modern React 19 Shift: Faster Loading Speeds',
    titleAm: 'አዲሱ የReact 19 ለውጥ እና የዌብሳይት ፍጥነት',
    excerpt: 'Explore how asset preloading and structural resource optimization boosts user experience and Google SEO rankings exponentially.',
    excerptAm: 'የግብዓት ቅድመ-መጫን እና የአወቃቀር ማሻሻያዎች የተጠቃሚዎችን እርካታ እና የድረ-ገጽ የጉግል ደረጃን (SEO) እንዴት እንደሚያሳድጉ ይወቁ።',
    content: 'Google rewards speed. The modern React framework offers native asset streaming and custom preloading. By incorporating optimized bundle sizes, company profiles now score high visual markers, directly improving client conversions and trust indicators.',
    contentAm: 'ጉግል ፈጣን ድረ-ገጾችን ይሸልማል። አዲሱ የReact 19 ስሪት ተሰኪዎችን በማቃለል እና የድረ-ገጽ መጫኛ ፍጥነትን በማሳደግ በኩል ከፍተኛ አስተዋፅኦ አለው። ይህ ደግሞ በጉግል ላይ ፈጣን ደረጃ እንድናገኝ ያደርገናል።',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
    date: 'May 29, 2026',
    readTime: '4 min read',
    category: 'Web Development'
  }
];

export const TRANSLATIONS = {
  en: {
    brandName: 'Siltawi',
    brandSubtitle: 'Digital Marketing',
    home: 'Home',
    about: 'About',
    services: 'Services',
    portfolio: 'Portfolio',
    team: 'Team',
    testimonials: 'Testimonials',
    contact: 'Contact',
    getStarted: 'Get Started',
    heroTitle: 'Grow Your Business with',
    heroTitleHighlight: 'Digital Marketing Excellence',
    heroSubtitle: 'Elevate your online presence with East Africa\'s leading digital marketing and website development agency. We engineer custom digital funnels, beautiful React applications, and data-driven ad setups.',
    contactUs: 'Contact Us',
    watchWorks: 'Our Achievements',
    statsContracts: 'Projects Completed',
    statsClients: 'Active Clients',
    statsTeam: 'Team Members',
    statsSatisfaction: 'Client Satisfaction',
    whyChooseUs: 'Why Choose Us',
    ourMission: 'Our Mission',
    ourVision: 'Our Vision',
    timeline: 'Our Story & Timeline',
    coreValues: 'Our Core Values',
    servicesTitle: 'What We Do',
    servicesSubtitle: 'We deliver full-suite digital growth mechanisms crafted by digital marketing experts and production software engineers.',
    readMore: 'Read More',
    learnMore: 'Learn More',
    portfolioTitle: 'Our Masterpieces',
    portfolioSubtitle: 'A handpicked gallery of digital experiences, elite marketing results, and robust web solutions.',
    filterAll: 'All Works',
    filterWebsite: 'Websites',
    filterBranding: 'Branding',
    filterSEO: 'SEO',
    filterMarketing: 'Marketing',
    teamTitle: 'Meet The Visionaries',
    teamSubtitle: 'A diverse group of developers, digital strategists, photographers, and branding designers working in Addis Ababa.',
    testimonialTitle: 'Client Stories',
    testimonialSubtitle: 'We build relationships through consistent returns. See what our local and enterprise clients say.',
    contactTitle: 'Let\'s Scale Together',
    contactSubtitle: 'Ready to multiply your revenue? Send us a direct prompt and our directors will schedule a meeting.',
    faqTitle: 'Frequently Asked Questions',
    faqSubtitle: 'Got questions? We have clear answers regarding budget schedules, deliverables, timelines, and tools.',
    blogTitle: 'Digital Insights & News',
    blogSubtitle: 'Stay up-to-date with digital marketing, coding architecture, and branding strategies adapted to the Ethiopian market.',
    fullName: 'Full Name',
    emailAddress: 'Email Address',
    phoneNumber: 'Phone Number',
    subject: 'Subject',
    message: 'Your Message',
    submitting: 'Sending...',
    submitBtn: 'Send Message',
    newsletterTitle: 'Subscribe to Our Newsletter',
    newsletterSubtitle: 'Get monthly tips on scaling search traffic and digital sales.',
    newsletterInput: 'Your email address',
    newsletterBtn: 'Subscribe',
    newsletterSuccess: 'Thank you for subscribing!',
    formSuccess: 'Thank you! Your message has been sent successfully. Our team will contact you shortly.',
    quickLinks: 'Quick Links',
    privacyPolicy: 'Privacy Policy',
    allRightsReserved: 'All rights reserved.',
    backToTop: 'Back to Top',
    cookieConsent: 'We use cookies to ensure you get the best experience on our website.',
    cookieAccept: 'Accept Cookies',
    cookieDecline: 'Decline',
    chatWhatsApp: 'Chat on WhatsApp',
    callUs: 'Call Us Now',
    emailUs: 'Email Us',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    amharicPlaceholder: 'አማርኛ',
    englishPlaceholder: 'English',
    officeAddress: 'Office Address',
    officeAddressVal: '3rd Floor, Bole Atlas, Addis Ababa, Ethiopia',
    businessHours: 'Business Hours',
    businessHoursVal: 'Monday - Friday (8:30 AM - 5:30 PM), Sat (9:00 AM - 1:00 PM)',
    error404Title: '404 - Page Not Found',
    error404Sub: 'The digital node you are searching for is out of range.',
    backToHome: 'Back to Home'
  },
  am: {
    brandName: 'ሲልታዊ',
    brandSubtitle: 'ዲጂታል ማርኬቲንግ',
    home: 'ዋና ገጽ',
    about: 'ስለ እኛ',
    services: 'አገልግሎቶች',
    portfolio: 'ስራዎቻችን',
    team: 'ቡድናችን',
    testimonials: 'ምስክርነቶች',
    contact: 'ያግኙን',
    getStarted: 'ይጀምሩ',
    heroTitle: 'ንግድዎን ያሳድጉ በ',
    heroTitleHighlight: 'እጅግ ምርጥ ዲጂታል ማርኬቲንግ',
    heroSubtitle: 'በምስራቅ አፍሪካ መሪ በሆነው በሲልታዊ ዲጂታል ማርኬቲንግ እና ዌብሳይት ልማት ኤጀንሲ አማካኝነት የድርጅትዎን የኦንላይን ገጽታ ያሳድጉ። ደረጃቸውን የጠበቁ ሲስተሞችን እና ማስታወቂያዎችን እንሰራለን።',
    contactUs: 'ያግኙን',
    watchWorks: 'ስኬቶቻችን',
    statsContracts: 'የተጠናቀቁ ፕሮጀክቶች',
    statsClients: 'ንቁ ደንበኞች',
    statsTeam: 'የቡድን አባላት',
    statsSatisfaction: 'የደንበኞች እርካታ',
    whyChooseUs: 'ለምን እኛን ይመርጣሉ?',
    ourMission: 'ተልዕኮ',
    ourVision: 'ራዕይ',
    timeline: 'የእኛ ታሪክ እና ሂደት',
    coreValues: 'የእኛ እሴቶች',
    servicesTitle: 'የምንሰጣቸው አገልግሎቶች',
    servicesSubtitle: 'በዲጂታል ማርኬቲንግ ባለሙያዎች እና የሶፍትዌር መሐንዲሶች የተዘጋጁ ሁሉን-አቀፍ ንግድ ማሳደጊያ ዘዴዎችን እናቀርባለን።',
    readMore: 'የበለጠ ያንብቡ',
    learnMore: 'ያግኙ',
    portfolioTitle: 'አስደናቂ ስራዎቻችን',
    portfolioSubtitle: 'የዲጂታል ልምዶች፣ ማራኪ የምርት ስም ውጤቶች እና ዘመናዊ የዌብ መፍትሄዎች የተመረጠ ጋለሪ።',
    filterAll: 'အားလုံး',
    filterWebsite: 'ዌብሳይቶች',
    filterBranding: 'ብራንዲንግ',
    filterSEO: 'SEO',
    filterMarketing: 'ማርኬቲንግ',
    teamTitle: 'የቡድናችን ፈጣሪዎች',
    teamSubtitle: 'አዲስ አበባ ውስጥ የሚሰሩ የተመረጡ የሶፍትዌር አልሚዎች፣ ዲጂታል ስትራቴጂስቶች እና ዲዛይነሮች ስብስብ።',
    testimonialTitle: 'የደንበኞች ምስክርነት',
    testimonialSubtitle: 'ጥረቶቻችንን በደንበኞቻችን ውጤታማነት እንለካለን። ታዋቂ ደንበኞቻችን ስለእኛ የሚሉትን ይስሙ።',
    contactTitle: 'አብረን እናድግ',
    contactSubtitle: 'የድርጅትዎን ገቢ ለማሳደግ ተዘጋጅተዋል? መልዕክት ይላኩልን፤ የእቅድ ስብሰባ እናዘጋጃለን።',
    faqTitle: 'ተደጋግመው የሚጠየቁ ጥያቄዎች',
    faqSubtitle: 'ጥያቄዎች አሉዎት? ስለ በጀት፣ የአቅርቦት ጊዜያት እና የምንጠቀምባቸው ቴክኖሎጂዎች ግልጽ መልሶች አሉ።',
    blogTitle: 'አዲስ የዲጂታል እውቀቶች',
    blogSubtitle: 'የኢትዮጵያን ገበያ ያገናዘቡ የዲጂታል ማርኬቲንግ፣ የኮዲንግ እና የብራንዲንግ ስልቶችን በቀጣይነት ይረዱ።',
    fullName: 'ሙሉ ስም',
    emailAddress: 'ኢሜል አድራሻ',
    phoneNumber: 'ስልክ ቁጥር',
    subject: 'ጉዳዩ',
    message: 'የእርስዎ መልዕክት',
    submitting: 'በመላክ ላይ...',
    submitBtn: 'መልዕክት ላክ',
    newsletterTitle: 'ለጋዜጣችን ይመዝገቡ',
    newsletterSubtitle: 'የጉግል ደረጃን እና ሽያጮችን ስለማሳደግ ወርሃዊ ጠቃሚ ምክሮችን ያግኙ።',
    newsletterInput: 'የኢሜል አድራሻዎ',
    newsletterBtn: 'ይመዝገቡ',
    newsletterSuccess: 'ለጋዜጣችን ስለተመዘገቡ እናመሰግናለን!',
    formSuccess: 'እናመሰግናለን! መልዕክትዎ በተሳካ ሁኔታ ተልኳል። ቡድናችን በቅርቡ ያገኝዎታል።',
    quickLinks: 'ጠቃሚ አገናኞች',
    privacyPolicy: 'የግላዊነት ፖሊሲ',
    allRightsReserved: 'መብቱ በህግ የተጠበቀ ነው።',
    backToTop: 'ወደ ላይ ይመለሱ',
    cookieConsent: 'በድረ-ገጻችን ላይ የተሻለ ልምድ እንዲያገኙ ኩኪዎችን እንጠቀማለን።',
    cookieAccept: 'እስማማለሁ',
    cookieDecline: 'አልስማማም',
    chatWhatsApp: 'በዋትስአፕ ያግኙን',
    callUs: 'በስልክ ይደውሉ',
    emailUs: 'ኢሜል ይላኩ',
    darkMode: 'ጨለማ ገጽታ',
    lightMode: 'ብሩህ ገጽታ',
    amharicPlaceholder: 'አማርኛ',
    englishPlaceholder: 'English',
    officeAddress: 'የቢሮ አድራሻ',
    officeAddressVal: '3ኛ ፎቅ፣ ቦሌ አትላስ፣ አዲስ አበባ፣ ኢትዮጵያ',
    businessHours: 'የስራ ሰዓታት',
    businessHoursVal: 'ሰኞ - አርብ (ከጠዋቱ 2:30 እስከ ማታ 11:30)፣ ቅዳሜ (ከጠዋቱ 3:00 እስከ ቀኑ 7:00)',
    error404Title: '404 - ገጹ አልተገኘም',
    error404Sub: 'የፈለጉት የዌብ መረጃ በአሁኑ ጊዜ አልተገኘም ወይም ተሰርዟል።',
    backToHome: 'ወደ ዋና ገጽ ይመለሱ'
  }
};
