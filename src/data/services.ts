// The five services, in the approved order. Used by the menu, footer, cards and forms.
export const services = [
  {
    slug: 'ai-ads',
    name: 'AI Ads & Creative Production',
    short: 'Professional ads without the cost of a film shoot.',
    icon: 'ads',
    subs: ['AI Product Commercials', 'AI UGC-Style Video Ads', 'Cinematic Brand Commercials', 'AI Product Photography'],
  },
  {
    slug: 'short-form-video-editing',
    name: 'Short-Form Video Editing',
    short: 'Your raw footage, turned into videos people watch.',
    icon: 'edit',
    subs: ['Reels, TikToks & YouTube Shorts', 'Raw Footage to Polished Videos', 'Captions, Subtitles & Motion Graphics', 'Smooth Transitions & Sound Design', 'AI-Assisted Editing & Enhancements', 'Platform-Optimized Formats'],
  },
  {
    slug: 'ai-automation',
    name: 'AI Automation & Agents',
    short: 'Reply, qualify and book leads, any time of day.',
    icon: 'auto',
    subs: ['AI Receptionists', 'WhatsApp & Website AI Assistants', 'Lead Qualification & Booking', 'CRM & Workflow Automation', 'Custom AI Automations'],
  },
  {
    slug: 'lead-generation',
    name: 'Lead Generation',
    short: 'Meta and Google campaigns built for enquiries.',
    icon: 'lead',
    subs: ['Meta Ads Lead Campaigns', 'Google Search Ads', 'Local Business Lead Generation', 'Lead Forms & Funnels', 'Lead Tracking & Simple Reports'],
  },
  {
    slug: 'website-development',
    name: 'Website Development & Landing Pages',
    short: 'Fast, clear sites that get people to contact you.',
    icon: 'web',
    subs: ['Business Websites', 'Landing Pages & Funnels', 'E-commerce Stores', 'Speed & Technical SEO'],
  },
];

// Three groups shown on the homepage, Services page and menu (2026-12-17).
// The five service pages above stay, each group links into them.
export const serviceGroups = [
  {
    id: 'creative', num: '01', name: 'Ads & Creative Production', icon: 'ads', cta: 'Explore Creative Services',
    slugs: ['ai-ads', 'short-form-video-editing'],
    items: [
      { label: 'AI Video Ads & Commercials', slug: 'ai-ads' },
      { label: 'Short-Form Video Editing (Reels, TikToks & Shorts)', slug: 'short-form-video-editing' },
      { label: 'AI UGC-Style Video Ads', slug: 'ai-ads' },
      { label: 'Cinematic Brand & Product Videos', slug: 'ai-ads' },
    ],
  },
  {
    id: 'web', num: '02', name: 'Websites & Digital Experiences', icon: 'web', cta: 'Explore Web Services',
    slugs: ['website-development'],
    items: [
      { label: 'Business Website Development', slug: 'website-development' },
      { label: 'Landing Pages & Funnels', slug: 'website-development' },
      { label: 'E-commerce Websites', slug: 'website-development' },
    ],
  },
  {
    id: 'growth', num: '03', name: 'Lead Generation & AI Automation', icon: 'lead', cta: 'Explore Growth Services',
    slugs: ['lead-generation', 'ai-automation'],
    items: [
      { label: 'Meta & Google Lead Generation', slug: 'lead-generation' },
      { label: 'AI Agents & Assistants', slug: 'ai-automation' },
      { label: 'Business Process Automation', slug: 'ai-automation' },
    ],
  },
];
