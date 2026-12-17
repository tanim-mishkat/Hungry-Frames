// Replace both numbers before launch, then set isPlaceholder to false.
// The current ones come from Ofcom's ranges reserved for fictional use.
export const contact = {
  isPlaceholder: true,
  whatsapp: { label: '07700 900000', number: '447700900000' },
  phone: { label: '020 7946 0000', number: '+442079460000' },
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
  caption: string;
}

const clip = (file: string, width: number, height: number, alt: string, caption = ''): Clip => ({
  file, width, height, alt, caption,
});

export const clips = {
  hero: clip('hero-salt-fire', 720, 1280, 'Salt falling onto two steaks over a glowing grill'),
  steak: clip('steak-sauce', 720, 1280, 'Dark sauce being poured over a plated steak', 'Steak and lamb, finished with sauce'),
  cocktails: clip('cocktails', 720, 1280, 'A red cocktail surrounded by drifting smoke', 'Cocktails, poured and smoked'),
  prawns: clip('chilli-prawns', 1080, 1350, 'A sprig of coriander being placed on glazed chilli prawns', 'Chilli prawns with fresh coriander'),
  steamer: clip('dumpling-steam', 720, 900, 'Black dumplings in spoons inside a steaming bamboo basket', 'Dumplings, straight from the steamer'),
  cherry: clip('cherry-lift', 720, 1280, 'A gold spoon lifting a glossy red cherry from a cake', 'Cherry cake by the spoon'),
  gold: clip('gold-dumplings', 720, 900, 'Gold dust settling on a black dumpling in a white spoon', 'Black dumplings, dusted with gold'),
} satisfies Record<string, Clip>;
