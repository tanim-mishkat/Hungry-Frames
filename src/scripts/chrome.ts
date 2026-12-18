// The header takes a solid ground once the hero has passed.
const header = document.querySelector<HTMLElement>('[data-header]');
const hero = document.querySelector('[data-hero]');

if (header && hero) {
  // One pixel past the header: a jump to #work leaves the hero's edge exactly on the header's,
  // and an edge-touching intersection still counts as intersecting.
  new IntersectionObserver(
    ([entry]) => header.classList.toggle('is-solid', !entry.isIntersecting),
    { rootMargin: `-${header.offsetHeight + 1}px 0px 0px 0px` },
  ).observe(hero);
}

// Phones: the WhatsApp button follows along whenever no other one is in view.
const dock = document.querySelector<HTMLElement>('[data-dock]');
const others = document.querySelectorAll('[data-hero-action], [data-contact-actions]');

if (dock) {
  const visible = new Set<Element>();
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
    }
    dock.inert = visible.size > 0;
  });
  others.forEach((element) => observer.observe(element));
}
