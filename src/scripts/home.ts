// Motion for the sections below the hero. The CSS layout is the final state: this only sets start
// states and animates to them. Reveals play as they enter and reverse when you scroll back above them.
// Reduced motion keeps the static layout.
import { gsap, ScrollTrigger, SplitText, ready } from './motion';

type Start = string | (() => string);

const ease = 'expo.out';
const shown = 'inset(0% 0% 0% 0%)';
const fromLeft = 'inset(0% 100% 0% 0%)';
// Line icons carry pathLength="1". A "1 2" dash pushed just past the start hides the stroke with no cap dot.
const undrawn = { attr: { 'stroke-dasharray': '1 2', 'stroke-dashoffset': 1.01 } };
const drawn = { attr: { 'stroke-dasharray': '1 2', 'stroke-dashoffset': 0 } };

const one = (selector: string, root: ParentNode = document) => root.querySelector<HTMLElement>(selector);
const all = (selector: string, root: ParentNode = document) => [...root.querySelectorAll<HTMLElement>(selector)];
const paths = (root: ParentNode) => [...root.querySelectorAll('path')];
const toggle = (trigger: Element, start: Start = 'top 85%'): ScrollTrigger.Vars => ({
  trigger,
  start,
  toggleActions: 'play none none reverse',
});

// Lines or words rise out of masks. autoSplit re-splits on resize and rebuilds the tween.
function reveal(targets: HTMLElement[], trigger: Element, start: Start = 'top 85%', type: 'lines' | 'words' = 'lines') {
  if (!targets.length) return;
  SplitText.create(targets, {
    type,
    mask: type,
    linesClass: 'split-line',
    wordsClass: 'split-word',
    autoSplit: true,
    onSplit: (self) =>
      gsap.from(self[type], {
        yPercent: 115,
        duration: 1.1,
        ease,
        stagger: type === 'words' ? 0.05 : 0.09,
        scrollTrigger: toggle(trigger, start),
      }),
  });
}

// Supporting copy and buttons settle up into place.
function lift(targets: Element[], trigger: Element, start: Start = 'top 88%', delay = 0) {
  if (!targets.length) return;
  gsap.from(targets, { y: 28, opacity: 0, duration: 1, delay, ease, stagger: 0.1, scrollTrigger: toggle(trigger, start) });
}

// A clip-path wipe from `from` to fully shown. Returns its timeline so a line icon can draw with it.
function wipe(targets: Element[], from: string, trigger: Element, start: Start = 'top 85%', vars: gsap.TweenVars = {}) {
  return gsap
    .timeline({ scrollTrigger: toggle(trigger, start) })
    .fromTo(targets, { clipPath: from }, { clipPath: shown, duration: 1.3, ease, ...vars });
}

// The line icons inside root draw in, at `at` on the timeline.
function draw(tl: gsap.core.Timeline, root: ParentNode, at: gsap.Position, duration = 1.2) {
  return tl.fromTo(paths(root), undrawn, { ...drawn, duration, ease: 'power3.out' }, at);
}

// The terms stay put while the photo columns pass at different speeds. Each term's rule draws
// across, its icon draws in, and its line rises.
function packageScene(desktop: boolean) {
  const section = one('#package');
  if (!section) return;

  reveal(all('h2', section), section, 'top 80%');

  const terms = one('.pkg-terms', section);
  if (terms) {
    const tl = gsap.timeline({ scrollTrigger: toggle(terms, 'top 82%') });
    all('li', terms).forEach((row, i) => {
      const at = i * 0.12;
      tl.from(all('.rule', row), { scaleX: 0, duration: 1.2, ease }, at)
        .from(all('.mask > span', row), { yPercent: 110, duration: 1.1, ease }, at + 0.15);
      draw(tl, row, at + 0.1);
    });
  }

  const more = one('.pkg-more', section);
  if (more) lift([more], more, 'top 92%');

  const photos = one('.pkg-photos', section);
  if (!photos) return;
  // Photos sharing a left edge form a column: two on phones, three above.
  const tiles = all('li', photos);
  const lefts = [...new Set(tiles.map((tile) => tile.offsetLeft))].sort((a, b) => a - b);
  const travel = lefts.length === 2 ? [12, 36] : desktop ? [56, 16, 88] : [32, 12, 52];
  lefts.forEach((left, col) => {
    const y = travel[col] ?? 0;
    gsap.fromTo(
      tiles.filter((tile) => tile.offsetLeft === left),
      { y },
      { y: -y, ease: 'none', scrollTrigger: { trigger: photos, start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  });
  for (const img of all('img', photos)) {
    gsap.from(img, { scale: 1.08, opacity: 0, duration: 1.4, ease, scrollTrigger: toggle(img, 'top 94%') });
  }
}

// Wide screens: a pinned scene showing one step at a time. Crossing a step's share of the pin plays
// the change in full (one wipe edge sweeps the last film and word out and the next in, the icon draws, the
// ticks follow), and crossing back plays it the other way, so any scroll stop rests on a whole step.
// Phones: a list of film cards, each wiping in as it arrives. films.ts plays only the steps a wipe has uncovered.
function monthScene(wide: boolean) {
  const section = one('#month');
  if (!section) return;
  const items = all('.month-step', section);
  const ticks = all('.month-tick', section);
  const note = one('.month-note', section);

  reveal(all('h2', section), section, 'top 80%');

  if (!wide) {
    items.forEach((item) => draw(wipe([item], fromLeft, item, 'top 90%'), item, 0.15));
    if (note) lift([note], note);
    return;
  }

  section.classList.add('is-scene');
  gsap.set(items, { clipPath: (i: number) => (i ? fromLeft : shown) });
  gsap.set(ticks.slice(1), { scaleX: 0 });

  const wipedOut = 'inset(0% 0% 0% 100%)';
  const noteIn = note ? gsap.from(note, { y: 32, opacity: 0, duration: 0.8, ease, paused: true }) : null;

  // Every step heads straight for its place: earlier ones wiped out to the right, later ones hidden
  // to the left, the target shown. overwrite stops an unfinished change fighting the new one, and a
  // skipped step only moves between hidden states (its two insets always sum to 100%).
  let current = 0;
  const show = (target: number) => {
    const vars = { duration: 0.9, ease: 'power3.inOut', overwrite: true } as const;
    items.forEach((item, i) => gsap.to(item, { ...vars, clipPath: i === target ? shown : i < target ? wipedOut : fromLeft }));
    ticks.forEach((tick, i) => i && gsap.to(tick, { ...vars, scaleX: i <= target ? 1 : 0 }));
    gsap.fromTo(paths(items[target]), undrawn, { ...drawn, duration: 1, ease: 'power3.out', overwrite: true });
  };
  // The pin splits into equal shares per step, with a little extra on the last for the note.
  const sync = (progress: number) => {
    const target = Math.min(items.length - 1, Math.floor(progress * (items.length + 0.4)));
    if (target !== current) show((current = target));
    if (noteIn) {
      if (progress > 0.86) noteIn.play();
      else noteIn.reverse();
    }
  };
  ScrollTrigger.create({
    trigger: section,
    pin: true,
    start: 'top top',
    end: () => `+=${innerHeight * 2.8}`,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => sync(self.progress),
    onRefresh: (self) => sync(self.progress),
  });

  // The first step lands as the scene arrives.
  draw(wipe(all('.month-label > *', items[0]), fromLeft, section, 'top 40%', { duration: 1.4, stagger: 0.1 }), items[0], 0.2);

  // The step tweens start from scroll callbacks, outside the media context, so clear them here.
  return () => {
    section.classList.remove('is-scene');
    gsap.killTweensOf([...items, ...ticks, ...items.flatMap(paths)]);
    gsap.set([...items, ...ticks], { clearProps: 'clipPath,transform' });
  };
}

// The dining room opens from a small centred card to full bleed. The heading rises word by word and
// its line settles as the frame finishes opening, on the same scroll, so the text never shows early or late.
function whyScene(phone: boolean) {
  const section = one('.why');
  const media = one('.why-media');
  if (!section || !media) return;

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${innerHeight * (phone ? 0.6 : 1)}`,
      pin: true,
      scrub: 0.6,
      invalidateOnRefresh: true,
    },
  });
  tl.fromTo(
    media,
    { clipPath: phone ? 'inset(24% 8% 24% 8%)' : 'inset(24% 30% 24% 30%)' },
    { clipPath: shown, duration: 1, ease: 'power2.inOut' },
  );
  const title = one('h2', section);
  if (title) {
    // Words do not depend on layout, so one split serves every width.
    const { words } = SplitText.create(title, { type: 'words', mask: 'words', wordsClass: 'split-word' });
    tl.from(words, { yPercent: 115, duration: 0.45, stagger: 0.05, ease: 'power3.out' }, 0.6);
  }
  const text = one('p', section);
  if (text) tl.from(text, { y: 28, opacity: 0, duration: 0.4, ease: 'power3.out' }, 0.85);
  tl.to({}, { duration: 0.25 });
}

// A curtain opens the bao film while its footage settles from 1.15 and drifts slower than the frame.
// It rests at 1.1, so the drift never shows an edge.
function contactScene(desktop: boolean) {
  const section = one('#contact');
  if (!section) return;

  reveal(all('h2', section), section, 'top 80%');
  const actions = one('[data-contact-actions]', section);
  if (actions) lift([...actions.children], actions, 'top 95%', 0.3);

  const film = one('.contact-film', section);
  if (!film) return;
  const media = all('img, video', film);
  const drift = desktop ? 4.5 : 2.5;
  wipe([film], 'inset(100% 0% 0% 0%)', film, 'top 92%', { duration: 1.6 }).fromTo(
    media,
    { scale: 1.15 },
    { scale: 1.1, duration: 2.2, ease },
    0,
  );
  gsap.fromTo(
    media,
    { yPercent: -drift },
    { yPercent: drift, ease: 'none', scrollTrigger: { trigger: film, start: 'top bottom', end: 'bottom top', scrub: true } },
  );
}

// The mark's corners close in, its recording light comes on, then the wordmark rises beside it.
function footerScene() {
  const footer = one('[data-footer]');
  const logo = one('.footer-logo');
  if (!footer || !logo) return;
  const shift = [-8, 8, 8, -8]; // top-left, top-right, bottom-right, bottom-left, in mark units
  gsap.timeline({ scrollTrigger: toggle(footer, 'top 90%') })
    .from(all('.mark-bracket', logo), {
      x: (i) => shift[i], y: (i) => (i < 2 ? -8 : 8), opacity: 0, duration: 0.9, ease,
    }, 0)
    .from(one('.mark-dot', logo), { scale: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(2.2)' }, 0.55)
    .from(all('.footer-word > span', footer), { yPercent: 110, duration: 1.1, ease }, 0.3)
    .from(all('.footer-row, .footer-line', footer), { y: 20, opacity: 0, duration: 1, ease, stagger: 0.1 }, 0.6);
}

ready(() => {
  gsap.matchMedia().add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      phone: '(max-width: 699px)',
      // Pinned month scene needs room; phones and short landscape screens get the list.
      wide: '(min-width: 700px) and (min-height: 560px)',
      desktop: '(min-width: 1024px)',
    },
    (context) => {
      const { motion = false, phone = false, wide = false, desktop = false } = context.conditions ?? {};
      if (!motion) return;
      // Created in page order, so each pin's spacing is known to the triggers below it.
      packageScene(desktop);
      const undoMonth = monthScene(wide);
      whyScene(phone);
      contactScene(desktop);
      footerScene();
      return () => undoMonth?.();
    },
  );
});
