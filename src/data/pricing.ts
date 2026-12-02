// Packages shown on the website WITHOUT prices (quotes are sent privately).
// Prices are private and live outside this public repo (project price sheet). Middle tier is always labelled "Most Popular".
export type Tier = { id: string; name: string; per?: string; bestFor: string; includes: string[]; recommended?: boolean; discuss?: boolean };
export type PriceSet = { id?: string; service: string; label: string; title?: string; tiers: Tier[]; note?: string };

export const pricing: PriceSet[] = [
  {
    id: 'ai-ads', service: 'ai-ads', label: 'AI Video Ads', title: 'AI Video Ads',
    tiers: [
      { id: 'starter', name: 'Starter', bestFor: 'For businesses that need one professional ad to promote a product or service.', includes: ['1 AI video ad', 'Up to 15 seconds (longer lengths available)', '1 creative concept', 'Up to 4 professionally generated scenes', 'Script polishing (you share the idea or script, we refine it)', 'Professional editing and sound design', 'Music and captions where suitable', '1 format of your choice (9:16, 1:1, 4:5 or 16:9)', '2 revision rounds', 'Full commercial usage rights and ownership'] },
      { id: 'growth', name: 'Growth', bestFor: 'For brands that want several ads to promote their products and try different advertising angles.', recommended: true, includes: ['3 unique AI video ads', 'Up to 20 seconds each', '3 different creative concepts or advertising angles', 'Script written by our team, or use your own', 'Your real product built in, using your product photos', 'Professional editing, sound design and music', 'Captions and a clear call to action', '1 or 2 formats of your choice per video (9:16, 1:1, 4:5 or 16:9)', '2 revision rounds per video', 'Full commercial usage rights and ownership'] },
      { id: 'pro', name: 'Pro', discuss: true, bestFor: 'For brands that need fully custom ad production.', includes: ['Custom number of ads and video lengths', 'Premium cinematic or UGC-style production', 'Full script development by our team, or your own script', 'Custom storytelling and storyboards', 'Multiple hooks and creative variations', 'Custom characters and voiceover language', 'Music and sound design', 'Custom number of revisions', 'Full commercial usage rights and ownership'] },
    ],
  },
  {
    id: 'static-ads', service: 'ai-ads', label: 'Static & Carousel Ads', title: 'Static & Carousel Ads',
    tiers: [
      { id: 'static-starter', name: 'Starter', bestFor: 'For brands that need ready-to-post image ads.', includes: ['3 static image ads (1 product or offer)', 'AI product visuals in any setting', 'Ad headline and short text on the image', '1 format of your choice (1:1, 4:5 or 9:16)', '2 revision rounds', 'Full commercial usage rights'] },
      { id: 'static-growth', name: 'Growth', bestFor: 'For brands that want variety for feed and stories.', recommended: true, includes: ['6 static image ads (up to 3 products or angles)', '1 carousel ad (up to 5 slides)', '2 formats per design', 'Ad headlines and text written by our team', '2 revision rounds', 'Full commercial usage rights'] },
      { id: 'static-pro', name: 'Pro', discuss: true, bestFor: 'For brands that need a full image campaign.', includes: ['Custom number of designs', 'Full campaign set across formats', 'Brand style kit for future ads', 'AI product photos for your store', 'Custom number of revisions'] },
    ],
  },
  {
    service: 'short-form-video-editing', label: 'Video Editing',
    tiers: [
      { id: 'starter', name: 'Starter', per: '/month', bestFor: 'For staying consistent, about 2 posts a week.', includes: ['8 edited short videos per month', 'Up to 60 seconds each', 'Dynamic captions', '1 hook version per video', 'Clean cuts, sound effects and colour correction', 'Formats for Reels, TikTok and Shorts', '2 revision rounds per video', 'Delivery in 2 to 3 days per batch'] },
      { id: 'growth', name: 'Growth', per: '/month', bestFor: 'For serious growth, about 4 posts a week.', recommended: true, includes: ['16 edited short videos per month', 'Up to 60 seconds each', 'Dynamic captions', '2 hook versions per video', 'B-roll, motion graphics and sound design', 'Formats for every platform', '3 revision rounds per video', 'Faster delivery: 1 to 2 days per batch'] },
      { id: 'pro', name: 'Pro', discuss: true, bestFor: 'For daily posting and brands on many platforms.', includes: ['30+ edited short videos per month', 'Custom video lengths', 'Multiple hooks for A/B testing', 'Full custom branding and animations', 'Thumbnail or cover for each video', 'Priority and rush delivery', 'Custom number of revisions'] },
    ],
    note: 'One-off edits are available by quote.',
  },
  {
    service: 'ai-automation', label: 'Automation',
    tiers: [
      { id: 'starter', name: 'Starter', bestFor: 'For small businesses that want instant replies to customers, 24/7.', includes: ['1 ready-made AI agent on your website, WhatsApp or Instagram', 'Answers common questions and customer support, any time', 'Captures leads (name, email and phone)', 'Trained on your business info and documents', 'Quick setup and tuning to your business', 'Short video guide on how it works'] },
      { id: 'growth', name: 'Growth', bestFor: 'For growing businesses that want leads, bookings and follow-ups on autopilot.', recommended: true, includes: ['Everything in Starter', 'Custom AI agent built around your process', 'Automatic appointment booking, synced to your calendar', 'New leads added to your CRM', 'Automatic email and SMS follow-ups', 'Connects 2 to 3 of your tools', 'Full onboarding for your team'] },
      { id: 'custom', name: 'Custom', discuss: true, bestFor: 'For any business, small or large, that needs a system built around how it works.', includes: ['Everything in Growth', 'Several AI agents working together', 'AI voice receptionist for incoming and outgoing calls', 'Custom dashboards and data workflows', 'Connects as many tools as you need', 'Planned around your business, with strategy and training'] },
    ],
    note: 'Setup is a one-time fee: 50% to start and 50% at launch. An optional monthly care plan covers monitoring, fixes, updates and priority support. Software, messaging and AI usage costs are paid by you directly on your own accounts, and we explain them before you start.',
  },
  {
    service: 'lead-generation', label: 'Lead Generation',
    tiers: [
      { id: 'starter', name: 'Starter', per: '/month', bestFor: 'Testing one channel', includes: ['1 platform (Meta or Google)', 'Campaign setup', 'Lead form', 'Monthly report'] },
      { id: 'growth', name: 'Growth', per: '/month', bestFor: 'Steady enquiries from Meta and Google', recommended: true, includes: ['Meta and Google', 'Lead forms and funnel', 'Lead tracking setup', 'Ongoing improvements', 'Report every 2 weeks'] },
      { id: 'scale', name: 'Scale', per: '/month', bestFor: 'Multiple services or locations', includes: ['Multiple campaigns and locations', 'Fresh ad creative plan', 'Weekly report', 'Monthly review call'] },
    ],
    note: 'Management fee only. Your ad budget is paid directly to Meta or Google.',
  },
  {
    service: 'website-development', label: 'Websites',
    tiers: [
      { id: 'landing-page', name: 'Landing Page', bestFor: 'One offer or ad campaign', includes: ['1 conversion-focused page', 'Mobile-first', 'Enquiry form', 'Speed and SEO basics'] },
      { id: 'business-website', name: 'Business Website', bestFor: 'Most service businesses', recommended: true, includes: ['Up to 6 pages', 'Clear service pages', 'Enquiry form', 'Speed and technical SEO', 'Google Analytics setup'] },
      { id: 'ecommerce-store', name: 'E-commerce Store', bestFor: 'Selling products online', includes: ['Store setup', 'Up to 30 products added', 'Payments and shipping setup', 'Mobile-first design', 'Speed and SEO basics'] },
    ],
  },
];
export const priceFor = (slug: string) => pricing.find((p) => p.service === slug)!;
export const pricesFor = (slug: string) => pricing.filter((p) => p.service === slug);
export const setId = (p: PriceSet) => p.id || p.service;
