// Work page projects.
// kind: 'client' for real client work (with permission), 'concept' for work labelled as a concept,
// 'showcase' for work shown without a client or concept label (no client name, no results claimed).
// Add results only if they are real and verified.
export type Shot = { src: string; time: string; caption: string };
export type Project = {
  slug: string; title: string; service: string; kind: 'client' | 'concept' | 'showcase'; summary: string;
  goal: string; challenge: string; whatWeDid: string; delivered: string; results?: string;
  media?: { video: string; poster: string; shots: Shot[] };
  highlights?: string[];
  facts?: [string, string][];
};

// Each shot: [second in the video, short label]. The image file is /work/<slug>/shot-<second>.webp
const fmt = (sec: number) => `0:${String(Math.floor(sec)).padStart(2, '0')}`;
const media = (slug: string, list: [number, string][]) => ({
  video: `/work/${slug}/ad.mp4`,
  poster: `/work/${slug}/poster.webp`,
  shots: list.map(([sec, caption]) => ({ src: `/work/${slug}/shot-${sec}.webp`, time: fmt(sec), caption })),
});

export const projects: Project[] = [
  {
    slug: 'leather-handbag-ad',
    title: 'Leather Handbag Launch Ad',
    service: 'ai-ads',
    kind: 'showcase',
    summary: 'A calm, editorial 30-second ad that shows the craft, the details and the everyday style of a black leather bag.',
    goal: 'Introduce a new leather crossbody bag and make it feel premium and built to last, without the cost of a studio and location shoot.',
    challenge: 'Leather goods sell on detail. The ad had to show the stitching, the embossed logo and the inside of the bag, and still feel like a lifestyle film rather than a product catalogue.',
    whatWeDid: 'We planned a soft daylight look in cream and beige tones. The ad moves from close-ups of the logo and stitching to the bag being opened and packed, then to a model wearing it in the city, and ends on the gift box and a clean brand end card. Everything was edited to music with smooth, unhurried cuts.',
    delivered: 'A 30-second vertical ad (9:16) ready for Instagram Reels, TikTok and YouTube Shorts.',
    facts: [['Product', 'Leather crossbody bag'], ['Format', 'Vertical 9:16'], ['Length', '30 seconds'], ['Made for', 'Reels, TikTok, Shorts'], ['Style', 'Soft daylight, editorial']],
    media: media('leather-handbag-ad', [[1, 'Hero shot'], [3, 'Embossed logo'], [5, 'Opening the flap'], [7, 'On the model'], [9, 'Window light'], [11, 'Phone inside'], [13, 'Card slot'], [15, 'Strap detail'], [19, 'Flat lay'], [29.4, 'End card']]),
    highlights: ['Close-ups of the embossed logo and stitching to show quality', 'Real-life moments (packing a phone and cards) that show how practical the bag is', 'A soft, warm colour palette that keeps the whole ad feeling premium', 'A simple brand end card so the name stays in mind'],
  },
  {
    slug: 'gold-ring-ad',
    title: 'Gold Ring Jewellery Ad',
    service: 'ai-ads',
    kind: 'showcase',
    summary: 'An elegant 30-second jewellery ad that moves between the ring on the hand and macro shots of the stone.',
    goal: 'Present a gold cluster ring as a meaningful, special-moment piece and make the stone sparkle on a phone screen.',
    challenge: 'Jewellery is small, and sparkle is hard to capture. The ad needed close macro detail and a warm, human feel at the same time.',
    whatWeDid: 'We paired a model in a black blazer with a warm, neutral background so the gold stands out. The edit alternates between natural hand moments and macro shots of the stone and band, then closes on a dark end card with the line "Choose your forever".',
    delivered: 'A 30-second vertical ad (9:16) ready for Instagram Reels, TikTok and YouTube Shorts.',
    facts: [['Product', 'Gold cluster ring'], ['Format', 'Vertical 9:16'], ['Length', '30 seconds'], ['Made for', 'Reels, TikTok, Shorts'], ['Style', 'Warm, elegant, macro detail']],
    media: media('gold-ring-ad', [[1, 'Opening portrait'], [3, 'Hand to chin'], [5, 'Ring on the hand'], [7, 'Quiet moment'], [9, 'Natural smile'], [11, 'Macro of the stone'], [17, 'Against the blazer'], [21, 'Lifestyle portrait'], [25, 'Close-up on the finger'], [29.4, 'End card']]),
    highlights: ['Macro shots that make the stone sparkle on a small phone screen', 'A black blazer and neutral background so the gold stands out', 'Natural hand movements that make the ring feel personal, not staged', 'An emotional end line ("Choose your forever") for engagement and gift buyers'],
  },
  {
    slug: 'steel-watch-ad',
    title: 'Luxury Watch Product Ad',
    service: 'ai-ads',
    kind: 'showcase',
    summary: 'A bold, cinematic 30-second watch ad with dial close-ups, a glow-in-the-dark moment and on-wrist shots.',
    goal: 'Show a steel watch with an orange dial as a premium, everyday luxury piece and highlight its key features.',
    challenge: 'Watch buyers look closely. The ad had to show the dial texture, the bracelet, the night glow and how it looks on the wrist, all in 30 seconds.',
    whatWeDid: 'We set the watch on dark volcanic rock for contrast, then moved through macro shots of the dial and bracelet. A dark scene shows the glowing hands and markers. The ad then cuts to on-wrist shots and a desk presentation with the box, and ends on a clean product end card.',
    delivered: 'A 30-second vertical ad (9:16) ready for Instagram Reels, TikTok and YouTube Shorts.',
    facts: [['Product', 'Steel automatic watch'], ['Format', 'Vertical 9:16'], ['Length', '30 seconds'], ['Made for', 'Reels, TikTok, Shorts'], ['Style', 'Dark, cinematic, high contrast']],
    media: media('steel-watch-ad', [[1, 'Hero shot'], [3, 'Dial macro'], [5, 'Clasp detail'], [7, 'Side profile'], [11, 'Textured dial'], [15, 'Crown detail'], [19, 'Glow in the dark'], [21, 'On the wrist'], [25, 'Desk scene'], [29.4, 'End card']]),
    highlights: ['Dark volcanic rock that makes the orange dial pop', 'Macro shots of the dial, clasp and crown for buyers who look closely', 'A glow-in-the-dark scene that shows a key feature without words', 'On-wrist and desk shots that show the watch in everyday life'],
  },
];
