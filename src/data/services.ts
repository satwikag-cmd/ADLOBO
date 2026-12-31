export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  shortLabel: string;
  tagline: string;
  plainExplanation: string;
  includedCapabilities: string[];
  howItWorks: string[];
  channels: string[];
  models: string[];
  outcomeMetric: {
    label: string;
    value: string;
    context: string;
  };
  flowSteps: [string, string, string];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'social-media',
    number: '01',
    name: 'Social Media Marketing',
    shortLabel: 'Social Media',
    tagline: 'Turn daily scroll into measurable brand demand & verified leads.',
    plainExplanation:
      'We run creative-first social campaigns that capture attention quickly and turn everyday scrollers into paying customers.',
    includedCapabilities: ['Paid Social Media Buying', 'Social Lead Generation', 'Creative & UGC Testing'],
    howItWorks: [
      'Rapid A/B creative testing across hooks, formats, and UGC videos',
      'Real-time paid social media buying & audience cohort segmentation',
      'Built-in lead capture forms & full-funnel retargeting to checkout',
    ],
    channels: ['Meta (IG & FB)', 'Paid Social'],
    models: ['CPM', 'CPC', 'CPL', 'ROAS'],
    outcomeMetric: {
      label: 'Avg. Blended ROAS',
      value: '3.8x',
      context: 'Across D2C & B2C social funnels',
    },
    flowSteps: ['Scroll-Stopping Creative', 'Precision Media Buying', 'Verified Leads & Sales'],
  },
  {
    id: 'search-advertising',
    number: '02',
    name: 'Search Advertising',
    shortLabel: 'Search Ads',
    tagline: 'Capture active buyer intent at the exact moment of search.',
    plainExplanation:
      'We place your brand at the top of search results when buyers are actively looking—pairing high-intent keywords with conversion-ready landing pages.',
    includedCapabilities: ['Search Media Buying', 'High-Intent LeadGen', 'Landing Page CRO'],
    howItWorks: [
      'Exact & phrase-match keyword architecture on Google Search',
      'Continuous negative keyword pruning to eliminate wasted spend',
      'Intent-matched landing pages with OTP-verified lead capture',
    ],
    channels: ['Google Search', 'Shopping Ads'],
    models: ['CPC', 'CPL', 'CPA', 'ROAS'],
    outcomeMetric: {
      label: 'Search Conversion Lift',
      value: '+42%',
      context: 'Via intent-matched landing pages',
    },
    flowSteps: ['High-Intent Keyword Bid', 'Ad-to-Page Relevance', 'CRM-Ready Lead / Sale'],
  },
  {
    id: 'mobile-advertising',
    number: '03',
    name: 'Mobile Advertising',
    shortLabel: 'Mobile Ads',
    tagline: 'Acquire high-LTV app users at global scale.',
    plainExplanation:
      'We help mobile apps acquire users who register, retain, and transact—combining programmatic in-app placements with clean MMP attribution.',
    includedCapabilities: ['In-App Media Buying', 'OEM & App Store Ads', 'MMP Attribution'],
    howItWorks: [
      'MMP-integrated tracking (AppsFlyer, Adjust, Branch) for clean attribution',
      'Programmatic in-app, OEM, and mobile DSP media buying',
      'Post-install event optimization (D1/D7 retention & in-app purchase)',
    ],
    channels: ['In-App DSPs', 'OEM Placements', 'App Store / Play', 'SDK Networks'],
    models: ['CPI', 'CPA', 'CPR', 'LTV'],
    outcomeMetric: {
      label: 'Verified Installs',
      value: '99.2%',
      context: 'Tracked via MMP & S2S attribution',
    },
    flowSteps: ['Programmatic App Reach', 'Clean MMP Attribution', 'High-LTV Retention'],
  },
  {
    id: 'affiliate-marketing',
    number: '04',
    name: 'Affiliate Marketing',
    shortLabel: 'Affiliate',
    tagline: 'Performance growth powered by vetted global publishers.',
    plainExplanation:
      'You pay when a verified outcome happens—a sale, qualified lead, or install—through our curated network of vetted publishers and creators.',
    includedCapabilities: ['Performance CPA / CPL', 'Vetted Publisher Network', 'S2S Postback Tracking'],
    howItWorks: [
      'Curated publisher onboarding with strict brand-safety & compliance rules',
      'S2S postback tracking for accurate, real-time conversion credit',
      'Dedicated affiliate managers optimizing offer payouts & partner mix',
    ],
    channels: ['Content & Review Sites', 'Coupon & Cashback', 'Media Buyers', 'Creators'],
    models: ['CPA', 'CPS', 'CPL', 'RevShare'],
    outcomeMetric: {
      label: 'Pay-For-Performance',
      value: '100%',
      context: 'Zero upfront media risk on CPA/CPS',
    },
    flowSteps: ['Vetted Publisher Match', 'S2S Postback Tracking', 'Verified Outcome Payout'],
  },
];

export interface DifferentiatorItem {
  id: string;
  number: string;
  tabLabel: string;
  headline: string;
  otherAgenciesTitle: string;
  otherAgenciesText: string;
  adloboTitle: string;
  adloboText: string;
  channelsPowered: string[];
  keyProof: {
    metric: string;
    label: string;
  };
}

export const DIFFERENTIATORS: DifferentiatorItem[] = [
  {
    id: 'media-buying',
    number: '01',
    tabLabel: 'Media Buying',
    headline: 'Right impression, right bid, zero wasted budget.',
    otherAgenciesTitle: 'Media Buying',
    otherAgenciesText: '',
    adloboTitle: 'What Media Buying Does',
    adloboText:
      'We plan, bid, and optimize ad placements in real time across Social, Search, and Mobile—reallocating budget toward converting audiences and pruning wasted spend daily.',
    channelsPowered: ['Social Media Marketing', 'Search Advertising', 'Mobile Advertising'],
    keyProof: {
      metric: '-34%',
      label: 'Wasted ad spend cut via placement-level bid pruning',
    },
  },
  {
    id: 'lead-generation',
    number: '02',
    tabLabel: 'Lead Generation',
    headline: 'Verified, high-intent prospects delivered to your CRM.',
    otherAgenciesTitle: 'Lead Generation',
    otherAgenciesText: '',
    adloboTitle: 'What Lead Generation Does',
    adloboText:
      'We build custom landing funnels, OTP/email verification, and instant CRM webhook delivery so your sales team connects directly with real, ready-to-talk prospects.',
    channelsPowered: ['Social Media Marketing', 'Search Advertising'],
    keyProof: {
      metric: '84%+',
      label: 'Lead qualification rate via OTP & intent verification',
    },
  },
  {
    id: 'performance-marketing',
    number: '03',
    tabLabel: 'Performance Marketing',
    headline: 'Every rupee tied to measurable customer acquisition.',
    otherAgenciesTitle: 'Performance Marketing',
    otherAgenciesText: '',
    adloboTitle: 'What Performance Marketing Does',
    adloboText:
      'Every campaign is governed by clear unit economics—optimizing toward target CPA, CPL, CPI, and ROAS with clean MMP and S2S attribution.',
    channelsPowered: ['Social Media Marketing', 'Search Advertising', 'Mobile Advertising'],
    keyProof: {
      metric: '3.8x',
      label: 'Average blended ROAS across scaled D2C & B2C funnels',
    },
  },
];

export const ECOSYSTEM_PARTNERS = [
  'Meta Ads',
  'Google Ads',
  'AppsFlyer',
  'Adjust',
  'Taboola',
  'Outbrain',
  'DV360',
  'Branch',
  'Singular',
];

export const VERTICALS = [
  {
    title: 'FinTech & BFSI',
    desc: 'High-intent credit, insurance, trading & banking customer acquisition with strict compliance.',
  },
  {
    title: 'E-Commerce & D2C',
    desc: 'Full-funnel ROAS scaling across social, search, and curated affiliate shopping networks.',
  },
  {
    title: 'Mobile Apps & Gaming',
    desc: 'MMP-verified CPI & post-install CPA growth focused on D7 retention and paying users.',
  },
  {
    title: 'SaaS & B2B',
    desc: 'Decision-maker lead generation, demo bookings, and multi-touch B2B acquisition funnels.',
  },
  {
    title: 'EdTech & Health',
    desc: 'Verified counselor-ready leads and course enrollments at predictable cost per acquisition.',
  },
];
