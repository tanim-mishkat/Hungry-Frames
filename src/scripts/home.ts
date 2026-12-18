// Motion below the hero: the ads line rises as its radius starts to pulse, and the steps change their
// photograph. The CSS layout is the finished page, so without this script everything is in place.
import { gsap, ScrollTrigger, SplitText, ready } from './motion';

const one = (selector: string) => document.querySelector<HTMLElement>(selector);

function rise() {
  const text = one('[data-rise]');
  if (!text) return;
  SplitText.create(text, {
    type: 'lines',
    mask: 'lines',
    linesClass: 'split-line',
    autoSplit: true,
    // Lines stay readable as they are.
    aria: 'none',
    onSplit: ({ lines }) =>
      gsap.from(lines, {
        yPercent: 105,
        duration: 0.9,
        ease: 'expo.out',
        stagger: 0.08,
        scrollTrigger: { trigger: text, start: 'top 80%', once: true },
      }),
  });
}

// The step nearest the reading line shows its photograph; pointing at a step does the same.
function steps() {
  const rows = [...document.querySelectorAll<HTMLElement>('[data-steps] > li')];
  const show = (row: HTMLElement) => rows.forEach((other) => other.classList.toggle('is-active', other === row));
  for (const row of rows) {
    row.addEventListener('pointerenter', () => show(row));
    ScrollTrigger.create({
      trigger: row,
      start: 'top 62%',
      end: 'bottom 62%',
      onEnter: () => show(row),
      onEnterBack: () => show(row),
    });
  }
}

ready(() => {
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', rise);
  steps();
  // The pulse only runs while it can be seen.
  const radius = one('[data-radius]');
  if (radius) ScrollTrigger.create({ trigger: radius, toggleClass: 'is-on' });
});
