// Behaviour from components/actions.md: ripple, the standard button group, the FAB menu icon and
// the extended FAB shrinking on scroll.
(() => {
  document.addEventListener('pointerdown', (event) => {
    const el = event.target.closest('.state');
    if (!el || el.disabled) return;
    const box = el.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    const layer = el.appendChild(document.createElement('span'));
    layer.className = 'ripple';
    layer.setAttribute('aria-hidden', 'true');
    const dot = layer.appendChild(document.createElement('i'));
    dot.style.cssText = `left:${x}px;top:${y}px;--size:${2 * Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y))}px`;
    setTimeout(() => layer.remove(), 500);
  });

  // Standard group: the pressed button grows by 15% and the neighbours shrink by the same amount.
  let pressed = [];
  const release = () => {
    for (const el of pressed) el.style.width = `${el.dataset.width}px`;
    const done = pressed;
    pressed = [];
    setTimeout(() => done.forEach((el) => !pressed.includes(el) && el.style.removeProperty('width')), 400);
  };
  document.addEventListener('pointerdown', (event) => {
    const button = event.target.closest('.group-standard > *');
    if (!button) return;
    const all = [...button.parentElement.children];
    for (const el of all) {
      el.dataset.width = el.offsetWidth;
      el.style.width = `${el.offsetWidth}px`;
    }
    const at = all.indexOf(button);
    const neighbours = [all[at - 1], all[at + 1]].filter(Boolean);
    const extra = button.offsetWidth * 0.15;
    requestAnimationFrame(() => {
      button.style.width = `${Number(button.dataset.width) + extra}px`;
      for (const el of neighbours) el.style.width = `${el.dataset.width - extra / neighbours.length}px`;
    });
    pressed = all;
  });
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);

  // The FAB menu's FAB turns into the close button.
  for (const button of document.querySelectorAll('.fab-menu > .fab')) {
    new MutationObserver(() => {
      const open = button.getAttribute('aria-expanded') === 'true';
      button.querySelector('.icon').textContent = open ? 'close' : button.dataset.icon;
    }).observe(button, { attributeFilter: ['aria-expanded'] });
  }

  // An extended FAB shrinks while scrolling down and grows back going up.
  for (const area of document.querySelectorAll('[data-shrinks]')) {
    let last = 0;
    area.addEventListener('scroll', () => {
      document.getElementById(area.dataset.shrinks).classList.toggle('shrunk', area.scrollTop > last);
      last = area.scrollTop;
    });
  }
})();
