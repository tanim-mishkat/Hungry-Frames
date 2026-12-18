export {};

// The header takes the ground of the section under it and marks the section being read. Over the hero
// it is clear until the hero's own words reach it.
const header = document.querySelector<HTMLElement>('[data-header]');
const heroBody = document.querySelector<HTMLElement>('[data-hero-body]');
const toned = [...document.querySelectorAll<HTMLElement>('[data-tone]')].filter((el) => el !== header);
const sections = [...document.querySelectorAll<HTMLElement>('[data-nav]')];
const links = [...document.querySelectorAll<HTMLElement>('[data-nav-link]')];

const at = (list: HTMLElement[], y: number) =>
  list.find((el) => {
    const { top, bottom } = el.getBoundingClientRect();
    return top <= y && bottom > y;
  });

function update() {
  if (header) {
    const tone = at(toned, header.offsetHeight / 2)?.dataset.tone ?? 'ink';
    const met = heroBody && heroBody.getBoundingClientRect().top < header.offsetHeight;
    header.dataset.tone = tone === 'film' && met ? 'ink' : tone;
  }
  const current = at(sections, innerHeight / 2)?.dataset.nav;
  for (const link of links) {
    if (link.dataset.navLink === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
}

let queued = false;
const schedule = () => {
  if (queued) return;
  queued = true;
  requestAnimationFrame(() => {
    queued = false;
    update();
  });
};

addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', schedule);
update();
