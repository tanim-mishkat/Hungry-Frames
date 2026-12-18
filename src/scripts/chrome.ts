export {};

// Header: takes the ground of the section under it, marks the section being read, hides on the way
// down and returns on the way up. Phones: the enquiry button follows the same direction.
const header = document.querySelector<HTMLElement>('[data-header]');
const dock = document.querySelector<HTMLElement>('[data-dock]');
const root = document.documentElement;
const toned = [...document.querySelectorAll<HTMLElement>('[data-tone]')].filter((el) => el !== header);
const sections = [...document.querySelectorAll<HTMLElement>('[data-nav]')];
const links = [...document.querySelectorAll<HTMLElement>('[data-nav-link]')];

// The last match wins, so a block inside a section overrides it.
const at = (list: HTMLElement[], y: number) =>
  list.filter((el) => {
    const { top, bottom } = el.getBoundingClientRect();
    return top <= y && bottom > y;
  }).pop();

// The dock stays away until the portfolio has been seen, and wherever another enquiry button is in view.
const portfolio = document.querySelector('.work');
const enquiries = new Set<Element>();
const pastPortfolio = () => (portfolio?.getBoundingClientRect().bottom ?? 0) < innerHeight;

let last = scrollY;
let down = false;

function update() {
  if (Math.abs(scrollY - last) > 6) {
    down = scrollY > last;
    last = scrollY;
  }
  if (header) {
    header.dataset.tone = at(toned, header.offsetHeight / 2)?.dataset.tone ?? 'ink';
    header.classList.toggle('is-hidden', down && scrollY > header.offsetHeight);
  }
  const current = at(sections, innerHeight / 2)?.dataset.nav;
  for (const link of links) {
    if (link.dataset.navLink === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }
  if (dock) dock.inert = down || enquiries.size > 0 || !pastPortfolio() || root.classList.contains('menu-open');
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

const watch = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting) enquiries.add(target);
    else enquiries.delete(target);
  }
  schedule();
});
document.querySelectorAll('[data-enquire]').forEach((el) => watch.observe(el));

addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', schedule);
document.addEventListener('menuchange', update);
update();
