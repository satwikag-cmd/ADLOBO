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
    tagline: 'Turn daily scrolling into real brand demand.',
    plainExplanation:
      'We create and manage social campaigns that capture attention quickly and turn everyday scrollers into paying customers.',
    includedCapabilities: ['Creative Strategy', 'Paid Social Campaigns', 'Audience Targeting'],
    howItWorks: [
      'Creative testing across video, carousel, and story formats',
      'Smart audience targeting across Meta, Instagram, and social feeds',
      'Clear tracking from first click to final purchase or lead',
    ],
    channels: ['Meta (IG & FB)', 'Paid Social'],
    models: ['CPM', 'CPC', 'CPL', 'ROAS'],
    outcomeMetric: {
      label: 'Campaign Focus',
      value: 'Social Growth',
      context: 'Across D2C & B2C social channels',
    },
    flowSteps: ['Engaging Creative', 'Smart Targeting', 'Real Customers'],
  },
  {
    id: 'search-advertising',
    number: '02',
    name: 'Search Advertising',
    shortLabel: 'Search Ads',
    tagline: 'Reach customers at the exact moment they search.',
    plainExplanation:
      'We put your brand at the top of search results when people are actively looking for what you offer.',
    includedCapabilities: ['Keyword Strategy', 'Search Campaigns', 'Landing Page Flow'],
    howItWorks: [
      'Targeted keyword campaigns on Google Search',
      'Continuous optimization to focus budget on high-converting terms',
      'Clear landing pages built to convert visitors into leads or sales',
    ],
    channels: ['Google Search', 'Shopping Ads'],
    models: ['CPC', 'CPL', 'CPA', 'ROAS'],
    outcomeMetric: {
      label: 'Campaign Focus',
      value: 'High Intent',
      context: 'Capturing active buyer searches',
    },
    flowSteps: ['Targeted Keywords', 'Relevant Ads', 'Leads & Sales'],
  },
  {
    id: 'mobile-advertising',
    number: '03',
    name: 'Mobile Advertising',
    shortLabel: 'Mobile Ads',
    tagline: 'Grow your mobile app with active, loyal users.',
    plainExplanation:
      'We help mobile apps reach the right people—focusing on users who download, sign up, and stay engaged.',
    includedCapabilities: ['In-App Campaigns', 'App Store Ads', 'Performance Tracking'],
    howItWorks: [
      'Clean tracking setup to measure installs and in-app actions',
      'Targeted placements across mobile apps and app stores',
      'Ongoing optimization for active, long-term app users',
    ],
    channels: ['In-App Placements', 'App Store / Play', 'Mobile Networks'],
    models: ['CPI', 'CPA', 'CPR', 'LTV'],
    outcomeMetric: {
      label: 'Campaign Focus',
      value: 'App Growth',
      context: 'Focused on active user retention',
    },
    flowSteps: ['Mobile Reach', 'Clean Tracking', 'Active Users'],
  },
  {
    id: 'affiliate-marketing',
    number: '04',
    name: 'Affiliate Marketing',
    shortLabel: 'Affiliate',
    tagline: 'Performance-based growth through trusted partners.',
    plainExplanation:
      'You pay when real results happen—a sale, lead, or app install—powered by our network of vetted publishers and creators.',
    includedCapabilities: ['Outcome Pricing', 'Trusted Publishers', 'Clear Tracking'],
    howItWorks: [
      'Careful partner onboarding with brand-safety standards',
      'Accurate real-time tracking for every conversion',
      'Dedicated team managing partner relationships and growth',
    ],
    channels: ['Content Sites', 'Publishers', 'Media Partners', 'Creators'],
    models: ['CPA', 'CPS', 'CPL', 'RevShare'],
    outcomeMetric: {
      label: 'Campaign Focus',
      value: 'Pay Per Result',
      context: 'Aligned directly with real outcomes',
    },
    flowSteps: ['Trusted Partners', 'Clear Tracking', 'Verified Results'],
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
