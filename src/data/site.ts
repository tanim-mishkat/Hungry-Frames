// One mobile number takes both WhatsApp messages and calls.
export const contact = {
  whatsapp: { label: '07305 769100', number: '447305769100' },
  phone: { label: '07305 769100', number: '+447305769100' },
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const messages = {
  general: 'Hello Hungry Frames, I would like to know more about the monthly package.',
  pricing: 'Hello Hungry Frames, could you send me pricing for the monthly package?',
};

// Raise this when a film, poster or photo changes under the same name: /clips/ is cached for a week.
const mediaVersion = 9;
export const mediaUrl = (path: string) => `/${path}?v=${mediaVersion}`;

export interface Clip {
  file: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}

const clip = (file: string, width: number, height: number, alt: string, caption = ''): Clip => ({
  file, width, height, alt, caption,
});

// Films cut by scripts/cut.mjs. Each moment and each dish appears once on the page.
export const hero = {
  // One poster shows at a time, so both carry the same description.
  wide: clip('hero-wide', 1920, 1080, 'Dishes being cooked, plated and finished by hand'),
  tall: clip('hero-tall', 1080, 1920, 'Dishes being cooked, plated and finished by hand'),
};

export interface WorkClip extends Clip {
  title: string;
  duration: string;
  fullWidth: number;
  fullHeight: number;
}

const workClip = (
  file: string, width: number, height: number, fullWidth: number, fullHeight: number,
  title: string, duration: string, alt: string,
): WorkClip => ({
  ...clip(file, width, height, alt), title, duration, fullWidth, fullHeight,
});

export const work: WorkClip[] = [
  workClip('chilli-prawns', 720, 900, 720, 900, 'Chilli prawns and bao', '0:35', 'Coriander over glazed prawns in a teal bowl'),
  workClip('grill', 720, 1280, 540, 960, 'From grill to table', '0:41', 'Flames over the grill and steak being served'),
  workClip('gold-dumplings', 720, 900, 576, 720, 'Gold dumplings', '0:26', 'Black dumplings dusted with gold in white spoons'),
  workClip('dim-sum', 864, 1080, 960, 540, 'Dining room to kitchen', '1:11', 'A bamboo steamer opened on a selection of dim sum'),
  workClip('frosting', 576, 720, 768, 432, 'Cinnamon rolls and coffee', '1:21', 'A tray of cinnamon rolls coming out of the oven'),
  workClip('torch', 720, 900, 576, 720, 'At the pass', '0:22', 'A chef finishing vine tomatoes with a torch'),
  workClip('valentine-table', 720, 900, 540, 960, 'A Valentine’s dinner', '0:33', 'A plated lamb shank and two glasses raised at dinner'),
  workClip('cherry-lift', 432, 768, 432, 768, 'Cherry cake', '0:16', 'A gold spoon lifting a cherry from a glossy cake'),
  workClip('seasonal-cakes', 720, 900, 540, 960, 'Seasonal cakes', '0:20', 'Blueberry cheesecake and a red velvet cake'),
  workClip('heart-cakes', 576, 720, 432, 540, 'Heart cakes', '0:15', 'A heart-shaped cake beside decorated desserts'),
];

export const diningRoom = clip('dining-room', 1920, 1080, 'A restaurant dining room under warm pendant lights');
export const contactFilm = clip('bao', 1080, 1350, 'Bao in a bamboo basket with steam drifting around it');

// Behind the steps of "How a month works". Decorative, so no alt text. All but the first are stock (D-49).
export const stepFilms = ['step-visit', 'step-film', 'step-deliver', 'step-post'].map((file) => clip(file, 1920, 1080, ''));

export interface Photo {
  file: string;
  width: number;
  alt: string;
}

// Frames from moments that are not used as films. Every photo is 4:5.
export const photos: Photo[] = [
  { file: 'smoke', width: 864, alt: 'Smoke rolling off a golden cocktail in a margarita glass' },
  { file: 'dumplings', width: 960, alt: 'Four pink dumplings in a bamboo steamer on red rose petals' },
  { file: 'wings', width: 720, alt: 'Glazed chicken wings with red chilli and a dark drizzle' },
  { file: 'latte', width: 576, alt: 'Milk being poured into a latte' },
  { file: 'salmon', width: 720, alt: 'Crisp salmon with vine tomatoes, broccoli and lime' },
  { file: 'glasses', width: 960, alt: 'Two tall glasses of a deep red drink raised together' },
  { file: 'cocoa', width: 864, alt: 'Chocolate sauce piped over a cocoa-dusted dessert' },
  { file: 'salt', width: 720, alt: 'A gloved hand scattering salt over a hot pan' },
  { file: 'wine', width: 720, alt: 'Red wine being poured into a glass' },
  { file: 'scallops', width: 720, alt: 'Tweezers placing a red flower on seared scallops with micro herbs' },
  { file: 'burgers', width: 720, alt: 'Two small burgers in lettuce, held with bamboo picks' },
  { file: 'espresso', width: 576, alt: 'Freshly ground coffee falling into an espresso basket' },
  { file: 'beef', width: 720, alt: 'Glazed beef with red and green peppers' },
  { file: 'flowers', width: 720, alt: 'A plate of bright leaves and edible flowers being served' },
];

// Page copy, shared by every version of the page. Owner-approved wording: do not change it per version.
export const copy = {
  workTitle: 'Work',
  workIntro: 'Ten films from our restaurant shoots.',
  workHint: 'Tap a preview to watch the full film.',
  packageTitle: 'The monthly package',
  packageTerms: ['One visit to your restaurant', '10 videos', '10 photos', 'Social media management', 'Meta ads in your 20-mile radius'],
  pricing: 'Message us for pricing',
  monthTitle: 'How a month works',
  steps: ['We visit', 'We film', 'We deliver', 'We post'],
  monthNote: 'Then we do it again next month.',
  whyTitle: 'Only restaurants, cafes and hospitality.',
  whyText: 'Nothing else. Every visit, every film and every photo is about food and the places that serve it.',
  contactTitle: 'Plan your first shoot.',
  contactText: 'Tell us about your restaurant and we’ll walk you through the monthly package.',
  footerLine: 'Food video and photos for London restaurants',
};
