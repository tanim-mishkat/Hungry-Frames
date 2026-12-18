// Design version A: Zoom grid. Work opens on one film that pulls back while the grid assembles
// around it; the scenes after it stay quieter. Reduced motion keeps the static layout.
import { gsap, ScrollTrigger, SplitText, ready } from './motion';

type Start = string | (() => string);

const one = (selector: string, root: ParentNode = document) => root.querySelector<HTMLElement>(selector);
const all = (selector: string, root: ParentNode = document) => [...root.querySelectorAll<HTMLElement>(selector)];
const headerHeight = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header')) || 0;

// Centre of el inside root, from layout offsets so transforms and pins never skew it.
function centre(el: HTMLElement, root: HTMLElement) {
  const offset = (node: HTMLElement) => {
    let x = 0;
    let y = 0;
    for (let n: HTMLElement | null = node; n; n = n.offsetParent as HTMLElement | null) {
      x += n.offsetLeft;
      y += n.offsetTop;
    }
    return { x, y };
  };
  const a = offset(el);
  const b = offset(root);
  return { x: a.x - b.x + el.offsetWidth / 2, y: a.y - b.y + el.offsetHeight / 2 };
}

// Lines or words rise out of masks. autoSplit re-splits on resize and rebuilds the tween.
function rise(targets: HTMLElement[], trigger: Element, start: Start, type: 'lines' | 'words' = 'lines') {
  if (!targets.length) return;
  SplitText.create(targets, {
    type,
    mask: type,
    autoSplit: true,
    onSplit: (split: SplitText) =>
      gsap.from(split[type], {
        yPercent: 115,
        duration: 1.1,
        ease: 'expo.out',
        stagger: type === 'words' ? 0.05 : 0.09,
        scrollTrigger: { trigger, start, toggleActions: 'play none none reverse' },
      }),
  });
}

function lift(targets: Element[], trigger: Element, start: Start = 'top 88%', delay = 0) {
  if (!targets.length) return;
  gsap.from(targets, {
    y: 28,
    opacity: 0,
    duration: 1,
    delay,
    ease: 'expo.out',
    stagger: 0.1,
    scrollTrigger: { trigger, start, toggleActions: 'play none none reverse' },
  });
}

// Focal moment: chilli prawns fill the screen height, then pull back into their slot
// while the other films fly in from beyond the edges, nearest first.
function workScene(phone: boolean) {
  const section = one('#work');
  const stage = one('[data-a-stage]');
  const lead = one('[data-a-lead] .film');
  if (!section || !stage || !lead) return;

  const avail = () => innerHeight - headerHeight();
  // The 4:5 film fills the height, but never wider than the screen or its 1080 px.
  const span = () => Math.min(1080, stage.clientWidth, avail() * 0.8);
  const distance = () => innerHeight * (phone ? 0.5 : 1.1);
  const reach = () => Math.hypot(innerWidth, innerHeight) * 0.85;
  const away = (el: HTMLElement) => {
    const a = centre(el, stage);
    const b = centre(lead, stage);
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const d = Math.hypot(dx, dy) || 1;
    return { dx: dx / d, dy: dy / d, d };
  };

  // Films visible in the pinned view fly in with the zoom; the rest arrive as they scroll in.
  const films = all('.a-cell:not([data-a-lead]) .film', stage);
  const inView = films.filter((f) => centre(f, stage).y - f.offsetHeight / 2 < avail());
  const later = films.filter((f) => !inView.includes(f));
  const far = Math.max(1, ...inView.map((f) => away(f).d));

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: stage,
      start: () => `top ${headerHeight()}px`,
      end: () => `+=${distance()}`,
      pin: true,
      scrub: 0.6,
      invalidateOnRefresh: true,
    },
  });

  tl.from(
    lead,
    {
      x: () => stage.clientWidth / 2 - centre(lead, stage).x,
      y: () => avail() / 2 - centre(lead, stage).y,
      scale: () => span() / lead.offsetWidth,
      duration: 1,
      ease: 'power3.out',
    },
    0,
  ).from(all('img, video', lead), { scale: () => Math.min(1.12, 1080 / span()), duration: 1, ease: 'power2.out' }, 0);

  for (const film of inView) {
    const { dx, d } = away(film);
    tl.from(
      film,
      {
        x: () => away(film).dx * reach(),
        y: () => away(film).dy * reach(),
        rotation: dx * 8,
        duration: 0.8,
        ease: 'expo.out',
      },
      0.1 + 0.3 * (d / far),
    );
  }

  tl.from(all('figcaption', stage), { opacity: 0, y: 12, duration: 0.3, stagger: 0.02, ease: 'power2.out' }, 0.95);

  rise(all('.a-head h2, .a-head p', stage), section, () => `top+=${distance() * 0.55} ${headerHeight()}px`);

  for (const film of later) {
    const { dx } = away(film);
    gsap.from(film, {
      x: dx * 64,
      y: 72,
      rotation: dx * 4,
      opacity: 0,
      duration: 1.1,
      ease: 'expo.out',
      scrollTrigger: { trigger: film.closest('li') ?? film, start: 'top 92%', toggleActions: 'play none none reverse' },
    });
  }
}

// The photos start as a tilted pile in the middle of their grid and deal out as you scroll.
function packageScene(phone: boolean) {
  const section = one('#package');
  if (!section) return;

  rise(all('h2', section), section, 'top 75%');
  const terms = all('.a-terms li', section);
  if (terms[0]) rise(terms, terms[0], 'top 85%');
  const more = one('.a-more', section);
  if (more) lift([...more.children], more);

  const grid = one('.a-photos', section);
  if (!grid) return;
  const tilt = [-9, 6, -4, 8, -6, 3];
  gsap.from([...grid.children], {
    x: (_i: number, el: HTMLElement) => grid.offsetWidth / 2 - el.offsetLeft - el.offsetWidth / 2,
    y: (_i: number, el: HTMLElement) => grid.offsetHeight / 2 - el.offsetTop - el.offsetHeight / 2,
    rotation: (i: number) => tilt[i % tilt.length] * (phone ? 0.6 : 1),
    scale: 0.88,
    ease: 'power3.out',
    stagger: { each: 0.12, from: 'end' },
    scrollTrigger: { trigger: grid, start: 'top 85%', end: 'center 50%', scrub: 0.6, invalidateOnRefresh: true },
  });
}

// Sticky cards: as each card slides up, the one it covers shrinks back and dims under its overlay.
function monthScene() {
  const section = one('#month');
  const list = one('.a-steps');
  if (!section || !list) return;

  rise(all('h2', section), section, 'top 75%');

  const cards = all('.a-step', list);
  const gap = () => parseFloat(getComputedStyle(list).rowGap) || 0;
  // Card positions come from heights, since a stuck card reports its stuck position.
  const offset = (i: number) => cards.slice(0, i).reduce((y, card) => y + card.offsetHeight + gap(), 0);
  cards.slice(1).forEach((next, i) => {
    gsap.to(cards[i], {
      scale: 0.92,
      '--dim': 0.65,
      ease: 'none',
      scrollTrigger: {
        trigger: list,
        start: () => `top+=${offset(i + 1)} bottom`,
        end: () => `top+=${offset(i + 1)} ${parseFloat(getComputedStyle(next).top)}px`,
        scrub: true,
        invalidateOnRefresh: true,
      },
    });
  });

  const note = one('.a-month-note', section);
  if (note) lift([note], note);
}

// The dining room opens from a small centred card to full bleed, then the heading rises word by word.
function whyScene(phone: boolean) {
  const section = one('.a-why');
  const media = one('.a-why-media');
  if (!section || !media) return;

  const distance = () => innerHeight * (phone ? 0.45 : 0.8);
  gsap
    .timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    })
    .fromTo(
      media,
      { clipPath: phone ? 'inset(24% 8% 24% 8%)' : 'inset(24% 30% 24% 30%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power2.inOut' },
    );

  rise(all('h2', section), section, () => `top+=${distance() * 0.45} top`, 'words');
  const text = one('p', section);
  if (text) lift([text], section, () => `top+=${distance() * 0.6} top`);
}

const GLYPHS = 'abcdefghijklmnopqrstuvwxyz';

// The heading scrambles in once; the bao film opens; on desktop the buttons lean towards the pointer.
function contactScene(magnetic: boolean) {
  const section = one('#contact');
  if (!section) return;
  const cleanups: (() => void)[] = [];

  const title = one('h2', section);
  if (title) {
    const text = title.textContent ?? '';
    const state = { kept: 0 };
    const noise = (kept: number) =>
      text.slice(0, kept) + text.slice(kept).replace(/\S/g, () => GLYPHS[(Math.random() * GLYPHS.length) | 0]);
    const scramble = gsap.to(state, {
      kept: text.length,
      duration: 1.3,
      ease: 'power2.out',
      paused: true,
      onUpdate: () => {
        title.textContent = noise(Math.round(state.kept));
      },
    });
    title.setAttribute('aria-label', text);
    gsap.set(title, { opacity: 0 });
    ScrollTrigger.create({
      trigger: title,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.set(title, { opacity: 1 });
        scramble.play();
      },
    });
    cleanups.push(() => {
      title.textContent = text;
      title.removeAttribute('aria-label');
    });

    lift(all('.a-contact-copy > p, [data-contact-actions]', section), title, 'top 85%', 0.45);
  }

  const film = one('.a-contact-film', section);
  if (film) {
    gsap.fromTo(
      film,
      { clipPath: 'inset(10% 10% 10% 10%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        ease: 'power2.out',
        scrollTrigger: { trigger: film, start: 'top 95%', end: 'top 45%', scrub: 0.6 },
      },
    );
  }

  if (magnetic) {
    for (const button of all('[data-contact-actions] .button', section)) {
      const toX = gsap.quickTo(button, 'x', { duration: 0.6, ease: 'power3.out' });
      const toY = gsap.quickTo(button, 'y', { duration: 0.6, ease: 'power3.out' });
      const move = (e: PointerEvent) => {
        const r = button.getBoundingClientRect();
        const x = Number(gsap.getProperty(button, 'x'));
        const y = Number(gsap.getProperty(button, 'y'));
        toX((e.clientX - (r.left - x + r.width / 2)) * 0.25);
        toY((e.clientY - (r.top - y + r.height / 2)) * 0.35);
      };
      const leave = () => {
        toX(0);
        toY(0);
      };
      button.addEventListener('pointermove', move);
      button.addEventListener('pointerleave', leave);
      cleanups.push(() => {
        button.removeEventListener('pointermove', move);
        button.removeEventListener('pointerleave', leave);
      });
    }
  }

  return () => cleanups.forEach((fn) => fn());
}

ready(() => {
  gsap.matchMedia().add(
    {
      motion: '(prefers-reduced-motion: no-preference)',
      phone: '(max-width: 699px)',
      magnetic: '(min-width: 1024px) and (hover: hover) and (pointer: fine)',
    },
    (context) => {
      const { motion = false, phone = false, magnetic = false } = context.conditions ?? {};
      if (!motion) return;
      // Created in page order, so each pin's spacing is known to the triggers below it.
      workScene(phone);
      packageScene(phone);
      monthScene();
      whyScene(phone);
      return contactScene(magnetic);
    },
  );
});
