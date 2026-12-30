// Plain tooltips, one at a time (components/feedback.md): 4 above the element, below it in an app
// bar, gone 1.5s after the pointer leaves. Any element with a title gets one.
(() => {
  const tip = document.createElement('div');
  tip.className = 'plain-tip';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  let owner = null;
  let timer;

  const hide = () => {
    clearTimeout(timer);
    tip.hidden = true;
    owner = null;
  };
  // Rich tooltips count too: showing any tooltip closes the others.
  const closeRich = (except) => {
    for (const other of document.querySelectorAll('.tip')) {
      other.classList.toggle('dismissed', other !== except);
      if (other !== except) other.classList.remove('open');
    }
  };
  const show = (el) => {
    clearTimeout(timer);
    // The browser's own tooltip would show on top, so the title moves aside.
    if (el.title) {
      el.dataset.tip = el.title;
      el.removeAttribute('title');
    }
    closeRich(null);
    owner = el;
    tip.textContent = el.dataset.tip;
    // A modal dialog covers the page, so its tooltips live inside it.
    (el.closest('dialog[open]') ?? document.body).append(tip);
    tip.hidden = false;
    const box = el.getBoundingClientRect();
    const size = tip.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const below = el.closest('.app-bar') || box.top - size.height - 4 < 0;
    tip.style.left = `${Math.max(8, Math.min(width - size.width - 8, box.left + (box.width - size.width) / 2))}px`;
    tip.style.top = `${below ? box.bottom + 4 : box.top - size.height - 4}px`;
  };
  const leave = () => {
    clearTimeout(timer);
    timer = setTimeout(hide, 1500);
  };

  const target = (event) => event.target.closest?.('[title], [data-tip]');
  document.addEventListener('pointerover', (event) => {
    const el = target(event);
    if (el) show(el);
    const rich = event.target.closest?.('.tip');
    if (rich) {
      hide();
      closeRich(rich);
    }
  });
  document.addEventListener('pointerout', (event) => {
    if (owner && owner.contains(event.target) && !owner.contains(event.relatedTarget)) leave();
  });
  document.addEventListener('focusin', (event) => {
    const el = target(event);
    if (el && el.matches(':focus-visible')) show(el);
    const rich = event.target.closest('.tip');
    if (rich) closeRich(rich);
  });
  document.addEventListener('focusout', (event) => event.target === owner && leave());
  document.addEventListener('keydown', (event) => event.key === 'Escape' && hide());
  addEventListener('scroll', hide, true);
})();
