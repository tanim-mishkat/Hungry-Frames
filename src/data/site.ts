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
const mediaVersion = 4;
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
  wide: clip('hero-wide', 1920, 1080, 'Dishes being cooked, plated and served in a restaurant'),
  tall: clip('hero-tall', 1080, 1920, 'Dishes being cooked, plated and served in a restaurant'),
};

export const work: Clip[] = [
  clip('grill', 720, 1280, 'Salt falling on steaks, flames over skewers, sauce poured over steak, lamb chops, and a steak being cut', 'Steak and lamb, from the grill to the plate'),
  clip('cocktails', 720, 1280, 'A smoke-filled cloche lifted off a red cocktail, a row of cocktails, and a martini being poured', 'Cocktails, smoked and poured'),
  clip('dim-sum', 864, 1080, 'A bamboo steamer set down and opened on bright dim sum', 'Dim sum from the steamer'),
  clip('cherry-lift', 720, 1280, 'A gold spoon lifting a glossy red cherry from a cake', 'Cherry cake by the spoon'),
  clip('chilli-prawns', 1080, 1350, 'Coriander placed on glazed chilli prawns, then the prawns served in a teal bowl', 'Chilli prawns with fresh coriander'),
  clip('gold-dumplings', 720, 900, 'Gold dust settling on a black dumpling in a white spoon, then a row of them', 'Black dumplings, dusted with gold'),
  clip('frosting', 576, 720, 'Cinnamon rolls glazing in the oven, a tray pulled out, then frosting smoothed on', 'Cinnamon rolls, baked and frosted'),
  clip('torch', 720, 900, "A chef's torch blistering vine tomatoes on a plated steak", 'Vine tomatoes, finished with a torch'),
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
  { file: 'hearts', width: 576, alt: 'A purple beaded cake topped with hearts' },
  { file: 'wine', width: 720, alt: 'Red wine being poured into a glass' },
  { file: 'scallops', width: 720, alt: 'Tweezers placing a red flower on seared scallops with micro herbs' },
  { file: 'burgers', width: 720, alt: 'Two small burgers in lettuce, held with bamboo picks' },
  { file: 'espresso', width: 576, alt: 'Freshly ground coffee falling into an espresso basket' },
  { file: 'beef', width: 720, alt: 'Glazed beef with red and green peppers' },
  { file: 'blueberry', width: 960, alt: 'Glossy blue pearls covering a blueberry cheesecake' },
  { file: 'flowers', width: 720, alt: 'A plate of bright leaves and edible flowers being served' },
];

// Page copy, shared by every version of the page. Owner-approved wording: do not change it per version.
export const copy = {
  workTitle: 'Work',
  workIntro: 'Short films for restaurant social media. We filmed every one.',
  packageTitle: 'The monthly package',
  packageTerms: ['One visit to your restaurant', '10 videos', '10 photos', 'Social media management', 'Meta ads in your 20-mile radius'],
  pricing: 'Message us for pricing',
  monthTitle: 'How a month works',
  steps: ['We visit', 'We film', 'We deliver', 'We post'],
  monthNote: 'Then we do it again next month.',
  whyTitle: 'Only restaurants, cafes and hospitality.',
  whyText: 'Nothing else. Every visit, every film and every photo is about food and the places that serve it.',
  contactTitle: 'Start with one shoot.',
  contactText: `Message us on WhatsApp or call. One number for both: ${contact.phone.label}.`,
  footerLine: 'Food video and photos for London restaurants',
};
