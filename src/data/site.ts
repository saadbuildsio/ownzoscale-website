// Business details used across the whole site. Change them here once.
export const site = {
  name: 'OwnzoScale',
  url: 'https://ownzoscale.com',
  tagline: 'We build what your business actually needs.',
  email: 'ownzoscale@gmail.com', // temporary until a domain email is set up
  whatsappNumber: '923110020911',
  whatsappMessage:
    "Hi OwnzoScale, I found you through your website. I'd like to discuss a project for my business. Here's what I need: ",
  location: 'Working with businesses worldwide, fully online',
  // Paste the Google Analytics 4 ID (looks like G-XXXXXXXXXX) here. Empty = analytics off.
  gaId: '',
  // Social links: add the full URL to show the icon in the footer. Empty = hidden.
  social: { linkedin: '', instagram: '', facebook: '', tiktok: '', youtube: '' },
};

export const whatsappLink = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(site.whatsappMessage)}`;

export const nav = [
  { label: 'Work', href: '/work' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
];

// Answers still to be confirmed by Saad. Shown on the site as written here; change them in one place.
export const terms = {
  replyTime: 'within 1 business day',
  payment: 'Projects: 50% upfront and 50% on delivery. Monthly plans: paid at the start of each month.',
  cancellation: 'Yes. Monthly plans can be cancelled with 30 days’ notice.',
};
