// The header's hairline appears after the hero. Smooth anchor scrolling starts on click
// so a cold link to a lower section can land before any offscreen films start loading.
const header = document.querySelector<HTMLElement>('[data-header]');
const cue = document.querySelector('.scroll-cue');

document.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('a[href^="#"]')) {
    document.documentElement.classList.add('smooth-scroll');
  }
});

if (header && cue) {
  // Solid while the cue is even partly behind or above the header; a cue below the fold does not count.
  new IntersectionObserver(
    ([entry]) => {
      const top = entry.rootBounds?.top ?? 0;
      header.classList.toggle('is-solid', entry.intersectionRatio < 1 && entry.boundingClientRect.top < top + 1);
    },
    { rootMargin: `-${header.offsetHeight}px 0px 0px 0px`, threshold: 1 },
  ).observe(cue);
}

// Phones: the WhatsApp button follows along whenever no other one is in view and the menu is shut.
const dock = document.querySelector<HTMLElement>('[data-dock]');
const others = document.querySelectorAll('[data-hero-action], [data-package-action], [data-contact-actions], [data-footer-actions]');

if (dock) {
  const visible = new Set<Element>();
  const update = () => {
    const page = document.documentElement.classList;
    dock.inert = visible.size > 0 || page.contains('menu-open') || page.contains('viewer-open');
  };
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
    }
    update();
  });
  others.forEach((element) => observer.observe(element));
  document.addEventListener('menuchange', update);
  document.addEventListener('viewerchange', update);
}
