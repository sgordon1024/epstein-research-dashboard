'use strict';
(() => {
  const toggle = document.getElementById('site-menu');
  const sidebar = document.getElementById('site-sidebar');
  const narrow = matchMedia('(max-width: 780px)');
  let desktopOpen = true, mobileOpen = false;
  try { desktopOpen = localStorage.getItem('public-record-menu') !== 'closed'; } catch {}
  function apply() {
    const open = narrow.matches ? mobileOpen : desktopOpen;
    if (!open && sidebar.contains(document.activeElement)) toggle.focus();
    sidebar.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('menu-closed', !open);
  }
  function setOpen(open) {
    if (narrow.matches) mobileOpen = open;
    else {
      desktopOpen = open;
      try { localStorage.setItem('public-record-menu', open ? 'open' : 'closed'); } catch {}
    }
    apply();
    window.dispatchEvent(new Event('resize'));
  }
  toggle.hidden = false;
  toggle.addEventListener('click', () => setOpen(sidebar.hidden));
  sidebar.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && narrow.matches && link.pathname === location.pathname && link.hash) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && narrow.matches && !sidebar.hidden) setOpen(false);
  });
  narrow.addEventListener('change', apply);
  function markSection() {
    const links = [...sidebar.querySelectorAll('a')].filter(link => link.pathname === location.pathname);
    const active = links.find(link => link.hash && link.hash === location.hash) || links.find(link => !link.hash) || links[0];
    for (const link of links) {
      if (link === active) link.setAttribute('aria-current', link.hash === location.hash && link.hash ? 'location' : 'page');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('hashchange', markSection);
  apply();
  markSection();
})();
