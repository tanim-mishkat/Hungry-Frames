// One mobile number takes both WhatsApp messages and calls.
export const contact = {
  whatsapp: { number: '447305769100' },
  phone: { label: '07305 769100', number: '+447305769100' },
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${contact.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const messages = {
  general: 'Hello Hungry Frames, I would like to know more about content and ads for my restaurant.',
  pricing: 'Hello Hungry Frames, could you send me pricing for the monthly package?',
};

export interface Clip {
  file: string;
  width: number;
  height: number;
  alt: string;
}

// Browsers keep films and sound for a week (vercel.json). Raise the number whenever one of them changes.
const mediaVersion = 3;
export const clipUrl = (path: string) => `/clips/${path}?v=${mediaVersion}`;
export const soundUrl = (name: string) => `/sound/${name}.m4a?v=${mediaVersion}`;

// Films cut by scripts/cut.mjs. Each moment and each dish appears once on the page.
const heroAlt = 'A phone filming pastries and a food film being edited, between shots of food being cooked and served';
export const hero = {
  // One poster shows at a time, so both carry the same description.
  wide: { file: 'hero-wide', width: 1920, height: 1080, alt: heroAlt },
  tall: { file: 'hero-tall', width: 1080, height: 1920, alt: heroAlt },
};

// The portfolio: our own films only, never stock. sound: the original's soundtrack, for the viewer.
export interface WorkFilm extends Clip { title: string; sound: string }
const film = (file: string, width: number, height: number, sound: string, title: string, alt: string): WorkFilm => ({
  file, width, height, sound, title, alt,
});

export const work: WorkFilm[] = [
  film('grill', 720, 1280, 'steakhouse', 'From the grill', 'Salt falling on steaks, flames over skewers, sauce poured over steak, lamb chops, and a steak being cut'),
  film('chilli-prawns', 1080, 1350, 'plates', 'Chilli prawns', 'Coriander placed on glazed chilli prawns, then the prawns served in a teal bowl'),
  film('cocktails', 720, 1280, 'steakhouse', 'Cocktails', 'A smoke-filled cloche lifted off a red cocktail, a row of cocktails, and a martini being poured'),
  film('gold-dumplings', 720, 900, 'dumplings', 'Black dumplings', 'Gold dust settling on a black dumpling in a white spoon, then a row of them'),
  film('cherry-lift', 720, 1280, 'cherry', 'Cherry cake', 'A gold spoon lifting a glossy red cherry from a cake'),
  film('torch', 720, 900, 'chef', 'Vine tomatoes', "A chef's torch blistering vine tomatoes on a plated steak"),
  film('dim-sum', 1920, 1080, 'restaurant', 'Dim sum', 'A chef sets a bamboo steamer on a steel counter, then it opens on bright dim sum'),
  film('frosting', 576, 720, 'page', 'Cinnamon rolls', 'Cinnamon rolls glazing in the oven, a tray pulled out, then frosting smoothed on'),
];

export interface Photo {
  file: string;
  // Widths cut by scripts/cut.mjs, smallest first. The largest is the photo's sharpness limit.
  widths: number[];
  alt: string;
}

// Free stock, from scripts/cut.mjs. All are 3:2.
export const steps: { title: string; photo: Photo }[] = [
  { title: 'We film.', photo: { file: 'film', widths: [480, 958], alt: 'A photographer at a tripod, shooting a laid restaurant table' } },
  { title: 'We edit.', photo: { file: 'edit', widths: [480, 960], alt: 'A food film being cut in editing software' } },
  { title: 'We post.', photo: { file: 'post', widths: [480, 960], alt: 'Two hands holding a phone with a dessert on its screen' } },
  { title: 'We run the ads.', photo: { file: 'ads', widths: [480, 960], alt: 'Two hands holding a phone with a map on its screen' } },
];

export const offer = [
  { quantity: '10', title: 'videos' },
  { quantity: '10', title: 'photos' },
];

export const copy = {
  intro: 'A social media agency for London restaurants. We make the content and run the ads.',
  ads: ['Meta ads in your 20-mile radius,', 'to drive traffic.'],
  pricing: 'Message us for pricing',
};
