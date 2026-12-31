const SHOW_DEMO_BOOKING = 0;
window.OrionConfig = Object.freeze({ showDemoBooking: SHOW_DEMO_BOOKING === 1 });
document.documentElement.dataset.demoBookingEnabled = String(SHOW_DEMO_BOOKING);

const menuButton = document.querySelector('[data-menu-button]');
const mobileNav = document.querySelector('[data-mobile-nav]');
if (menuButton && mobileNav) {
  const setOpen = (open, restoreFocus = false) => {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? menuButton.dataset.closeLabel : menuButton.dataset.openLabel);
    mobileNav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    if (restoreFocus) menuButton.focus();
  };
  menuButton.addEventListener('click', () => setOpen(menuButton.getAttribute('aria-expanded') !== 'true'));
  mobileNav.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') setOpen(false, true); });
  document.addEventListener('click', event => {
    if (!menuButton.contains(event.target) && !mobileNav.contains(event.target)) setOpen(false);
  });
  document.addEventListener('focusin', event => {
    if (!menuButton.contains(event.target) && !mobileNav.contains(event.target)) setOpen(false);
  });
  window.matchMedia('(min-width:981px)').addEventListener('change', () => setOpen(false));
  document.documentElement.classList.add('js-ready');
}

const report = document.querySelector('[data-report-dialog]');
if (report && typeof report.showModal === 'function') {
  document.querySelectorAll('[data-report-open]').forEach(link => link.addEventListener('click', event => {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault(); report.showModal();
  }));
  report.querySelector('[data-report-close]')?.addEventListener('click', () => report.close());
  report.addEventListener('click', event => {
    if (event.target !== report) return;
    const box = report.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) report.close();
  });
}
