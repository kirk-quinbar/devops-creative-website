export interface ServiceItem {
  id: string;
  title: string;
  icon: string;
  badgeClass: 'badge-primary' | 'badge-secondary' | 'badge-tertiary';
  summary: string;
  deliverables: string[];
  chipLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ads',
    title: 'Facebook & Google Ads',
    icon: 'campaign',
    badgeClass: 'badge-secondary',
    summary:
      'Full-funnel paid media engineered for measurable ROAS across Meta (Facebook & Instagram) and Google Search, Shopping, and Performance Max.',
    deliverables: [
      'Campaign architecture & audience segmentation',
      'High-converting ad copy & creative testing',
      'Daily bid pacing, budget scaling & ROAS reporting',
      'Retargeting funnels that turn clicks into customers',
    ],
    chipLabel: 'Facebook & Google Ads',
  },
  {
    id: 'analytics',
    title: 'Google Analytics Setup',
    icon: 'monitoring',
    badgeClass: 'badge-primary',
    summary:
      'Clean, reliable measurement so every marketing dollar is accounted for—from first ad impression to final purchase or lead.',
    deliverables: [
      'Google Analytics 4 (GA4) & Google Tag Manager setup',
      'Custom conversion events, forms & e-commerce tracking',
      'Meta Pixel & Conversions API (CAPI) deduplication',
      'Executive Looker Studio dashboards for real-time clarity',
    ],
    chipLabel: 'Google Analytics (GA4)',
  },
  {
    id: 'websites',
    title: 'Website Creation',
    icon: 'web',
    badgeClass: 'badge-tertiary',
    summary:
      'Modern, blazing-fast React websites and landing pages designed with Material 3 precision and built to convert paid and organic traffic.',
    deliverables: [
      'Custom responsive React & TypeScript architecture',
      'Conversion-focused UX, speed & Core Web Vitals tuning',
      'Technical SEO, Open Graph & schema foundations',
      'Global CDN deployment on Firebase Hosting with SSL',
    ],
    chipLabel: 'Website Creation',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01 / AUDIT',
    title: 'Discovery & Growth Audit',
    desc: 'We review your current ad accounts, analytics health, and website conversion path to spot immediate wins.',
  },
  {
    step: '02 / TRACK',
    title: 'Precision GA4 Foundation',
    desc: 'Before scaling spend, we wire up clean GA4 events, Tag Manager, and ad pixels so every conversion is verified.',
  },
  {
    step: '03 / BUILD',
    title: 'Websites & Ad Creative',
    desc: 'We launch fast, modern landing experiences paired with thumb-stopping Meta and Google ad campaigns.',
  },
  {
    step: '04 / SCALE',
    title: 'Optimize & Compound',
    desc: 'Continuous A/B testing, weekly reporting, and data-backed budget allocation to lower CPA and grow revenue.',
  },
];
