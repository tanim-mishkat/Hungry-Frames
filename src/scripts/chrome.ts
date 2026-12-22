// Smooth anchor scrolling starts on click, so direct links land before media attaches.
document.addEventListener('click', (event) => {
  if (event.target instanceof Element && event.target.closest('a[href^="#"]')) {
    document.documentElement.classList.add('smooth-scroll');
  }
});

// Phones: keep the enquiry available without covering a reading area.
const dock = document.querySelector<HTMLElement>('[data-dock]');
const others = document.querySelectorAll('main [data-enquiry], [data-footer-actions]');

if (dock) {
  const visible = new Set<Element>();
  const reading = new Set<Element>();
  const update = () => {
    const page = document.documentElement.classList;
    dock.inert = visible.size > 0 || reading.size > 0 || page.contains('menu-open') || page.contains('viewer-open');
  };
  const observer = new IntersectionObserver((entries) => {
    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio >= 0.45) visible.add(target);
      else visible.delete(target);
    }
    update();
  }, { threshold: 0.45 });
  others.forEach((element) => observer.observe(element));

  const readingAreas = document.querySelectorAll('[data-dock-clear]');
  let readingObserver: IntersectionObserver;
  const watchReadingAreas = () => {
    readingObserver?.disconnect();
    reading.clear();
    // The bottom strip clears the button, safe area and a small reading margin.
    const top = Math.max(0, innerHeight - 120);
    readingObserver = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) reading.add(target);
        else reading.delete(target);
      }
      update();
    }, { rootMargin: `-${top}px 0px 0px 0px` });
    readingAreas.forEach((element) => readingObserver.observe(element));
  };
  watchReadingAreas();
  addEventListener('resize', watchReadingAreas);
  document.addEventListener('menuchange', update);
  document.addEventListener('viewerchange', update);
}
