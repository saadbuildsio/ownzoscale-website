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
      { id: 'custom', name: 'Custom AI Automation', bestFor: 'Every business works differently. Tell us what you need and what you want to automate, and we build it around you and send a clear quote.', includes: ['Custom workflows for any task you want to automate (data entry, reports, invoices, emails and more)', 'AI agent on your website, WhatsApp or Instagram, answering 24/7', 'Lead capture and qualifying questions', 'Appointment booking synced to your calendar', 'New leads added to your CRM', 'Automatic email, SMS and WhatsApp follow-ups', 'AI voice receptionist for calls', 'Several AI agents working together', 'Custom dashboards and data workflows', 'Connects the tools you already use', 'Team onboarding and training', 'Optional monthly maintenance and support'] },
    ],
    note: 'Pick only what you need. Setup is a one-time fee: 50% to start and 50% at launch. Optional monthly maintenance covers monitoring, fixes, updates and priority support. Software, messaging and AI usage costs are paid by you directly on your own accounts, and we explain them before you start.',
  },
  {
    service: 'lead-generation', label: 'Lead Generation',
    tiers: [
      { id: 'google-ads', name: 'Google Ads', per: '/month', bestFor: 'For businesses that want leads from people already searching for their service.', includes: ['Google Search campaign setup and management', 'Keyword research for your service and area', 'Ad copy written by our team', 'Google lead form or your existing page', 'Conversion and lead tracking', 'Weekly improvements to cut wasted spend', 'Leads sent to your email or sheet', 'Monthly report in plain English'] },
      { id: 'meta-ads', name: 'Meta Ads', per: '/month', bestFor: 'For businesses that want a steady flow of leads from Facebook and Instagram.', recommended: true, includes: ['Facebook and Instagram campaign setup and management', 'Audience targeting for your ideal customers', 'Your videos and images turned into ads, with copy by our team', 'Instant lead forms with qualifying questions', 'Pixel and lead tracking setup', 'Ongoing testing of audiences and ad versions', 'Leads sent to your email or sheet', 'Report every 2 weeks'] },
      { id: 'meta-google-ads', name: 'Meta + Google Ads', per: '/month', bestFor: 'For businesses that want leads from both social media and search.', includes: ['Everything in Google Ads and Meta Ads', 'Retargeting people who visited but did not enquire', 'Budget shifted to the platform bringing cheaper leads', 'Full lead tracking across both platforms', 'Report every 2 weeks', 'Monthly review call'] },
    ],
    note: 'Lead generation only: you share your videos and images, we turn them into ads and run them. Need new ad creative or a landing page? Add it from our other services. Your ad budget is paid directly to Meta or Google, and you own your ad accounts and leads. Monthly after the first 3 months.',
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
