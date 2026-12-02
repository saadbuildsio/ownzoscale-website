// Packages shown on the website WITHOUT prices (quotes are sent privately).
// `price` is kept for internal reference only and is never rendered. Middle tier is always labelled "Most Popular".
export type Tier = { id: string; name: string; price: string; per?: string; bestFor: string; includes: string[]; recommended?: boolean; discuss?: boolean };
export type PriceSet = { id?: string; service: string; label: string; title?: string; tiers: Tier[]; note?: string };

export const pricing: PriceSet[] = [
  {
    id: 'ai-ads', service: 'ai-ads', label: 'AI Video Ads', title: 'AI Video Ads',
    tiers: [
      { id: 'starter', name: 'Starter', price: 'from $149', bestFor: 'For businesses that need one professional ad to promote a product or service.', includes: ['1 AI video ad', 'Up to 15 seconds (longer lengths available)', '1 creative concept', 'Up to 4 professionally generated scenes', 'Script polishing (you share the idea or script, we refine it)', 'Professional editing and sound design', 'Music and captions where suitable', '1 format of your choice (9:16, 1:1, 4:5 or 16:9)', '2 revision rounds', 'Full commercial usage rights and ownership'] },
      { id: 'growth', name: 'Growth', price: 'from $349', bestFor: 'For brands that want several ads to promote their products and try different advertising angles.', recommended: true, includes: ['3 unique AI video ads', 'Up to 20 seconds each', '3 different creative concepts or advertising angles', 'Script written by our team, or use your own', 'Your real product built in, using your product photos', 'Professional editing, sound design and music', 'Captions and a clear call to action', '1 or 2 formats of your choice per video (9:16, 1:1, 4:5 or 16:9)', '2 revision rounds per video', 'Full commercial usage rights and ownership'] },
      { id: 'pro', name: 'Pro', price: 'custom', discuss: true, bestFor: 'For brands that need fully custom ad production.', includes: ['Custom number of ads and video lengths', 'Premium cinematic or UGC-style production', 'Full script development by our team, or your own script', 'Custom storytelling and storyboards', 'Multiple hooks and creative variations', 'Custom characters and voiceover language', 'Music and sound design', 'Custom number of revisions', 'Full commercial usage rights and ownership'] },
    ],
  },
  {
    id: 'static-ads', service: 'ai-ads', label: 'Static & Carousel Ads', title: 'Static & Carousel Ads',
    tiers: [
      { id: 'static-starter', name: 'Starter', price: 'from $59', bestFor: 'For brands that need ready-to-post image ads.', includes: ['3 static image ads (1 product or offer)', 'AI product visuals in any setting', 'Ad headline and short text on the image', '1 format of your choice (1:1, 4:5 or 9:16)', '2 revision rounds', 'Full commercial usage rights'] },
      { id: 'static-growth', name: 'Growth', price: 'from $149', bestFor: 'For brands that want variety for feed and stories.', recommended: true, includes: ['6 static image ads (up to 3 products or angles)', '1 carousel ad (up to 5 slides)', '2 formats per design', 'Ad headlines and text written by our team', '2 revision rounds', 'Full commercial usage rights'] },
      { id: 'static-pro', name: 'Pro', price: 'custom', discuss: true, bestFor: 'For brands that need a full image campaign.', includes: ['Custom number of designs', 'Full campaign set across formats', 'Brand style kit for future ads', 'AI product photos for your store', 'Custom number of revisions'] },
    ],
  },
  {
    service: 'short-form-video-editing', label: 'Video Editing',
    tiers: [
      { id: 'starter', name: 'Starter', price: 'from $149', per: '/month', bestFor: 'For staying consistent, about 2 posts a week.', includes: ['8 edited short videos per month', 'Up to 60 seconds each', 'Dynamic captions', '1 hook version per video', 'Clean cuts, sound effects and colour correction', 'Formats for Reels, TikTok and Shorts', '2 revision rounds per video', 'Delivery in 2 to 3 days per batch'] },
      { id: 'growth', name: 'Growth', price: 'from $279', per: '/month', bestFor: 'For serious growth, about 4 posts a week.', recommended: true, includes: ['16 edited short videos per month', 'Up to 60 seconds each', 'Dynamic captions', '2 hook versions per video', 'B-roll, motion graphics and sound design', 'Formats for every platform', '3 revision rounds per video', 'Faster delivery: 1 to 2 days per batch'] },
      { id: 'pro', name: 'Pro', price: 'custom', discuss: true, bestFor: 'For daily posting and brands on many platforms.', includes: ['30+ edited short videos per month', 'Custom video lengths', 'Multiple hooks for A/B testing', 'Full custom branding and animations', 'Thumbnail or cover for each video', 'Priority and rush delivery', 'Custom number of revisions'] },
    ],
    note: 'One-off edits are available by quote.',
  },
  {
    service: 'ai-automation', label: 'Automation',
    tiers: [
      { id: 'ai-assistant', name: 'AI Assistant', price: '$750', bestFor: 'Answering common questions automatically', includes: ['WhatsApp or website assistant', 'Trained on your business info', 'Captures name and contact details', 'Sends leads to your email or sheet', 'Hands over to a person when needed'] },
      { id: 'lead-booking-system', name: 'Lead & Booking System', price: '$1,800', bestFor: 'Businesses that book appointments or calls', recommended: true, includes: ['Everything in AI Assistant', 'Asks qualifying questions', 'Books into your calendar', 'Adds leads to your CRM', 'Reminder messages'] },
      { id: 'custom-automation', name: 'Custom Automation', price: 'Custom quote', bestFor: 'Unique processes and bigger systems', includes: ['Process mapping', 'Multi-step workflows', 'Connects your existing tools', 'AI receptionist (calls) if needed', 'Testing and handover'] },
    ],
    note: 'Setup prices are one-time. Monthly software or messaging costs (if any) are paid by you directly, and we explain them before you start.',
  },
  {
    service: 'lead-generation', label: 'Lead Generation',
    tiers: [
      { id: 'starter', name: 'Starter', price: '$500', per: '/month', bestFor: 'Testing one channel', includes: ['1 platform (Meta or Google)', 'Campaign setup', 'Lead form', 'Monthly report'] },
      { id: 'growth', name: 'Growth', price: '$1,000', per: '/month', bestFor: 'Steady enquiries from Meta and Google', recommended: true, includes: ['Meta and Google', 'Lead forms and funnel', 'Lead tracking setup', 'Ongoing improvements', 'Report every 2 weeks'] },
      { id: 'scale', name: 'Scale', price: '$1,800', per: '/month', bestFor: 'Multiple services or locations', includes: ['Multiple campaigns and locations', 'Fresh ad creative plan', 'Weekly report', 'Monthly review call'] },
    ],
    note: 'Management fee only. Your ad budget is paid directly to Meta or Google.',
  },
  {
    service: 'website-development', label: 'Websites',
    tiers: [
      { id: 'landing-page', name: 'Landing Page', price: '$600', bestFor: 'One offer or ad campaign', includes: ['1 conversion-focused page', 'Mobile-first', 'Enquiry form', 'Speed and SEO basics'] },
      { id: 'business-website', name: 'Business Website', price: '$1,500', bestFor: 'Most service businesses', recommended: true, includes: ['Up to 6 pages', 'Clear service pages', 'Enquiry form', 'Speed and technical SEO', 'Google Analytics setup'] },
      { id: 'ecommerce-store', name: 'E-commerce Store', price: '$3,000', bestFor: 'Selling products online', includes: ['Store setup', 'Up to 30 products added', 'Payments and shipping setup', 'Mobile-first design', 'Speed and SEO basics'] },
    ],
  },
];
export const priceFor = (slug: string) => pricing.find((p) => p.service === slug)!;
export const pricesFor = (slug: string) => pricing.filter((p) => p.service === slug);
export const setId = (p: PriceSet) => p.id || p.service;
