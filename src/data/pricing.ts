// Packages shown on the website WITHOUT prices (quotes are sent privately).
// Prices are private and live outside this public repo (project price sheet). Middle tier is always labelled "Most Popular".
export type Tier = { id: string; name: string; per?: string; bestFor: string; includes: string[]; recommended?: boolean; discuss?: boolean };
export type PriceSet = { id?: string; service: string; label: string; title?: string; tiers: Tier[]; notes?: PriceNote[] };
export type PriceNote = { title: string; text?: string; items?: string[] };

export const pricing: PriceSet[] = [
  {
    "id": "ai-ads",
    "service": "ai-ads",
    "label": "AI Video Ads",
    "title": "AI Video Ads",
    "tiers": [
      {
        "id": "starter",
        "name": "Starter",
        "bestFor": "For businesses that need one professional video ad to promote a product or service.",
        "includes": [
          "1 AI video ad, up to 15 seconds",
          "1 creative concept",
          "Up to 4 professionally generated scenes",
          "Script polishing based on your supplied idea or script",
          "Professional editing and sound design",
          "Music and captions where suitable",
          "1 output format: 9:16, 1:1, 4:5 or 16:9",
          "2 revision rounds",
          "Commercial usage rights and final deliverable ownership, subject to the agreed project terms"
        ]
      },
      {
        "id": "growth",
        "name": "Growth",
        "bestFor": "For brands that want multiple ads and different creative angles to test.",
        "recommended": true,
        "includes": [
          "3 unique AI video ads, up to 20 seconds each",
          "3 different creative concepts or advertising angles",
          "Script development by our team, or use of your supplied scripts",
          "Integration of your real product using supplied product photos or references",
          "Professional editing, sound design and music",
          "Captions and a clear call to action",
          "1 or 2 output formats per video: 9:16, 1:1, 4:5 or 16:9",
          "2 revision rounds per video",
          "Commercial usage rights and final deliverable ownership, subject to the agreed project terms"
        ]
      },
      {
        "id": "pro",
        "name": "Pro",
        "bestFor": "For brands that need a more tailored advertising production.",
        "discuss": true,
        "includes": [
          "Custom number of ads and video lengths",
          "Premium cinematic or UGC-style production",
          "Script development by our team, or use of your supplied script",
          "Custom storytelling and storyboards",
          "Multiple hooks and creative variations",
          "Custom characters and voiceover language, where feasible",
          "Music and sound design",
          "Revision scope agreed before production",
          "Commercial usage rights and final deliverable ownership, subject to the agreed project terms"
        ]
      }
    ],
    "notes": [
      {
        "title": "Production notes",
        "text": "The client supplies accurate product images, brand assets and required information. Exact product appearance, AI character consistency and specific visual outcomes depend on the quality of references and technical feasibility. A revision adjusts the agreed concept; a new concept, new product or substantial change in direction may require a separate quote. Final formats, timeline and usage terms are confirmed in the quotation."
      }
    ]
  },
  {
    "id": "static-ads",
    "service": "ai-ads",
    "label": "Static & Carousel Ads",
    "title": "Static & Carousel Ads",
    "tiers": [
      {
        "id": "static-starter",
        "name": "Starter",
        "bestFor": "For brands that need a small set of ready-to-use image ads.",
        "includes": [
          "3 static image ads for 1 product or offer",
          "AI-generated product visuals in selected settings",
          "Ad headline and short text on each image",
          "1 output format: 1:1, 4:5 or 9:16",
          "2 revision rounds",
          "Commercial usage rights, subject to the agreed project terms"
        ]
      },
      {
        "id": "static-growth",
        "name": "Growth",
        "bestFor": "For brands that want a wider selection of creatives for feeds and stories.",
        "recommended": true,
        "includes": [
          "6 static image ads for up to 3 products or advertising angles",
          "1 carousel ad of up to 5 slides",
          "2 output formats per design",
          "Ad headlines and text written by our team",
          "2 revision rounds",
          "Commercial usage rights, subject to the agreed project terms"
        ]
      },
      {
        "id": "static-pro",
        "name": "Pro",
        "bestFor": "For brands that need a complete set of campaign visuals.",
        "discuss": true,
        "includes": [
          "Custom number of designs",
          "Campaign creative set across agreed formats",
          "Brand style guide for consistent future ads",
          "AI-generated product images for your store, where suitable",
          "Revision scope agreed before production"
        ]
      }
    ],
    "notes": [
      {
        "title": "Production notes",
        "text": "The client supplies accurate product images, brand assets and required information. Exact product appearance, AI character consistency and specific visual outcomes depend on the quality of references and technical feasibility. A revision adjusts the agreed concept; a new concept, new product or substantial change in direction may require a separate quote. Final formats, timeline and usage terms are confirmed in the quotation."
      }
    ]
  },
  {
    "service": "short-form-video-editing",
    "label": "Video Editing",
    "tiers": [
      {
        "id": "starter",
        "name": "Starter",
        "per": "/month",
        "bestFor": "For businesses publishing around 2 short videos per week.",
        "includes": [
          "8 edited short videos per month",
          "Up to 60 seconds each",
          "Dynamic captions",
          "1 hook version per video",
          "Clean cuts, sound effects and colour correction",
          "Formats suitable for Reels, TikTok and YouTube Shorts",
          "2 revision rounds per video",
          "Delivery in batches, with an estimated 2–3 working days per batch after all required footage and instructions are received"
        ]
      },
      {
        "id": "growth",
        "name": "Growth",
        "per": "/month",
        "bestFor": "For brands publishing around 4 short videos per week.",
        "recommended": true,
        "includes": [
          "16 edited short videos per month",
          "Up to 60 seconds each",
          "Dynamic captions",
          "2 hook versions per video",
          "B-roll, motion graphics and sound design where suitable",
          "Formats for agreed social platforms",
          "2 revision rounds per video",
          "Priority batch delivery, with an estimated 1–2 working days per batch after all required footage and instructions are received"
        ]
      },
      {
        "id": "pro",
        "name": "Pro",
        "bestFor": "For brands that need frequent short-form content across multiple platforms.",
        "discuss": true,
        "includes": [
          "30 or more edited short videos per month",
          "Custom video lengths",
          "Multiple hooks for testing",
          "Custom branding and animations",
          "Thumbnail or cover for each video",
          "Priority delivery, subject to the agreed schedule",
          "Revision allowance and monthly video quantity confirmed in the quotation"
        ]
      }
    ],
    "notes": [
      {
        "title": "Editing notes",
        "text": "The client supplies the raw footage, unless filming or content production is separately agreed. Delivery estimates begin once all required footage, assets and instructions are received. One-off video edits are available by quote. The monthly quantity, maximum length, batch schedule and revision allowance are confirmed before work begins."
      }
    ]
  },
  {
    "service": "ai-automation",
    "label": "Custom Automation",
    "title": "Custom AI Agent or Automation",
    "tiers": [
      {
        "id": "custom",
        "name": "Custom AI Automation",
        "bestFor": "Every business works differently. Tell us what you want to improve or automate, and we will scope a solution and provide a clear quote.",
        "includes": [
          "Custom workflows for tasks such as data entry, reports, invoices and emails",
          "AI agents for websites, WhatsApp or Instagram",
          "24/7 responses to common customer questions",
          "Lead capture and qualification questions",
          "Appointment booking synced with supported calendars",
          "New leads added to a CRM or agreed database",
          "Automated email, SMS or WhatsApp follow-ups, where supported",
          "AI voice receptionist for calls",
          "Multiple AI agents working together",
          "Custom dashboards and data workflows",
          "Connections to the tools your business already uses",
          "Team onboarding and training",
          "Optional monthly maintenance and support"
        ]
      }
    ],
    "notes": [
      {
        "title": "How projects work",
        "text": "We first confirm the workflow, platforms, integrations and expected outcome. The quotation specifies exactly what will be built, what access the client must provide, the delivery milestones and any third-party dependencies."
      },
      {
        "title": "Payment and ongoing costs",
        "text": "Setup is a one-time project fee, with 50% due to begin and 50% due at launch, unless the quotation states otherwise. Optional monthly maintenance covers the agreed monitoring, fixes, updates and support. Software subscriptions, messaging charges, AI usage and other third-party costs are paid by the client through their own accounts. These costs and dependencies are explained before the project starts."
      }
    ]
  },
  {
    "id": "ai-lead-engine",
    "service": "ai-automation",
    "label": "AI Lead Engine",
    "title": "AI Lead Engine",
    "tiers": [
      {
        "id": "ai-lead-engine",
        "name": "AI Lead Engine",
        "per": "/month",
        "bestFor": "For businesses that want a steady flow of leads, with every lead called back in minutes and booked in automatically.",
        "includes": [
          "Meta and/or Google ads setup and weekly management",
          "Lead form or simple quote page",
          "AI voice agent calls every new lead within minutes",
          "Qualifying questions and appointment booking",
          "Automatic follow-up calls and messages if there is no answer",
          "Appointment confirmations and reminders",
          "Every lead and call result saved to your CRM",
          "Monthly report: leads, calls and bookings"
        ]
      }
    ],
    "notes": [
      {
        "title": "Good to know",
        "text": "Ad spend is paid by the client directly to Meta or Google. Phone number, calling and AI usage costs are confirmed in the quotation. The AI only calls people who submitted the business's form or asked to be contacted. Lead and booking numbers are not guaranteed."
      }
    ]
  },
  {
    "service": "lead-generation",
    "label": "Lead Generation",
    "tiers": [
      {
        "id": "google-ads",
        "name": "Google Ads",
        "per": "/month",
        "bestFor": "Google Search advertising that helps businesses reach people actively searching for their products or services.",
        "includes": [
          "Keyword research",
          "Campaign strategy and setup",
          "Search ad creation",
          "Location and audience targeting, where supported by the campaign",
          "Conversion tracking setup, subject to website and platform access",
          "Campaign monitoring and optimization",
          "Monthly lead performance report"
        ]
      },
      {
        "id": "meta-ads",
        "name": "Meta Ads",
        "per": "/month",
        "bestFor": "Facebook and Instagram advertising to attract potential customers and generate enquiries.",
        "recommended": true,
        "includes": [
          "Campaign strategy and setup",
          "Audience research and targeting",
          "Ad campaign creation",
          "Lead form setup, where applicable",
          "Ad copy and creative direction",
          "Campaign monitoring and optimization",
          "Monthly lead performance report"
        ]
      },
      {
        "id": "meta-google-ads",
        "name": "Meta + Google Ads",
        "per": "/month",
        "bestFor": "A combined advertising strategy using Facebook, Instagram and Google to reach potential customers across multiple platforms.",
        "includes": [
          "Combined advertising strategy",
          "Meta Ads campaign setup",
          "Google Ads campaign setup",
          "Audience and keyword research",
          "Ad copy and creative direction",
          "Conversion and lead tracking, subject to access and technical requirements",
          "Cross-platform campaign monitoring and optimization",
          "Monthly lead performance report"
        ]
      }
    ],
    "notes": [
      {
        "title": "Lead generation scope and terms",
        "items": [
        "We run and manage your ad campaigns. You supply the images and videos.",
        "New ad creatives and landing pages are available separately through our other services.",
        "Ad spend is paid by you directly to Meta or Google. You own your ad accounts and leads.",
        "3-month start, then month to month.",
        "Results depend on budget, offer and market, so a set number of leads or sales is not guaranteed."
]
      }
    ]
  },
  {
    "service": "website-development",
    "label": "Websites",
    "tiers": [
      {
        "id": "landing-page",
        "name": "Landing Page",
        "bestFor": "Focused landing pages designed to turn campaign visitors into enquiries or customers.",
        "includes": [
          "Custom landing page design",
          "Responsive, mobile-friendly layout",
          "Conversion-focused page sections",
          "Contact forms and call-to-action buttons",
          "WhatsApp integration",
          "Basic on-page SEO",
          "Speed optimization"
        ]
      },
      {
        "id": "business-website",
        "name": "Business Website",
        "bestFor": "Professional websites that establish credibility and showcase your business online.",
        "recommended": true,
        "includes": [
          "Custom website design and development",
          "Agreed number of pages, confirmed in the quotation",
          "Core pages such as Home, About, Services and Contact, as required",
          "Mobile-responsive design",
          "Contact forms and WhatsApp integration",
          "Basic on-page SEO setup",
          "Speed optimization"
        ]
      },
      {
        "id": "ecommerce-website",
        "name": "E-commerce Website",
        "bestFor": "Online stores designed to showcase products and help businesses sell online.",
        "includes": [
          "Custom online store design and development",
          "Product and category pages, with agreed product limits",
          "Shopping cart and checkout",
          "Payment gateway integration, subject to provider availability and client eligibility",
          "Order management setup",
          "Mobile-responsive design",
          "Basic on-page SEO setup",
          "Store testing and launch"
        ]
      }
    ],
    "notes": [
      {
        "title": "Website project notes",
        "text": "The quotation confirms the page or product limits, platform, required integrations, content and images supplied by the client, delivery timeline, revision allowance and post-launch support. Domain, hosting, paid themes, premium plugins, payment gateway fees and other third-party costs are not included unless explicitly stated in the quotation. Ongoing maintenance is available separately where agreed."
      }
    ]
  }
];

export const generalTerms = ["Every project receives a written quotation defining deliverables, price, timeline and payment milestones before work begins.", "Work outside the agreed scope, including additional deliverables or major changes in direction, may require a separate quote.", "The client is responsible for providing accurate business information, required assets, approvals and platform access on time.", "Delivery timelines depend on receiving the required materials, access and feedback.", "Any usage rights, ownership transfer and third-party asset restrictions are confirmed in the project quotation.", "No advertising result, lead volume, sales figure or business outcome is guaranteed."];
export const priceFor = (slug: string) => pricing.find((p) => p.service === slug)!;
// Price sets for services shown on the site (hidden services keep their sets for later).
export const visiblePricing = (active: string[]) => pricing.filter((p) => active.includes(p.service));
export const pricesFor = (slug: string) => pricing.filter((p) => p.service === slug);
export const setId = (p: PriceSet) => p.id || p.service;
