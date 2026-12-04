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
      { id: 'google-ads', name: 'Google Ads', per: '/month', bestFor: 'Google Search advertising to connect businesses with people actively searching for their services.', includes: ['Keyword research', 'Campaign strategy and setup', 'Search ad creation', 'Location and audience targeting', 'Conversion tracking setup', 'Campaign monitoring and optimization', 'Lead performance reporting'] },
      { id: 'meta-ads', name: 'Meta Ads', per: '/month', bestFor: 'Facebook and Instagram advertising to attract potential customers and generate qualified leads.', recommended: true, includes: ['Campaign strategy and setup', 'Audience research and targeting', 'Ad campaign creation', 'Lead form setup', 'Ad copy and creative direction', 'Campaign monitoring and optimization', 'Lead performance reporting'] },
      { id: 'meta-google-ads', name: 'Meta + Google Ads', per: '/month', bestFor: 'A combined advertising strategy using Facebook, Instagram and Google to reach potential customers across multiple platforms.', includes: ['Combined advertising strategy', 'Meta Ads campaign setup', 'Google Ads campaign setup', 'Audience and keyword research', 'Ad copy and creative direction', 'Conversion and lead tracking', 'Cross-platform campaign optimization', 'Monthly performance reporting'] },
    ],
    note: 'Lead generation only: you share your videos and images, we turn them into ads and run them. Need new ad creative or a landing page? Add it from our other services. Your ad budget is paid directly to Meta or Google, and you own your ad accounts and leads. Monthly after the first 3 months.',
  },
  {
    service: 'website-development', label: 'Websites',
    tiers: [
      { id: 'landing-page', name: 'Landing Page', bestFor: 'High-converting landing pages designed to turn visitors into leads or customers.', includes: ['Custom landing page design', 'Responsive mobile-friendly layout', 'Conversion-focused sections', 'Contact forms and CTA buttons', 'WhatsApp integration', 'Basic on-page SEO', 'Speed optimization'] },
      { id: 'business-website', name: 'Business Website', bestFor: 'Professional websites that establish credibility and showcase your business online.', recommended: true, includes: ['Custom website design', 'Up to agreed number of pages', 'Home, About, Services, Contact pages', 'Mobile-responsive design', 'Contact forms and WhatsApp integration', 'Basic SEO setup', 'Speed optimization'] },
      { id: 'ecommerce-website', name: 'E-commerce Website', bestFor: 'Online stores designed to showcase products and help businesses sell online.', includes: ['Custom online store design', 'Product and category pages', 'Shopping cart and checkout', 'Payment gateway integration', 'Order management setup', 'Mobile-responsive design', 'Basic SEO setup', 'Store testing and launch'] },
    ],
  },
];
export const priceFor = (slug: string) => pricing.find((p) => p.service === slug)!;
export const pricesFor = (slug: string) => pricing.filter((p) => p.service === slug);
export const setId = (p: PriceSet) => p.id || p.service;
