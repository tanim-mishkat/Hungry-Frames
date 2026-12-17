// The signature: the hero frame holds still, cuts to the first piece of work,
// and its row slides out from behind it. The second row repeats the move.
// Layout is always the finished wall. Only transforms are applied on top.
import { hold } from './films';

const CUT = 0.1;

const root = document.documentElement;
const stage = document.querySelector<HTMLElement>('[data-stage]');
const rail = document.querySelector<HTMLElement>('[data-rail]');
const lead = document.querySelector<HTMLElement>('[data-lead]');
const leadFrame = document.querySelector<HTMLElement>('[data-lead-frame]');
const wide = matchMedia('(min-width: 700px)');
const landscape = matchMedia('(orientation: landscape)');
const still = matchMedia('(prefers-reduced-motion: reduce)');

const clamp = (n: number) => Math.min(1, Math.max(0, n));
const ease = (n: number) => (n < 0.5 ? 4 * n ** 3 : 1 - (2 - 2 * n) ** 3 / 2);
const span = (n: number, from: number, to: number) => clamp((n - from) / (to - from));
const shift = (x: number, y: number) => (x || y ? `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)` : '');

function offsetIn(element: HTMLElement, ancestor: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = element;
  while (node && node !== ancestor) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

if (stage && rail && lead && leadFrame) {
  const heading = stage.querySelector<HTMLElement>('[data-wall-heading]')!;
  const anchor = stage.querySelector<HTMLElement>('[data-anchor] [data-film]')!;
  const heroFilm = leadFrame.querySelector<HTMLElement>('.lead-hero')!;
  const workFilm = leadFrame.querySelector<HTMLElement>('.lead-work')!;

  const pieces = [...stage.querySelectorAll<HTMLElement>('[data-fan]')].map((figure) => {
    const [from, to] = figure.dataset.fan!.split(' ').map(Number);
    const film = figure.querySelector<HTMLElement>('[data-film]')!;
    const first = !figure.closest('.wall-b');
    film.style.transformOrigin = first ? 'bottom' : 'top';
    return { figure, film, first, from, to, left: 0, width: 0, dx: 0, drop: 0, scale: 1 };
  });

  let dock = 1;
  let secondTop = 0;
  let queued = false;

  function measure() {
    const railAt = offsetIn(rail!, stage!);
    const width = leadFrame!.offsetWidth;
    const height = leadFrame!.offsetHeight;
    const top = wide.matches ? parseFloat(getComputedStyle(lead!).top) || 0 : 0;
    dock = wide.matches ? railAt.y + rail!.offsetHeight - lead!.offsetHeight - top : innerHeight * 0.5;
    const anchorAt = offsetIn(anchor, stage!);
    secondTop = anchorAt.y;

    for (const piece of pieces) {
      const at = offsetIn(piece.film, stage!);
      const w = piece.film.offsetWidth;
      const h = piece.film.offsetHeight;
      ({ left: piece.left, width: piece.width } = piece.figure.getBoundingClientRect());
      const source = piece.first
        ? { x: railAt.x + rail!.offsetWidth - width, w: width, h: height }
        : { x: anchorAt.x, w: anchor.offsetWidth, h: anchor.offsetHeight };
      piece.dx = source.x + source.w / 2 - (at.x + w / 2);
      piece.drop = piece.first ? dock + top + height - (at.y + h) : 0;
      piece.scale = Math.min(1, (source.w * 0.96) / w, (source.h * 0.96) / h);
    }
    update();
  }

  function update() {
    queued = false;
    const y = Math.max(0, scrollY);
    const progress = y / dock;
    const moves = wide.matches && landscape.matches && !still.matches;

    // A cut, like any other in the film, made before anything moves.
    const isWork = wide.matches && progress >= CUT;
    root.classList.toggle('is-work', isWork);
    hold(heroFilm, isWork);
    hold(workFilm, !isWork);

    const landed = moves ? span(progress, 0.92, 0.99) : 1;
    root.style.setProperty('--landed', landed.toFixed(2));
    root.style.setProperty('--clears', (moves ? span(progress, 0.46, 0.58) : 0).toFixed(2));
    root.style.setProperty('--draws-in', (wide.matches || still.matches ? 0 : clamp(progress)).toFixed(3));

    // Until the lead docks, the row travels with it, so every frame stands on one line.
    const lift = moves ? Math.min(y, dock) - dock : 0;
    heading.style.transform = shift(0, lift);

    // The second row opens as it rises: 0 at the foot of the screen, 1 at the top.
    const risen = 1 - (secondTop - y) / innerHeight;
    for (const { figure, film, first, from, to, left, width, dx, drop, scale } of pieces) {
      const open = moves ? ease(span(first ? progress : risen, from, to)) : 1;
      const back = 1 - open;
      figure.style.transform = first ? shift(0, lift + drop * back) : '';
      figure.style.setProperty('--open', span(open, 0.97, 1).toFixed(2));
      if (back) {
        // Keep the leading edge on a whole pixel, or the frame behind shows as a hairline.
        const size = 1 - back * (1 - scale);
        const inset = left + (width * (1 - size)) / 2;
        const x = Math.round(inset + dx * back) - inset;
        film.style.transform = `translate3d(${x.toFixed(3)}px, 0, 0) scale(${size.toFixed(5)})`;
      } else {
        film.style.transform = '';
      }
      hold(film, open === 0);
    }
  }

  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  addEventListener('scroll', queue, { passive: true });
  for (const query of [wide, landscape, still]) query.addEventListener('change', measure);
  new ResizeObserver(measure).observe(stage);
  measure();
}
