// All services, in the approved order. Used by the menu, footer, cards and forms.
// hidden: kept in the code but not shown on the site for now (Saad, 2026-12-25: focus on 3 services first).
export const services: { slug: string; name: string; short: string; icon: string; subs: string[]; hidden?: boolean }[] = [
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
    subs: ['AI Receptionists', 'WhatsApp & Website AI Assistants', 'Lead Qualification & Booking', 'CRM & Workflow Automation', 'Custom AI Automations', 'AI Lead Engine: ads + AI call-back'],
  },
  {
    slug: 'lead-generation',
    hidden: true,
    name: 'Lead Generation',
    short: 'Meta and Google campaigns built for enquiries.',
    icon: 'lead',
    subs: ['Meta Ads Lead Campaigns', 'Google Search Ads', 'Local Business Lead Generation', 'Lead Forms & Funnels', 'Lead Tracking & Simple Reports'],
  },
  {
    slug: 'website-development',
    hidden: true,
    name: 'Website Development & Landing Pages',
    short: 'Fast, clear sites that get people to contact you.',
    icon: 'web',
    subs: ['Business Websites', 'Landing Pages & Funnels', 'E-commerce Stores', 'Speed & Technical SEO'],
  },
];

// The services shown on the site right now.
export const activeServices = services.filter((s) => !s.hidden);
