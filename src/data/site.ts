// One mobile number takes both WhatsApp messages and calls.
export const contact = {
  whatsapp: { number: '447305769100' },
  phone: { label: '07305 769100', number: '+447305769100' },
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const messages = {
  general: 'Hello Hungry Frames, I would like to know more about the monthly package.',
  pricing: 'Hello Hungry Frames, could you send me pricing for the monthly package?',
};

export interface Clip {
  file: string;
  width: number;
  height: number;
  alt: string;
}

const clip = (file: string, width: number, height: number, alt: string): Clip => ({ file, width, height, alt });

// Browsers keep films for a week (vercel.json). Raise the number whenever a file in public/clips changes.
const clipsVersion = 2;
export const clipUrl = (path: string) => `/clips/${path}?v=${clipsVersion}`;

// Films cut by scripts/cut.mjs. Each moment and each dish appears once on the page.
export const hero = {
  // One poster shows at a time, so both carry the same description.
  wide: clip('hero-wide', 1920, 1080, 'Dishes and drinks being cooked, plated and served in a restaurant'),
  tall: clip('hero-tall', 1080, 1920, 'Dishes and drinks being cooked, plated and served in a restaurant'),
};

// What the hero is showing. until: seconds into the film; follows the parts in scripts/cut.mjs.
export interface Shot { until: number; label: string }
export const shots: Record<'wide' | 'tall', Shot[]> = {
  wide: [
    { until: 1.54, label: 'Flames from the wok' },
    { until: 2.88, label: 'Vegetables, straight to the plate' },
    { until: 4.8, label: 'Sauce, piped by hand' },
    { until: 5.96, label: 'A cocktail under smoke' },
    { until: 7.42, label: 'Warm sauce over chocolate' },
  ],
  tall: [
    { until: 2.9, label: 'Pink dumplings on rose petals' },
    { until: 6.03, label: 'Two glasses, raised' },
    { until: 8.8, label: 'Lamb shank, still steaming' },
  ],
};

// The portfolio, in catalogue order: the first film is HF 001.
export interface WorkFilm extends Clip { title: string; detail: string }
const film = (file: string, width: number, height: number, title: string, detail: string, alt: string): WorkFilm => ({
  ...clip(file, width, height, alt), title, detail,
});

export const work: WorkFilm[] = [
  film('chilli-prawns', 1080, 1350, 'Chilli prawns', 'Glazed, with fresh coriander', 'Coriander placed on glazed chilli prawns, then the prawns served in a teal bowl'),
  film('grill', 720, 1280, 'From the grill', 'Steaks, skewers and lamb chops', 'Salt falling on steaks, flames over skewers, sauce poured over steak, lamb chops, and a steak being cut'),
  film('cocktails', 720, 1280, 'Cocktails', 'Smoked, lined up and poured', 'A smoke-filled cloche lifted off a red cocktail, a row of cocktails, and a martini being poured'),
  film('dim-sum', 1920, 1080, 'Dim sum', 'Set down, opened, still steaming', 'A chef sets a bamboo steamer on a steel counter, then it opens on bright dim sum'),
  film('gold-dumplings', 720, 900, 'Black dumplings', 'Dusted with gold', 'Gold dust settling on a black dumpling in a white spoon, then a row of them'),
  film('cherry-lift', 720, 1280, 'Cherry cake', 'One spoon, one cherry', 'A gold spoon lifting a glossy red cherry from a cake'),
  film('torch', 720, 900, 'Vine tomatoes', 'Blistered with a torch, over steak', "A chef's torch blistering vine tomatoes on a plated steak"),
  film('frosting', 576, 720, 'Cinnamon rolls', 'Out of the oven, then frosted', 'Cinnamon rolls glazing in the oven, a tray pulled out, then frosting smoothed on'),
];

export const catalogue = (index: number) => `HF ${String(index + 1).padStart(3, '0')}`;

export const diningRoom = clip('dining-room', 1920, 1080, 'A restaurant dining room under warm pendant lights');
export const contactFilm = clip('bao', 1080, 1350, 'Bao in a bamboo basket with steam drifting around it');

export interface Photo {
  file: string;
  // Widths cut by scripts/cut.mjs, smallest first. The largest is the photo's sharpness limit.
  widths: number[];
  ratio: [number, number];
  caption: string;
  alt: string;
}

// Frames from moments that are not used as films.
const photo = (file: string, full: number, caption: string, alt: string): Photo => ({
  file, widths: [360, full], ratio: [4, 5], caption, alt,
});

export const stories = [
  {
    title: 'Patisserie',
    photos: [
      photo('cheesecake', 720, 'Blueberry cheesecake', 'A blueberry cheesecake covered in glossy blue pearls'),
      photo('heart-cake', 576, 'Two hearts, one cake', 'A purple beaded cake topped with two hearts'),
    ],
  },
  {
    title: 'Coffee',
    photos: [
      photo('espresso', 576, 'Ground, ready to press', 'Freshly ground coffee in an espresso basket'),
      photo('latte-pour', 576, 'The pour', 'Milk being poured into a latte'),
    ],
  },
  {
    title: 'Dining',
    photos: [
      photo('scallops', 720, 'The finishing touch', 'Tweezers placing a red flower on seared scallops with micro herbs'),
      photo('prep-line', 720, 'Before service', 'A kitchen prep line of steel trays filled with ingredients'),
    ],
  },
];

export const laidTable: Photo = {
  file: 'laid-table', widths: [720, 1280, 1920], ratio: [16, 9], caption: 'A table, waiting',
  alt: 'A round table laid with white linen and folded red napkins, in front of a painted blue screen',
};

// The monthly cycle, as PRODUCT.md confirms it.
export const steps = [
  { title: 'We visit', text: 'We come to your restaurant once a month.', photo: photo('bar', 720, '', 'A glowing amber bar with two stools, before service') },
  { title: 'We film', text: 'We film and photograph your food on site, in your own kitchen and dining room.', photo: photo('salt', 720, '', "Salt falling from a chef's gloved hand into a hot pan") },
  { title: 'We deliver', text: 'You get the month’s short videos and photos.', photo: photo('flower-plate', 720, '', 'A plate dressed with edible flowers, with a fork reaching in') },
  { title: 'We post', text: 'We put them on your social media for you. Then we do it again next month.', photo: photo('lamp', 720, '', 'A small brass lamp lit on a laid table') },
];

export const terms = [
  { quantity: '1', title: 'Monthly visit', text: 'To your restaurant, for film and photos' },
  { prefix: 'Around', quantity: '20', title: 'Short videos', text: 'Cut for your social media' },
  { prefix: 'Around', quantity: '12', title: 'Photos', text: 'Of your food and your space' },
  { quantity: 'All', title: 'Posted for you', text: 'Straight to your social media' },
];

// Only answers PRODUCT.md confirms. Contract length, turnaround and coverage outside London are still open.
export const questions = [
  { q: 'Can we book a one-off shoot?', a: 'We work as a monthly package: one visit to your restaurant every month, and enough content to last until the next one.' },
  { q: 'Who posts the content?', a: 'We do. The month’s videos and photos go out on your restaurant’s social media.' },
  { q: 'Are ads included?', a: 'No. Running your social media ads and marketing is an optional extra, kept separate from the monthly package.' },
  { q: 'Who do you work with?', a: 'Restaurants, cafes and other hospitality businesses in London. Nothing else.' },
  { q: 'How do we start?', a: `Send us a message on WhatsApp or call ${contact.phone.label}. It is one number for both.` },
];

export const copy = {
  offer: 'Food films and photos for London restaurants. One shoot a month. A full month of content.',
  workIntro: 'Short films from kitchens, counters and dining rooms, made for restaurant social media.',
  statement: ['People eat with their eyes first.', 'We give them something to look at.'],
  photoIntro: 'Every visit brings back photos too: the dishes, the hands that finish them, and the rooms they are served in.',
  packageIntro: 'The monthly package. We visit your restaurant, film and photograph your food, and turn it into content for your social media.',
  addOn: 'Need help reaching more customers? Social media ads and marketing are an optional extra, separate from the package.',
  pricing: 'Message us for pricing',
  studio: 'We work only with restaurants, cafes and hospitality. From the first flame in the kitchen to the last table of the evening.',
  contactText: 'Tell us about your restaurant, what you serve and what you would like to show.',
  footerLine: 'Food video and photos for London restaurants',
};
