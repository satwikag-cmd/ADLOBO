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
      'We run creative-first social campaigns with built-in paid social media buying and lead generation—capturing attention in 3 seconds and converting followers into paying customers.',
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
      'We put your brand at the top of search results when prospects are actively ready to buy—combining high-intent keyword bidding with conversion-focused lead generation funnels.',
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
      'We help mobile apps grow beyond vanity installs—combining programmatic in-app media buying with strict anti-fraud to acquire users who register, retain, and transact.',
    includedCapabilities: ['In-App Media Buying', 'OEM & App Store Ads', 'MMP Anti-Fraud'],
    howItWorks: [
      'MMP-integrated tracking (AppsFlyer, Adjust, Branch) for clean attribution',
      'Programmatic in-app, OEM, and mobile DSP media buying',
      'Post-install event optimization (D1/D7 retention & in-app purchase)',
    ],
    channels: ['In-App DSPs', 'OEM Placements', 'App Store / Play', 'SDK Networks'],
    models: ['CPI', 'CPA', 'CPR', 'LTV'],
    outcomeMetric: {
      label: 'Fraud-Free Traffic',
      value: '99.2%',
      context: 'Verified via MMP & S2S anti-fraud',
    },
    flowSteps: ['Programmatic App Reach', 'Clean MMP Attribution', 'High-LTV Retention'],
  },
  {
    id: 'affiliate-marketing',
    number: '04',
    name: 'Affiliate Marketing',
    shortLabel: 'Affiliate',
    tagline: 'Risk-free performance growth powered by vetted global publishers.',
    plainExplanation:
      'You only pay when a verified outcome happens—a sale, qualified lead, or install. We connect your brand to our curated network of top publishers, content sites, and creators.',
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
    headline: 'Media Buying isn’t a separate service. It’s the engine inside every channel.',
    otherAgenciesTitle: 'How Other Websites Position It',
    otherAgenciesText:
      'Sold as a disconnected, black-box add-on with hidden markups—separating ad bidding from creative and conversion strategy.',
    adloboTitle: 'The Adlobo Model',
    adloboText:
      'Real-time programmatic & biddable media buying is embedded directly into our Social, Search, and Mobile campaigns—optimizing every rupee at the placement level.',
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
    headline: 'LeadGen isn’t a cold list. It’s engineered into your Social & Search funnels.',
    otherAgenciesTitle: 'How Other Websites Position It',
    otherAgenciesText:
      'Packaged as a standalone "buy leads" service that delivers unverified clicks, duplicate contacts, or low-intent form fills.',
    adloboTitle: 'The Adlobo Model',
    adloboText:
      'We build custom landing funnels, OTP/email verification, and instant CRM webhook sync directly inside your Social and Search campaigns so your sales team only talks to real buyers.',
    channelsPowered: ['Social Media Marketing', 'Search Advertising', 'Affiliate Marketing'],
    keyProof: {
      metric: '84%+',
      label: 'Lead qualification rate via OTP & intent verification',
    },
  },
  {
    id: 'performance-marketing',
    number: '03',
    tabLabel: 'Performance Marketing',
    headline: 'Performance Marketing isn’t a buzzword. It’s our operating standard.',
    otherAgenciesTitle: 'How Other Websites Position It',
    otherAgenciesText:
      'Used as a generic label for boosting posts or running basic ads with vanity metrics like impressions and raw clicks.',
    adloboTitle: 'The Adlobo Model',
    adloboText:
      'Every campaign—whether Social, Search, Mobile, or Affiliate—is governed by unit economics: target CPA, blended ROAS, D7 retention, and verified revenue.',
    channelsPowered: ['All 4 Core Channels'],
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
