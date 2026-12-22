// One mobile number takes both WhatsApp messages and calls.
export const contact = {
  whatsapp: { label: '07305 769100', number: '447305769100' },
  phone: { label: '07305 769100', number: '+447305769100' },
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const messages = {
  general: 'Hello Hungry Frames, I’d like a campaign plan for my restaurant.\nRestaurant and area: \nWhat I’d like to promote (e.g. weekday lunch or a seasonal menu): ',
  shoot: 'Hello Hungry Frames, I’d like to discuss a shoot for my restaurant.\nRestaurant and area: ',
  pricing: 'Hello Hungry Frames, I’d like to ask about pricing.\nRestaurant and location: ',
};

// Raise this when a film, poster or photo changes under the same name: /clips/ is cached for a week.
const mediaVersion = 11;
export const mediaUrl = (path: string, revision = mediaVersion) => `/${path}?v=${revision}`;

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
export const hero = clip('hero-wide', 1440, 810, 'Dishes being cooked, plated and finished by hand');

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

export const diningRoom = clip('dining-room', 1280, 720, 'A restaurant dining room under warm pendant lights');
export const contactFilm = clip('bao', 720, 900, 'Bao in a bamboo basket with steam drifting around it');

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
  { file: 'cocoa', width: 864, alt: 'Chocolate sauce piped over a cocoa-dusted dessert' },
  { file: 'wine', width: 720, alt: 'Red wine being poured into a glass' },
  { file: 'scallops', width: 720, alt: 'Tweezers placing a red flower on seared scallops with micro herbs' },
  { file: 'flowers', width: 720, alt: 'A plate of bright leaves and edible flowers being served' },
];

// Page copy, shared by every version of the page. Owner-approved wording: do not change it per version.
export const copy = {
  heroTitle: ['Bring nearby diners', 'to your tables.'],
  heroIntro: 'We film your food, run local ads and make booking easier through your website and Google listing. You don’t need to dance on TikTok and hope the views turn into bookings.',
  enquire: 'Get a campaign plan',
  journeyTitle: 'Make choosing you easy',
  journeyIntro: 'They’ve seen your food. Make the next step a booking.',
  journey: [
    { title: 'Midweek is harder to fill.', text: 'We build local Facebook and Instagram campaigns around the service or menu you want to promote.' },
    { title: 'Your menu is hard to find.', text: 'We put your menu, hours and location where diners look, on Google and your website.' },
    { title: 'Booking takes too many taps.', text: 'We make your booking link easy to find and use on mobile.' },
  ],
  workTitle: 'Work we are proud of',
  packageTitle: 'What we take care of',
  packageTerms: [
    { title: 'Photography and film', text: 'One visit a month. Ten edited videos and ten photos.' },
    { title: 'Social media', text: 'We plan, write and publish your posts.' },
    { title: 'Facebook and Instagram ads', text: 'Local campaigns for the services you want to fill.' },
    { title: 'Restaurant website', text: 'We build or improve your website for menus and table bookings.' },
    { title: 'Google Business Profile', text: 'We keep your menu, hours and booking link up to date.' },
  ],
  pricing: 'Message us for pricing',
  monthTitle: 'How each month works',
  steps: [
    { title: 'Plan', text: 'We agree which service or menu to promote.' },
    { title: 'Shoot', text: 'One visit for your photos and films.' },
    { title: 'Launch', text: 'We publish your content and run local ads.' },
    { title: 'Review', text: 'We review ad clicks and track bookings where possible.' },
  ],
  whyTitle: 'For established London restaurants.',
  contactTitle: 'Let’s plan your next campaign.',
  contactText: 'Send your restaurant name and a goal, such as filling Tuesday dinner. We’ll suggest a campaign and how we’d run it.',
  footerLine: 'Restaurant marketing in London',
};
