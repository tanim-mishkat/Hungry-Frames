// One mobile number takes both WhatsApp messages and calls.
export const contact = {
  whatsapp: { label: '07305 769100', number: '447305769100' },
  phone: { label: '07305 769100', number: '+447305769100' },
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const messages = {
  general: 'Hello Hungry Frames, I’d like a campaign plan for my restaurant.\nRestaurant and area: \nService I’d like to fill: ',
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
  heroTitle: ['Saturday’s busy.', 'How’s Tuesday?'],
  heroCategory: 'London restaurant marketing',
  heroIntro: 'We film your food and run Facebook and Instagram ads to bring nearby diners to your booking page.',
  enquire: 'Get a campaign plan',
  journeyTitle: 'Where bookings get lost',
  journeyIntro: 'When someone nearby wants dinner, how easy is it to choose you?',
  journey: [
    { title: 'Midweek is harder to fill.', text: 'We film what’s worth coming in for and run Facebook and Instagram ads for people nearby.' },
    { title: 'The menu takes some digging.', text: 'We put your menu and opening hours where people look first, on Google and your website.' },
    { title: 'Booking takes too many taps.', text: 'We give diners a clear way to reserve a table on their phone, from Google or your website.' },
  ],
  workTitle: 'Work we are proud of',
  packageTitle: 'What we take care of',
  packageTerms: [
    { title: 'Photography and film', text: 'One visit a month. Ten edited videos and ten photos.' },
    { title: 'Social media', text: 'We plan and publish your posts.' },
    { title: 'Facebook and Instagram ads', text: 'We promote the dates and menus you want to sell.' },
    { title: 'Restaurant website', text: 'We build or improve your site for mobile bookings.' },
    { title: 'Google Business Profile', text: 'We look after what diners see on Google Maps.' },
  ],
  pricing: 'Message us for pricing',
  monthTitle: 'How we work',
  steps: [
    { title: 'Plan', text: 'Pick the service you want to fill.' },
    { title: 'Shoot', text: 'We film around your service.' },
    { title: 'Launch', text: 'We put the work in front of local diners.' },
    { title: 'Review', text: 'We check clicks and the bookings we can track.' },
  ],
  whyTitle: 'For established London restaurants.',
  contactTitle: 'Which service could be busier?',
  contactText: 'Tell us which service you want to fill. We’ll suggest what to promote first based on your menu and where you’re based.',
  footerLine: 'Restaurant marketing in London',
};
