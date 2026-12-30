// Behaviour from components/containment.md: carousel item sizes, list keyboard and selection,
// sheet heights.
(() => {
  // Multi-browse and hero. Each position is a set of widths that fills the carousel exactly; moving
  // blends one position into the next, so items grow and shrink as they travel. Drag, swipe, a
  // horizontal wheel and the arrow keys all move it.
  for (const carousel of document.querySelectorAll('.carousel.multi, .carousel.hero')) {
    const items = [...carousel.children];
    const hero = carousel.classList.contains('hero');
    const GAP = 8;
    const SMALL = 48;
    carousel.classList.add('keyed');
    let states = [];
    let at = 0;
    const layout = () => {
      const space = carousel.clientWidth - 32;
      // One state: the widths of the visible run, starting at item `from`.
      const state = (from, run) => items.map((_, x) => run[x - from] ?? 0);
      states = [];
      if (hero) {
        const two = space - SMALL - GAP;
        const three = space - 2 * (SMALL + GAP);
        states.push(state(0, [two, SMALL]));
        for (let x = 0; x < items.length - 2; x++) states.push(state(x, [SMALL, three, SMALL]));
        states.push(state(items.length - 2, [SMALL, two]));
      } else {
        const count = Math.max(1, Math.floor((space - SMALL - 120) / 190));
        const rest = space - SMALL - (count + 1) * GAP;
        const large = rest / (count + 0.6);
        const run = [...Array(count).fill(large), rest - count * large, SMALL];
        const last = items.length - run.length;
        for (let x = 0; x <= last; x++) states.push(state(x, run));
        // At the end the small and medium items move to the start, so the last items can grow.
        states.push(state(last, [SMALL, ...run.slice(0, count), run[count]]));
        states.push(state(last, [SMALL, run[count], ...run.slice(0, count)]));
      }
      draw();
    };
    const draw = () => {
      at = Math.max(0, Math.min(states.length - 1, at));
      const low = Math.floor(at);
      const high = Math.min(states.length - 1, low + 1);
      const t = at - low;
      let x = 16;
      items.forEach((item, n) => {
        const width = states[low][n] * (1 - t) + states[high][n] * t;
        const shown = Math.min(1, width / SMALL);
        item.style.left = `${x}px`;
        item.style.width = `${width}px`;
        item.style.visibility = width < 1 ? 'hidden' : 'visible';
        item.querySelector('span').style.opacity = width > 90 ? 1 : 0;
        x += width + GAP * shown;
      });
    };
    const settle = () => {
      carousel.classList.remove('dragging');
      at = Math.round(at);
      draw();
    };
    let start = null;
    let moved = false;
    carousel.addEventListener('pointerdown', (event) => {
      start = { x: event.clientX, at };
      moved = false;
    });
    addEventListener('pointermove', (event) => {
      if (!start) return;
      const distance = start.x - event.clientX;
      if (Math.abs(distance) > 4) moved = true;
      if (!moved) return;
      carousel.classList.add('dragging');
      at = start.at + distance / 160;
      draw();
    });
    const end = () => {
      if (!start) return;
      start = null;
      settle();
    };
    addEventListener('pointerup', end);
    addEventListener('pointercancel', end);
    carousel.addEventListener('click', (event) => moved && event.stopPropagation(), true);
    let timer;
    carousel.addEventListener('wheel', (event) => {
      const distance = event.shiftKey ? event.deltaY || event.deltaX : event.deltaX;
      if (!distance || (!event.shiftKey && Math.abs(event.deltaX) < Math.abs(event.deltaY))) return;
      event.preventDefault();
      carousel.classList.add('dragging');
      at += distance / 160;
      draw();
      clearTimeout(timer);
      timer = setTimeout(settle, 120);
    }, { passive: false });
    // The focused item is brought into view at full size.
    carousel.addEventListener('focusin', (event) => {
      const n = items.indexOf(event.target.closest('li'));
      if (n < 0 || !event.target.matches(':focus-visible')) return;
      at = Math.min(n, states.length - 1);
      settle();
    });
    addEventListener('resize', layout);
    layout();
  }

  // Uncontained: dragging with a mouse scrolls it, as a swipe does on touch.
  for (const carousel of document.querySelectorAll('.carousel.uncontained')) {
    let start = null;
    carousel.addEventListener('pointerdown', (event) => event.pointerType === 'mouse' && (start = { x: event.clientX, left: carousel.scrollLeft }));
    addEventListener('pointermove', (event) => {
      if (!start) return;
      carousel.classList.add('dragging');
      carousel.scrollLeft = start.left + start.x - event.clientX;
    });
    addEventListener('pointerup', () => {
      start = null;
      carousel.classList.remove('dragging');
    });
  }

  // Lists and carousels: arrows move between items and wrap.
  document.addEventListener('keydown', (event) => {
    const container = event.target.closest('[data-arrows]');
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
    if (!container || !step) return;
    event.preventDefault();
    const items = [...container.querySelectorAll('[role="option"], button')];
    items[(items.indexOf(event.target) + step + items.length) % items.length].focus();
  });

  // A selectable list is a listbox of options.
  const select = (option) => {
    const box = option.closest('[role="listbox"]');
    const multi = box.getAttribute('aria-multiselectable') === 'true';
    for (const other of box.querySelectorAll('[role="option"]')) {
      if (!multi) {
        other.setAttribute('aria-selected', other === option);
        other.tabIndex = other === option ? 0 : -1;
      }
    }
    if (multi) option.setAttribute('aria-selected', option.getAttribute('aria-selected') !== 'true');
    for (const other of box.querySelectorAll('[role="option"]')) {
      const mark = other.querySelector('[data-mark]');
      const on = other.getAttribute('aria-selected') === 'true';
      if (mark) mark.textContent = multi ? (on ? 'check_box' : 'check_box_outline_blank') : on ? 'radio_button_checked' : 'radio_button_unchecked';
    }
  };
  document.addEventListener('click', (event) => {
    const option = event.target.closest('[role="option"]');
    if (option) select(option);
    const close = event.target.closest('[data-close]');
    if (close?.closest('dialog')) close.closest('dialog').close();
    // The scrim closes a modal sheet.
    if (event.target.matches('dialog.sheet, dialog.side-sheet')) {
      const box = event.target.getBoundingClientRect();
      if (event.clientY < box.top || event.clientX < box.left) event.target.close();
    }
  });
  document.addEventListener('keydown', (event) => {
    const option = event.target.closest('[role="option"]');
    if (option && (event.key === ' ' || event.key === 'Enter')) {
      event.preventDefault();
      select(option);
    }
  });

  // The drag handle steps through the sheet's heights; dragging it down closes the sheet.
  for (const handle of document.querySelectorAll('dialog .handle-button')) {
    const sheet = handle.closest('dialog');
    let start = null;
    let dragged = false;
    handle.addEventListener('pointerdown', (event) => {
      start = event.clientY;
      dragged = false;
      handle.setPointerCapture(event.pointerId);
    });
    handle.addEventListener('pointerup', (event) => {
      const distance = event.clientY - start;
      if (Math.abs(distance) < 24) return;
      dragged = true;
      if (distance < 0) sheet.classList.add('tall');
      else if (sheet.classList.contains('tall')) sheet.classList.remove('tall');
      else sheet.close();
    });
    handle.addEventListener('click', () => {
      if (!dragged) sheet.classList.toggle('tall');
      dragged = false;
    });
  }
})();

// A standard sheet's handle moves between its two heights.
for (const handle of document.querySelectorAll('[data-collapse]')) {
  handle.addEventListener('click', () => handle.setAttribute('aria-expanded', !handle.parentElement.classList.toggle('collapsed')));
}
