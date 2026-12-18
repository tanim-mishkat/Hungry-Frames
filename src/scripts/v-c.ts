// Design version C: Editorial gallery. Curtain reveals with drifting footage, line reveals, quiet parallax.
// The CSS layout is the final state; everything here only sets start states and animates to it.
import { gsap, SplitText, ready } from './motion';

const ease = 'expo.out';
// Resting overscan of the footage inside its frame. The drift stays inside it, so no edge ever shows.
const rest = 1.1;

const all = (selector: string, root: ParentNode = document) => [...root.querySelectorAll<HTMLElement>(selector)];
const once = (trigger: Element, start = 'top 88%'): ScrollTrigger.Vars => ({ trigger, start, once: true });

// Lines rise out of their masks; re-split on resize so the lines always match the layout.
function revealLines(el: HTMLElement, chars = false) {
  SplitText.create(el, {
    type: chars ? 'lines,chars' : 'lines',
    mask: 'lines',
    linesClass: 'cg-line',
    autoSplit: true,
    onSplit: (self) =>
      gsap.from(chars ? self.chars : self.lines, {
        yPercent: 120,
        duration: chars ? 1.5 : 1.2,
        ease,
        stagger: chars ? 0.07 : 0.09,
        scrollTrigger: once(el),
      }),
  });
}

// The focal move: a curtain opens the frame while the footage settles from 1.15 and drifts slower than the frame.
function curtain(film: HTMLElement, drift: number) {
  const media = all('img, video', film);
  gsap
    .timeline({ scrollTrigger: once(film, 'top 92%') })
    .fromTo(
      film,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease, clearProps: 'clipPath' },
    )
    .fromTo(media, { scale: 1.15 }, { scale: rest, duration: 2.2, ease }, 0);

  gsap.fromTo(
    media,
    { yPercent: -drift },
    { yPercent: drift, ease: 'none', scrollTrigger: { trigger: film, start: 'top bottom', end: 'bottom top', scrub: true } },
  );
}

function rise(el: HTMLElement) {
  gsap.from(el, { y: 24, opacity: 0, duration: 1.1, ease, scrollTrigger: once(el, 'top 92%') });
}

ready(() => {
  gsap.matchMedia().add(
    { motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 1024px)' },
    (context) => {
      const { motion, desktop } = context.conditions ?? {};
      // Reduced motion: the static layout stands as it is.
      if (!motion) return;

      // Lighter parallax on phones and tablets.
      const drift = desktop ? 4.5 : 2.5;

      const title = document.querySelector<HTMLElement>('[data-title]');
      if (title) revealLines(title, true);
      all('[data-lines]').forEach((el) => revealLines(el));
      all('[data-rise]').forEach(rise);

      // Work: every film unveiled, its caption set just after.
      for (const item of all('.cg-item')) {
        const film = item.querySelector<HTMLElement>('.film');
        if (film) curtain(film, drift);
        const caption = item.querySelector('figcaption');
        if (caption) {
          gsap.from(all('span', caption), {
            y: 16,
            opacity: 0,
            duration: 1,
            ease,
            stagger: 0.08,
            delay: 0.3,
            scrollTrigger: once(caption, 'top 96%'),
          });
        }
      }

      // Package: the rules draw across, then each term rises.
      const terms = document.querySelector('.cg-terms');
      if (terms) {
        gsap
          .timeline({ scrollTrigger: once(terms, 'top 82%') })
          .from(all('.cg-rule', terms), { scaleX: 0, duration: 1.2, ease, stagger: 0.12 })
          .from(all('.cg-mask > span', terms), { yPercent: 110, duration: 1.1, ease, stagger: 0.12 }, 0.15);
      }

      // Photos: each column moves at its own speed; each print settles as it arrives.
      const photos = document.querySelector('.cg-photos');
      if (photos) {
        const travel = desktop ? [40, 120] : [16, 48];
        all('.cg-photo-col', photos).forEach((col, i) => {
          const y = travel[i] ?? 0;
          gsap.fromTo(
            col,
            { y },
            { y: -y, ease: 'none', scrollTrigger: { trigger: photos, start: 'top bottom', end: 'bottom top', scrub: true } },
          );
        });
        for (const img of all('img', photos)) {
          gsap.from(img, { scale: 1.08, opacity: 0, duration: 1.4, ease, scrollTrigger: once(img, 'top 94%') });
        }
      }

      // How a month works: row by row, a rule draws across and the word rises out of its mask.
      const steps = document.querySelector('.cg-steps');
      if (steps) {
        const tl = gsap.timeline({ scrollTrigger: once(steps, 'top 80%') });
        all('li', steps).forEach((row, i) => {
          const at = i * 0.18;
          tl.from(all('.cg-rule', row), { scaleX: 0, duration: 1.2, ease }, at)
            .from(all('.cg-mask > span', row), { yPercent: 110, duration: 1.2, ease }, at + 0.15)
            .from(all('.cg-step-num', row), { y: 12, opacity: 0, duration: 0.8, ease }, at + 0.3);
        });
      }

      // Only restaurants: the inset frame opens from 0.9 to its full size as it enters.
      const why = document.querySelector<HTMLElement>('.cg-why-film');
      if (why) {
        gsap.fromTo(
          why,
          { scale: 0.9 },
          { scale: 1, ease: 'none', scrollTrigger: { trigger: why, start: 'top bottom', end: 'top 30%', scrub: 0.5 } },
        );
      }

      // Contact: the bao film opens with the gallery's curtain.
      const bao = document.querySelector<HTMLElement>('.cg-contact .film');
      if (bao) curtain(bao, drift);
    },
  );
});
