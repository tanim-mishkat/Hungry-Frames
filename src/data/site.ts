// One mobile number takes both WhatsApp messages and calls.
export const contact = {
  whatsapp: { label: '07305 769100', number: '447305769100' },
  phone: { label: '07305 769100', number: '+447305769100' },
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const messages = {
  general: 'Hello Hungry Frames, I’d like to discuss marketing for my restaurant.\nRestaurant and location: \nService or booking goal: ',
  pricing: 'Hello Hungry Frames, I’d like to ask about pricing.\nRestaurant and location: ',
};

// Raise this when a film, poster or photo changes under the same name: /clips/ is cached for a week.
const mediaVersion = 10;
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
  workClip('chilli-prawns', 720, 900, 720, 900, 'Chilli prawns and bao', '0:19', 'Coriander over glazed prawns in a teal bowl'),
  workClip('grill', 720, 1280, 540, 960, 'From grill to table', '0:22', 'Flames over the grill and steak being served'),
  workClip('gold-dumplings', 720, 900, 576, 720, 'Gold dumplings', '0:16', 'Black dumplings dusted with gold in white spoons'),
  workClip('dim-sum', 864, 1080, 960, 540, 'Dining room to kitchen', '0:31', 'A bamboo steamer opened on a selection of dim sum'),
  workClip('frosting', 576, 720, 768, 432, 'Cinnamon rolls and coffee', '0:25', 'A tray of cinnamon rolls coming out of the oven'),
  workClip('torch', 720, 900, 576, 720, 'At the pass', '0:16', 'A chef finishing vine tomatoes with a torch'),
  workClip('valentine-table', 720, 900, 540, 960, 'A Valentine’s dinner', '0:18', 'A plated lamb shank and two glasses raised at dinner'),
  workClip('cherry-lift', 432, 768, 396, 704, 'Cherry cake', '0:14', 'A gold spoon lifting a cherry from a glossy cake'),
  workClip('seasonal-cakes', 720, 900, 540, 960, 'Seasonal cakes', '0:15', 'Blueberry cheesecake and a red velvet cake'),
  workClip('heart-cakes', 576, 720, 432, 540, 'Heart cakes', '0:14', 'A heart-shaped cake beside decorated desserts'),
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
  heroTitle: 'Turn local attention into table bookings.',
  heroIntro: 'Marketing for established London restaurants. We film your food, run Facebook and Instagram ads, and give nearby diners a clear route to book.',
  enquire: 'Discuss your restaurant',
  journeyTitle: 'From first look to booked table',
  journey: [
    { title: 'See the restaurant', text: 'Local ads put your menu, dining room and service in front of people who can visit.' },
    { title: 'Check the details', text: 'Your website and Google listing help diners check the menu, hours and location.' },
    { title: 'Book a table', text: 'A clear booking link takes diners straight to your reservations on their phone.' },
  ],
  workTitle: 'Selected work',
  workIntro: 'Food, atmosphere and service, filmed by Hungry Frames.',
  workHint: 'Tap a preview to watch the film.',
  packageTitle: 'Everything behind the booking',
  packageIntro: 'One team runs your content and local ads and looks after what diners find when they click.',
  packageTerms: [
    { title: 'Food photography and film', text: 'One shoot at your restaurant each month. You get 10 edited videos and 10 photos.' },
    { title: 'Social media management', text: 'We plan and publish posts around your menu, events and seasonal changes.' },
    { title: 'Facebook and Instagram ads', text: 'We run local campaigns for the services you want to fill, from a quieter Wednesday to a new tasting menu.' },
    { title: 'Restaurant website', text: 'We build or improve a mobile-friendly site with a clear menu and booking link.' },
    { title: 'Google Business Profile', text: 'We set up or improve your Google Search and Maps listing with accurate hours, photos and a booking link.' },
  ],
  pricing: 'Message us for pricing',
  monthTitle: 'How we work',
  steps: [
    { title: 'Plan', text: 'We agree which services, dates or menus you want to promote and check how guests book today.' },
    { title: 'Shoot', text: 'We capture the food, room and details guests come for in a monthly visit.' },
    { title: 'Launch', text: 'We publish the content, run local ads and check the route from each campaign to your reservations.' },
    { title: 'Refine', text: 'We review clicks and available booking data, then adjust the next month’s campaigns.' },
  ],
  whyTitle: 'For established London restaurants.',
  whyText: 'You’ve built a dining room worth visiting. We work with teams ready to invest in filling quieter services and giving new menus a proper launch.',
  contactTitle: 'Let’s talk about your tables.',
  contactText: 'Tell us your restaurant name, where you are and which service you want to fill. We’ll talk through how guests find you today and what we’d change first.',
  footerLine: 'Restaurant marketing in London',
};
