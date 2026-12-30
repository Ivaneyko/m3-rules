// Behaviour from components/navigation.md: the app bar filling on scroll, the rail's menu button.
(() => {
  for (const area of document.querySelectorAll('.screen-demo')) {
    area.addEventListener('scroll', () => area.querySelector('.app-bar').classList.toggle('scrolled', area.scrollTop > 0));
  }
  document.addEventListener('click', (event) => {
    const menu = event.target.closest('[data-rail]');
    if (menu) {
      const rail = document.getElementById(menu.dataset.rail);
      const open = rail.classList.toggle('expanded');
      menu.setAttribute('aria-expanded', open);
      menu.querySelector('.icon').textContent = open ? 'menu_open' : 'menu';
      const label = rail.querySelector('.fab-label');
      if (label) rail.querySelector('.fab').classList.toggle('shrunk', !open);
    }
    // A modal rail closes on a destination or the scrim.
    const modal = event.target.closest('dialog.rail-modal');
    if (modal && (event.target === modal || event.target.closest('.nav-item, .drawer-item'))) modal.close();
  });
  // Arrows move between a toolbar's controls.
  document.addEventListener('keydown', (event) => {
    const bar = event.target.closest('[role="toolbar"]');
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!bar || !step) return;
    event.preventDefault();
    const items = [...bar.querySelectorAll('button')];
    items[(items.indexOf(event.target) + step + items.length) % items.length].focus();
  });
})();
