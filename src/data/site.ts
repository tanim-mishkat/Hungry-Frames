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
  // Width over height.
  ratio: number;
  alt: string;
}

// Sixteen frames of our own footage, 4:5, from moments and dishes the films do not show.
// large: fills four cells of the grid, which the order below depends on. Keep it for the sharpest originals.
export interface Still extends Photo { large?: boolean }
const still = (file: string, width: number, alt: string, large?: boolean): Still => ({
  file, widths: [480, width], ratio: 4 / 5, alt, large,
});

export const stills: Still[] = [
  still('dome', 864, 'Chocolate sauce poured over a gold-dusted chocolate dome', true),
  still('wings', 720, 'Glazed wings with red chilli on a white plate'),
  still('latte', 576, 'Milk poured into a latte'),
  still('scallops', 720, 'Tweezers placing a petal on seared scallops and cress'),
  still('wine', 720, 'Red wine poured into a glass'),
  still('salmon', 720, 'Salmon with vine tomatoes, asparagus and lime on a marbled plate'),
  still('salt', 720, 'Salt falling from a gloved hand into a hot pan'),
  still('smoke', 864, 'Smoke rolling off an amber cocktail', true),
  still('hearts', 576, 'A glossy purple cake topped with two hearts'),
  still('bao', 864, 'Bao in a bamboo steamer, in steam'),
  still('flowers', 720, 'A plate finished with edible flowers, handed across a dark table'),
  still('burgers', 720, 'Two mini burgers set down on a dark board by gloved hands'),
  still('espresso', 576, 'Ground coffee falling into an espresso basket'),
  still('beef', 720, 'Glazed beef with peppers'),
  still('shank', 960, 'A lamb shank in a white bowl, in smoke', true),
  still('blueberry', 960, 'The glossy blue beads of a blueberry cheesecake', true),
];

// Free stock, from scripts/cut.mjs.
const stock = (file: string, alt: string): Photo => ({ file, widths: [480, 960, 1600], ratio: 3 / 2, alt });
export const steps: { title: string; photo: Photo }[] = [
  { title: 'We film.', photo: stock('film', 'A cinema camera filming a chef at work in a restaurant kitchen') },
  { title: 'We edit.', photo: stock('edit', 'An editor in silhouette, cutting a film in a dark room') },
  { title: 'We post.', photo: stock('post', 'A phone photographing a tray of bowls and plates from above') },
  { title: 'We run the ads.', photo: stock('ads', 'London from above at night, its streets lit up') },
];
// Behind the last screen, so it says nothing to a screen reader.
export const closing: Photo = { file: 'table', widths: [960, 1600, 2560], ratio: 27 / 17, alt: '' };

export const offer = [
  { quantity: '10', title: 'videos' },
  { quantity: '10', title: 'photos' },
];

export const copy = {
  intro: 'A social media agency for London restaurants. We make the content and run the ads.',
  ads: ['Meta ads in your 20-mile radius,', 'to drive traffic.'],
  pricing: 'Message us for pricing',
};
