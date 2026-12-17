// Phones: the WhatsApp button follows along whenever no other one is in view.
const dock = document.querySelector<HTMLElement>('[data-dock]');
const others = [document.querySelector('[data-hero-action]'), document.querySelector('[data-contact]')];

if (dock) {
  const visible = new Set<Element>();
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
    }
    dock.inert = visible.size > 0;
  });
  others.forEach((element) => element && observer.observe(element));
}
