export interface ServiceItem {
  id: string;
  number: string;
  name: string;
  shortLabel: string;
  tagline: string;
  plainExplanation: string;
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
    tagline: 'Turn daily scroll into measurable brand demand.',
    plainExplanation:
      'We build and run creative-first social campaigns that capture attention in the first 3 seconds, warm up your audience, and convert followers into paying customers.',
    howItWorks: [
      'Rapid A/B creative testing across hooks, formats, and UGC videos',
      'Full-funnel retargeting from awareness to direct checkout',
      'Audience cohort segmentation to eliminate ad fatigue',
    ],
    channels: ['Meta (IG & FB)', 'LinkedIn', 'YouTube Shorts', 'TikTok'],
    models: ['CPM', 'CPC', 'CPA', 'ROAS'],
    outcomeMetric: {
      label: 'Avg. Blended ROAS',
      value: '3.8x',
      context: 'Across D2C & B2C social funnels',
    },
    flowSteps: ['Scroll-Stopping Creative', 'Intent Retargeting', 'Direct Conversion'],
  },
    {
    id: 'search-advertising',
    number: '06',
    name: 'Search Advertising',
    shortLabel: 'Search Ads',
    tagline: 'Capture active buyer intent at the exact moment of search.',
    plainExplanation:
      'We put your brand at the top of search results when prospects are actively looking for what you sell—using high-intent keyword bidding, negative keyword pruning, and dedicated landing pages.',
    howItWorks: [
      'High-intent exact & phrase-match keyword architecture on Google & Bing',
      'Continuous negative keyword pruning to eliminate irrelevant clicks',
      'Ad-to-landing-page message match to maximize Quality Score & lower CPC',
    ],
    channels: ['Google Search', 'Microsoft Bing', 'Shopping Ads', 'YouTube Search'],
    models: ['CPC', 'CPA', 'ROAS'],
    outcomeMetric: {
      label: 'Search Conversion Lift',
      value: '+42%',
      context: 'Via intent-matched landing pages',
    },
    flowSteps: ['High-Intent Keyword Bid', 'Ad-to-Page Relevance', 'Direct Conversion'],
  },
  {
    id: 'media-buying',
    number: '02',
    name: 'Media Buying',
    shortLabel: 'Media Buying',
    tagline: 'Right impression, right bid, zero wasted budget.',
    plainExplanation:
      'Instead of guessing where to spend, we buy ad placements programmatically across search, native, and display—adjusting bids in real time so every rupee works harder.',
    howItWorks: [
      'Cross-channel bid optimization across Search, Native & Programmatic DSPs',
      'Placement-level whitelisting & real-time spend reallocation',
      'Transparent pacing with daily unit-economics reporting',
    ],
    channels: ['Google Ads', 'DV360', 'Taboola', 'Outbrain', 'MGID'],
    models: ['RTB', 'CPC', 'CPA', 'ROAS'],
    outcomeMetric: {
      label: 'Wasted Spend Cut',
      value: '-34%',
      context: 'Via placement-level bid pruning',
    },
    flowSteps: ['Predictive Bid Strategy', 'Omnichannel Placement', 'Yield Optimization'],
  },
  {
    id: 'mobile-advertising',
    number: '03',
    name: 'Mobile Advertising',
    shortLabel: 'Mobile Ads',
    tagline: 'Acquire high-LTV app users at global scale.',
    plainExplanation:
      'We help mobile apps grow beyond vanity installs—targeting users who actually open, register, and transact inside your app, backed by strict anti-fraud protection.',
    howItWorks: [
      'MMP-integrated tracking (AppsFlyer, Adjust, Branch) for clean attribution',
      'In-app, OEM, and programmatic mobile inventory activation',
      'Post-install event optimization (D1/D7 retention & in-app purchase)',
    ],
    channels: ['In-App DSPs', 'OEM Placements', 'App Store / Play', 'SDK Networks'],
    models: ['CPI', 'CPA', 'CPR', 'LTV'],
    outcomeMetric: {
      label: 'Fraud-Free Traffic',
      value: '99.2%',
      context: 'Verified via MMP & S2S anti-fraud',
    },
    flowSteps: ['Targeted App Discovery', 'Clean MMP Attribution', 'High-LTV Retention'],
  },
  {
    id: 'lead-generation',
    number: '04',
    name: 'Lead Generation',
    shortLabel: 'LeadGen',
    tagline: 'Verified, high-intent prospects delivered to your CRM.',
    plainExplanation:
      'No cold lists or junk clicks. We design custom landing funnels and qualification steps so your sales team receives real, verified buyers ready to talk.',
    howItWorks: [
      'High-converting custom landing pages & multi-step intent forms',
      'OTP / email validation and real-time webhook delivery to your CRM',
      'Continuous CPL & SQL-rate optimization based on sales feedback',
    ],
    channels: ['Search Intent', 'LinkedIn Lead Forms', 'Native Funnels', 'Meta Lead Ads'],
    models: ['CPL', 'SQL', 'Fixed-Cap'],
    outcomeMetric: {
      label: 'Lead Qualification Rate',
      value: '84%+',
      context: 'OTP & intent-verified prospect flow',
    },
    flowSteps: ['Intent Capture Funnel', 'Real-Time Verification', 'Instant CRM Sync'],
  },
  {
    id: 'affiliate-marketing',
    number: '05',
    name: 'Affiliate Marketing',
    shortLabel: 'Affiliate',
    tagline: 'Risk-free growth powered by vetted global publishers.',
    plainExplanation:
      'You only pay when a real result happens—a sale, signup, or install. We connect your brand to our curated network of top publishers, content sites, and creators.',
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

export const ECOSYSTEM_PARTNERS = [
  'Meta Ads',
  'Google Ads',
  'AppsFlyer',
  'Adjust',
  'Taboola',
  'Outbrain',
  'Display & Video 360',
  'TikTok For Business',
  'LinkedIn Marketing',
  'Voluum',
  'Branch',
  'MGID',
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
    desc: 'Decision-maker lead generation, demo bookings, and multi-touch LinkedIn + Search funnels.',
  },
  {
    title: 'EdTech & Health',
    desc: 'Verified counselor-ready leads and course enrollments at predictable cost per acquisition.',
  },
];
