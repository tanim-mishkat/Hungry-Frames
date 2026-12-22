// Smooth anchor scrolling starts on click, so direct links land before media attaches.
document.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('a[href^="#"]')) {
    document.documentElement.classList.add('smooth-scroll');
  }
});

// Phones: the WhatsApp button follows along whenever no other one is in view and the menu is shut.
const dock = document.querySelector<HTMLElement>('[data-dock]');
const others = document.querySelectorAll('main [data-enquiry], [data-footer-actions]');

if (dock) {
  const visible = new Set<Element>();
  const update = () => {
    const page = document.documentElement.classList;
    dock.inert = visible.size > 0 || page.contains('menu-open') || page.contains('viewer-open');
  };
  const observer = new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio >= 0.45) visible.add(target);
      else visible.delete(target);
    }
    update();
  }, { threshold: 0.45 });
  others.forEach((element) => observer.observe(element));
  document.addEventListener('menuchange', update);
  document.addEventListener('viewerchange', update);
}
