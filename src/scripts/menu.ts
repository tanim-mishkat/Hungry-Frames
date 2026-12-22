// The browser animates the menu. This script manages scroll and focus.
const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('[data-menu-button]');
const sheet = document.querySelector<HTMLElement>('[data-menu]');

if (button && sheet) {
  const page = [...document.querySelectorAll<HTMLElement>('main, [data-footer]')];
  const firstLink = sheet.querySelector('a');
  let open = false;

  const setOpen = (next: boolean) => {
    open = next;
    button.setAttribute('aria-expanded', String(next));
    page.forEach((element) => { element.inert = next; });
    root.classList.toggle('menu-open', next);
    sheet.inert = !next;
    sheet.hidden = !next;
    if (next) firstLink?.focus({ preventScroll: true });
    else button.focus({ preventScroll: true });
    document.dispatchEvent(new Event('menuchange'));
  };

  button.hidden = false;
  button.addEventListener('click', () => setOpen(!open));
  document.addEventListener('click', (event) => {
    if (!open || !(event.target instanceof Element)) return;
    const link = event.target.closest('a');
    if (link && (sheet.contains(link) || link.matches('[href^="#"]'))) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (open && event.key === 'Escape') setOpen(false);
  });
  matchMedia('(min-width: 700px)').addEventListener('change', (event) => {
    if (!event.matches || !open) return;
    setOpen(false);
    document.querySelector<HTMLElement>('.header nav a')?.focus({ preventScroll: true });
  });
}

export {};
