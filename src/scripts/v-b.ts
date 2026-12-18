// Design version B: Cinema reel. On wider screens vertical scroll drives a sideways reel of the
// films; phones get a native swipe strip. Reduced motion keeps the static CSS layout.
import { gsap, ScrollTrigger, SplitText, ready } from './motion';

type Undo = (() => void) | void;

const ease = 'expo.out';
const shown = 'inset(0% 0% 0% 0%)';
const pad = (n: number) => String(n).padStart(2, '0');
const $ = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) =>
  root.querySelector<T>(selector);
const $$ = <T extends HTMLElement = HTMLElement>(selector: string, root: ParentNode = document) => [
  ...root.querySelectorAll<T>(selector),
];

// Text rises out of a mask once, as it comes into view.
function rise(el: HTMLElement | null, by: 'lines' | 'words' | 'chars', start = 'top 85%') {
  if (!el) return;
  SplitText.create(el, {
    type: by === 'chars' ? 'words,chars' : by,
    mask: by === 'lines' ? 'lines' : 'words',
    linesClass: 'b-line',
    wordsClass: 'b-word',
    autoSplit: by === 'lines',
    onSplit: (self) =>
      gsap.from(self[by], {
        yPercent: 120,
        duration: 1.2,
        ease,
        stagger: by === 'chars' ? 0.04 : 0.08,
        scrollTrigger: { trigger: el, start, once: true },
      }),
  });
}

// Supporting copy and buttons settle up into place once.
function follow(targets: HTMLElement | HTMLElement[] | null, trigger: Element | null, start = 'top 88%') {
  if (!targets || !trigger) return;
  gsap.from(targets, { y: 28, opacity: 0, duration: 1.1, ease, stagger: 0.1, scrollTrigger: { trigger, start, once: true } });
}

// A clip-path wipe from `from` to fully shown, once.
function wipe(targets: Element[], from: string, trigger: Element | null, start = 'top 82%', vars: gsap.TweenVars = {}) {
  if (!targets.length || !trigger) return;
  gsap.fromTo(
    targets,
    { clipPath: from },
    { clipPath: shown, duration: 1.3, ease, clearProps: 'clipPath', ...vars, scrollTrigger: { trigger, start, once: true } },
  );
}

function reel(wide: boolean): Undo {
  const section = $('[data-reel]');
  if (!section) return;
  const track = $('[data-reel-track]', section);
  const strip = $('[data-reel-strip]', section);
  const num = $('[data-reel-num]', section);
  const caption = $('[data-reel-caption]', section);
  const rail = $('[data-reel-rail]', section);
  if (!track || !strip || !num || !caption || !rail) return;

  const cards = $$('.b-reel-card', section);
  const frames = cards.map((card) => card.querySelector('.film')).filter((f): f is Element => f !== null);
  const captions = cards.map((card) => card.querySelector('figcaption')?.textContent ?? '');
  let active = -1;
  let split: SplitText | undefined;

  // Swap the counter and caption: they roll up going forward and down going back.
  const show = (i: number) => {
    if (i === active) return;
    const dir = i > active ? 1 : -1;
    const first = active < 0;
    cards[active]?.classList.remove('is-active');
    cards[i].classList.add('is-active');
    active = i;
    if (split) {
      gsap.killTweensOf(split.chars);
      split.revert();
      split = undefined;
    }
    num.textContent = pad(i + 1);
    caption.textContent = captions[i];
    if (first) return;
    split = SplitText.create(caption, { type: 'words,chars', mask: 'words', aria: 'none' });
    gsap.from(split.chars, { yPercent: 110 * dir, duration: 0.8, ease, stagger: 0.012 });
    gsap.fromTo(num, { yPercent: 100 * dir }, { yPercent: 0, duration: 0.8, ease, overwrite: true });
  };

  const reset = () => {
    split?.revert();
    cards[active]?.classList.remove('is-active');
    active = -1;
    num.textContent = pad(1);
    caption.textContent = captions[0];
    section.classList.remove('is-live', 'is-pinned');
  };

  section.classList.add('is-live');
  show(0);
  rise($('#work-title'), 'chars');
  follow($('.b-reel-head p', section), section, 'top 70%');

  if (!wide) {
    // Phones: native swipe. The counter, caption and rail follow the snapped card.
    let frame = 0;
    const update = () => {
      frame = 0;
      const x = strip.scrollLeft;
      const max = strip.scrollWidth - strip.clientWidth;
      const origin = cards[0].offsetLeft;
      let best = 0;
      if (max > 0 && x >= max - 2) best = cards.length - 1;
      else
        cards.forEach((card, i) => {
          if (Math.abs(card.offsetLeft - origin - x) < Math.abs(cards[best].offsetLeft - origin - x)) best = i;
        });
      rail.style.transform = `scaleX(${max > 0 ? x / max : 0})`;
      show(best);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    strip.addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    update();
    wipe(frames, 'inset(0% 0% 0% 100%)', strip, 'top 85%', { stagger: 0.1 });

    return () => {
      strip.removeEventListener('scroll', onScroll);
      removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
      rail.style.transform = '';
      reset();
    };
  }

  section.classList.add('is-pinned');
  strip.removeAttribute('tabindex');

  // Card centres along the track, measured on every refresh.
  let centres: number[] = [];
  const distance = () => Math.max(0, track.scrollWidth - section.clientWidth);
  const measure = () => {
    centres = cards.map((card) => strip.offsetLeft + card.offsetLeft + card.offsetWidth / 2);
  };

  // The active film is the one nearest a focus point that travels from the first film to the last,
  // so 01 opens the reel, 08 closes it, and each film gets an even share of the scroll.
  const pick = (progress: number) => {
    const from = centres[0];
    const target = from + progress * (centres[centres.length - 1] - from);
    let best = 0;
    centres.forEach((c, i) => {
      if (Math.abs(c - target) < Math.abs(centres[best] - target)) best = i;
    });
    show(best);
  };

  // Scroll velocity leans the frames (±5° at most) and dips their scale; both ease back to rest.
  const skew = gsap.quickSetter(cards, 'skewX', 'deg');
  const scale = gsap.quickSetter(cards, 'scale');
  const clamp = gsap.utils.clamp(-5, 5);
  const lean = { v: 0 };
  const apply = () => {
    skew(lean.v);
    scale(1 - Math.abs(lean.v) * 0.008);
  };
  const onVelocity = (self: ScrollTrigger) => {
    const v = clamp(self.getVelocity() / -350);
    if (Math.abs(v) <= Math.abs(lean.v)) return;
    lean.v = v;
    gsap.to(lean, { v: 0, duration: 0.9, ease: 'power3', overwrite: true, onUpdate: apply });
  };

  // The track moves across the whole pin, so there is no dead scroll at either end.
  // 1.35 px of scroll per px of travel gives each film weight and a real moment on screen.
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    onUpdate: () => pick(tl.progress()),
    scrollTrigger: {
      trigger: section,
      pin: true,
      start: 'top top',
      end: () => `+=${Math.round(distance() * 1.35)}`,
      scrub: 0.8,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onRefresh: measure,
      onUpdate: onVelocity,
      onToggle: (self) => {
        track.style.willChange = self.isActive ? 'transform' : '';
      },
    },
  });
  tl.to(track, { x: () => -distance() }).fromTo(rail, { scaleX: 0 }, { scaleX: 1 }, 0);
  measure();

  // The frames slide in and open from the right as the reel arrives.
  const arrive = { trigger: section, start: 'top 65%', once: true };
  gsap.from(cards, { x: () => innerWidth * 0.15, duration: 1.6, ease, stagger: 0.08, scrollTrigger: arrive });
  wipe(frames, 'inset(0% 0% 0% 100%)', section, 'top 65%', { duration: 1.4, stagger: 0.08 });

  return () => {
    gsap.killTweensOf(lean);
    gsap.set(cards, { clearProps: 'transform' });
    track.style.willChange = '';
    strip.setAttribute('tabindex', '0');
    reset();
  };
}

function pkg() {
  const section = $('[data-pkg]');
  if (!section) return;
  rise($('#package-title'), 'lines');
  wipe($$('.b-terms li', section), 'inset(0% 100% 0% 0%)', $('.b-terms', section), 'top 80%', { stagger: 0.12 });
  follow($$('.b-pkg-more > *', section), $('.b-pkg-more', section), 'top 90%');

  // Shutters: each photo opens from its horizontal centre line, row by row as the rows arrive.
  const photos = $$('.b-sheet img', section);
  gsap.set(photos, { clipPath: 'inset(50% 0% 50% 0%)' });
  ScrollTrigger.batch(photos, {
    start: 'top 88%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { clipPath: shown, duration: 1.1, ease, stagger: 0.09, clearProps: 'clipPath' }),
  });
}

function month(wide: boolean): Undo {
  const section = $('[data-month]');
  if (!section) return;
  const items = $$('.b-steps li', section);
  const ticks = $$('.b-tick', section);
  const note = $('.b-month-note', section);

  if (!wide) {
    // Phones: a static list of large words, each wiping in as it arrives.
    rise($('#month-title'), 'lines');
    items.forEach((item) => wipe([item], 'inset(0% 100% 0% 0%)', item, 'top 90%'));
    follow(note, note);
    return;
  }

  // A pinned scene. One wipe edge sweeps left to right: behind it the next step (number and word),
  // ahead of it the last. Each step then rests, fully shown, for about 40% of its segment.
  section.classList.add('is-scene');
  gsap.set(items, { clipPath: (i: number) => (i ? 'inset(0% 100% 0% 0%)' : shown) });
  gsap.set(ticks.slice(1), { scaleX: 0 });

  const hold = 0.7;
  const tl = gsap.timeline({
    defaults: { duration: 1, ease: 'power3.inOut' },
    scrollTrigger: { trigger: section, pin: true, start: 'top top', end: '+=260%', scrub: 1, anticipatePin: 1 },
  });
  tl.to({}, { duration: hold });
  items.slice(1).forEach((item, k) => {
    tl.to(items[k], { clipPath: 'inset(0% 0% 0% 100%)' })
      .to(item, { clipPath: shown }, '<')
      .to(ticks[k + 1], { scaleX: 1 }, '<')
      .to({}, { duration: hold });
  });
  if (note) tl.from(note, { y: 32, opacity: 0, ease }, '+=0.2');
  tl.to({}, { duration: 0.5 });

  rise($('#month-title'), 'lines');
  // The first word lands as the scene arrives.
  wipe([...items[0].children], 'inset(0% 100% 0% 0%)', section, 'top 40%', { duration: 1.4, stagger: 0.1 });

  return () => section.classList.remove('is-scene');
}

function why() {
  const section = $('[data-why]');
  if (!section) return;
  // Letterbox bars open to nothing as the section enters, as if the film went full screen.
  gsap.fromTo(
    $$('.b-why-bar', section),
    { scaleY: 1 },
    { scaleY: 0, ease: 'none', scrollTrigger: { trigger: section, start: 'top 80%', end: 'top 10%', scrub: 0.5 } },
  );
  // The film drifts slower than the page, inside its 8% overscan.
  gsap.fromTo(
    $('.b-why-film', section),
    { yPercent: -6 },
    { yPercent: 6, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true } },
  );
  rise($('#why-title'), 'words', 'top 88%');
  const text = $('.b-why-copy p', section);
  follow(text, text, 'top 92%');
}

function contact() {
  const section = $('[data-contact]');
  if (!section) return;
  rise($('#contact-title'), 'lines');
  const text = $('.b-contact-copy p', section);
  follow(text, text);
  const actions = $('[data-contact-actions]', section);
  follow($$('.button', actions ?? section), actions, 'top 96%');

  // Curtain: the bao film rises into view while its footage settles from 1.2.
  const film = $('.b-contact-film', section);
  if (!film) return;
  gsap
    .timeline({ scrollTrigger: { trigger: film, start: 'top 80%', once: true } })
    .fromTo(film, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: shown, duration: 1.6, ease: 'expo.inOut', clearProps: 'clipPath' })
    .fromTo(film.querySelectorAll('img, video'), { scale: 1.2 }, { scale: 1, duration: 2, ease, clearProps: 'transform' }, 0);
}

ready(() => {
  gsap.matchMedia().add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      // Pinned scenes need room; phones and short landscape screens keep native scroll.
      wide: '(min-width: 700px) and (min-height: 560px)',
    },
    (context) => {
      const { motion, wide } = context.conditions as { motion: boolean; wide: boolean };
      if (!motion) return;
      // In page order, so each pin's spacing is known to the triggers below it.
      const undo = [reel(wide), pkg(), month(wide), why(), contact()];
      return () => undo.forEach((fn) => fn?.());
    },
  );
});
