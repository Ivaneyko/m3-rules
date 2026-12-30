// Behaviour from components/inputs.md.
(() => {
  const all = (selector, root = document) => [...root.querySelectorAll(selector)];

  // Menus with choices: radio or checkbox items keep their state, submenus open beside the parent.
  document.addEventListener('click', (event) => {
    const item = event.target.closest('[role="menuitemradio"], [role="menuitemcheckbox"]');
    if (item) {
      const radio = item.getAttribute('role') === 'menuitemradio';
      if (radio) for (const other of all('[role="menuitemradio"]', item.parentElement)) other.setAttribute('aria-checked', other === item);
      else item.setAttribute('aria-checked', item.getAttribute('aria-checked') !== 'true');
      for (const mark of all('[data-check]', item.parentElement)) mark.style.visibility = mark.parentElement.getAttribute('aria-checked') === 'true' ? 'visible' : 'hidden';
    }
    const parent = event.target.closest('[data-submenu]');
    if (parent) {
      const sub = document.getElementById(parent.dataset.submenu);
      sub.hidden = !sub.hidden;
      parent.setAttribute('aria-expanded', !sub.hidden);
    }
  });

  // Context menu: a secondary click opens it where the pointer is.
  for (const area of all('[data-context]')) {
    const menu = document.getElementById(area.dataset.context);
    area.addEventListener('contextmenu', (event) => {
      event.preventDefault();
      const box = area.getBoundingClientRect();
      menu.style.left = `${event.clientX - box.left}px`;
      menu.style.top = `${event.clientY - box.top}px`;
      menu.hidden = false;
    });
    document.addEventListener('click', () => (menu.hidden = true));
    document.addEventListener('keydown', (event) => event.key === 'Escape' && (menu.hidden = true));
  }

  // Select: the chosen option fills the field.
  document.addEventListener('click', (event) => {
    const option = event.target.closest('.field [role="option"]');
    if (!option || option.closest('.combo')) return;
    const anchor = option.closest('.anchor');
    const button = anchor.querySelector('.select');
    button.textContent = option.textContent;
    for (const other of all('[role="option"]', anchor)) other.setAttribute('aria-selected', other === option);
    anchor.querySelector('.menu').hidden = true;
    button.setAttribute('aria-expanded', 'false');
    button.focus();
  });

  // Text fields: clear, show password, character counter.
  document.addEventListener('click', (event) => {
    const clear = event.target.closest('.clear');
    if (clear) {
      const input = clear.closest('.box').querySelector('input');
      input.value = '';
      input.focus();
    }
    const eye = event.target.closest('[data-password]');
    if (eye) {
      const input = document.getElementById(eye.dataset.password);
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      eye.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      eye.querySelector('.icon').textContent = show ? 'visibility_off' : 'visibility';
    }
  });
  for (const counter of all('[data-counts]')) {
    const input = document.getElementById(counter.dataset.counts);
    const count = () => {
      counter.textContent = `${input.value.length}/${input.maxLength}`;
      counter.setAttribute('aria-label', `${input.value.length} of ${input.maxLength} characters entered`);
    };
    input.addEventListener('input', count);
    count();
  }

  // Checkboxes: a parent with some children checked is indeterminate.
  for (const parent of all('[data-parent]')) {
    const children = all(`[data-child="${parent.dataset.parent}"]`);
    const sync = () => {
      const on = children.filter((c) => c.checked).length;
      parent.checked = on === children.length;
      parent.indeterminate = on > 0 && on < children.length;
    };
    parent.addEventListener('change', () => {
      for (const c of children) c.checked = parent.checked;
    });
    for (const c of children) c.addEventListener('change', sync);
    sync();
  }

  // Input chips: Enter adds one, the remove button or Backspace deletes.
  for (const input of all('[data-chips]')) {
    const set = document.getElementById(input.dataset.chips);
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' && input.value.trim()) {
        event.preventDefault();
        const chip = set.appendChild(document.createElement('span'));
        chip.className = 'chip input';
        chip.tabIndex = 0;
        chip.appendChild(document.createTextNode(input.value.trim()));
        chip.insertAdjacentHTML('beforeend', `<button type="button" class="remove" aria-label="Remove"><span class="icon" aria-hidden="true">close</span></button>`);
        input.value = '';
      } else if (event.key === 'Backspace' && !input.value) {
        set.lastElementChild?.focus();
      }
    });
  }
  document.addEventListener('click', (event) => event.target.closest('.chip .remove')?.closest('.chip').remove());
  document.addEventListener('keydown', (event) => {
    if (event.target.matches('.chip.input') && (event.key === 'Backspace' || event.key === 'Delete')) event.target.remove();
  });

  // Sliders: --p (and --q for a range) follow the inputs; stops under the active track change colour.
  for (const slider of all('.slider')) {
    const inputs = all('input', slider);
    const fraction = (input) => (input.value - input.min) / (input.max - input.min);
    const update = (changed) => {
      if (slider.classList.contains('range')) {
        const [low, high] = inputs;
        if (Number(low.value) > Number(high.value)) changed.value = (changed === low ? high : low).value;
        slider.style.setProperty('--q', fraction(low));
        slider.style.setProperty('--p', fraction(high));
      } else slider.style.setProperty('--p', fraction(inputs[0]));
      for (const tick of all('.tick', slider)) tick.classList.toggle('on', Number(tick.style.getPropertyValue('--at')) < fraction(inputs[0]));
      const output = slider.querySelector('output');
      if (output) {
        const input = changed ?? inputs[0];
        output.value = input.value;
        if (slider.classList.contains('range')) output.style.left = input.classList.contains('low') ? 'var(--y)' : 'var(--x)';
      }
    };
    for (const input of inputs) input.addEventListener('input', () => update(input));
    update();
  }

  // Search: results filter as you type and are announced.
  for (const search of all('.search')) {
    const input = search.querySelector('input');
    const results = search.querySelector('.results');
    if (!results) continue;
    const filter = () => {
      let n = 0;
      for (const li of all('li', results)) n += (li.hidden = !li.textContent.toLowerCase().includes(input.value.toLowerCase())) ? 0 : 1;
      search.querySelector('[role="status"]').textContent = `${n} suggestions`;
    };
    input.addEventListener('input', filter);
    input.addEventListener('focus', () => (results.hidden = false));
    search.addEventListener('focusout', (event) => {
      if (!search.contains(event.relatedTarget) && !search.closest('dialog')) results.hidden = true;
    });
    results.addEventListener('click', (event) => {
      const item = event.target.closest('button');
      if (!item) return;
      input.value = item.querySelector('.text').textContent;
      results.hidden = true;
      search.closest('dialog')?.close();
    });
  }

  // Date pickers: a calendar with month arrows, a year list and optional range.
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  for (const picker of all('[data-calendar]')) {
    const today = new Date();
    let shown = new Date(today.getFullYear(), today.getMonth(), 1);
    let start = null;
    let end = null;
    let years = false;
    const range = picker.dataset.calendar === 'range';
    const body = picker.querySelector('.calendar');
    const label = (date) => date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const full = picker.classList.contains('full');
    const weekdays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => `<span role="columnheader">${d}</span>`).join('');
    // One month's days, each carrying its full date.
    const daysOf = (year, month) => {
      const offset = (new Date(year, month, 1).getDay() + 6) % 7;
      const days = new Date(year, month + 1, 0).getDate();
      const same = (a, b) => a && b && a.getTime() === b.getTime();
      const cells = Array.from({ length: days }, (_, x) => {
        const date = new Date(year, month, x + 1);
        const picked = same(date, start) || same(date, end);
        const between = start && end && date > start && date < end;
        return `<button type="button" data-month="${month}" data-year-of="${year}" class="state ${same(date, new Date(today.getFullYear(), today.getMonth(), today.getDate())) ? 'today' : ''} ${between ? 'in-range' : ''}" data-day="${x + 1}" aria-selected="${picked}" aria-label="${label(date)}">${x + 1}</button>`;
      });
      return '<span></span>'.repeat(offset) + cells.join('');
    };
    const draw = () => {
      const year = shown.getFullYear();
      const month = shown.getMonth();
      // A full-screen range picker scrolls months vertically instead of stepping through them.
      if (full) {
        const scroll = body.querySelector('.months')?.scrollTop ?? 0;
        body.innerHTML = `<div class="month" role="row">${weekdays}</div><div class="months">${Array.from({ length: 12 }, (_, x) => new Date(year, month + x, 1)).map((m) => `<h3>${months[m.getMonth()]} ${m.getFullYear()}</h3><div class="month" role="grid">${daysOf(m.getFullYear(), m.getMonth())}</div>`).join('')}</div>`;
        body.querySelector('.months').scrollTop = scroll;
        return;
      }
      body.innerHTML = `<div class="nav"><button type="button" class="btn text state" data-years aria-expanded="${years}">${months[month]} ${year}<span class="icon" aria-hidden="true">arrow_drop_down</span></button><span><button type="button" class="icon-btn state" data-step="-1" aria-label="Previous month"><span class="icon" aria-hidden="true">chevron_left</span></button><button type="button" class="icon-btn state" data-step="1" aria-label="Next month"><span class="icon" aria-hidden="true">chevron_right</span></button></span></div>` +
        (years
          ? `<div class="years">${Array.from({ length: 24 }, (_, x) => today.getFullYear() - 8 + x).map((y) => `<button type="button" class="state" data-year="${y}" aria-selected="${y === year}">${y}</button>`).join('')}</div>`
          : `<div class="month" role="grid">${weekdays}${daysOf(year, month)}</div>`);
    };
    body.addEventListener('click', (event) => {
      const button = event.target.closest('button');
      if (!button) return;
      event.stopPropagation();
      if (button.dataset.step) shown = new Date(shown.getFullYear(), shown.getMonth() + Number(button.dataset.step), 1);
      if ('years' in button.dataset) years = !years;
      if (button.dataset.year) {
        shown = new Date(Number(button.dataset.year), shown.getMonth(), 1);
        years = false;
      }
      if (button.dataset.day) {
        const date = new Date(Number(button.dataset.yearOf), Number(button.dataset.month), Number(button.dataset.day));
        if (!range || !start || end || date < start) [start, end] = [date, null];
        else end = date;
        const headline = picker.querySelector('[data-headline]');
        const short = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
        if (headline) headline.textContent = range ? `${short(start)} – ${end ? short(end) : 'End date'}` : short(start);
        const target = picker.dataset.target && document.getElementById(picker.dataset.target);
        if (target) target.value = start.toLocaleDateString('en-GB');
      }
      draw();
    });
    // Page Up and Down step a month (with Shift a year), Home and End go to the first and last day,
    // Shift+Y opens the year list and Shift+M the month list.
    picker.addEventListener('keydown', (event) => {
      const day = Number(document.activeElement.dataset.day) || 1;
      const focus = (n) => body.querySelector(`[data-day="${Math.min(n, new Date(shown.getFullYear(), shown.getMonth() + 1, 0).getDate())}"]`)?.focus();
      if (event.key === 'PageUp' || event.key === 'PageDown') {
        const step = (event.key === 'PageUp' ? -1 : 1) * (event.shiftKey ? 12 : 1);
        shown = new Date(shown.getFullYear(), shown.getMonth() + step, 1);
      } else if (event.shiftKey && event.key.toLowerCase() === 'y') years = !years;
      else if (event.shiftKey && event.key.toLowerCase() === 'm') shown = new Date(shown.getFullYear(), (shown.getMonth() + 1) % 12, 1);
      else if (event.key === 'Home' || event.key === 'End') {
        event.preventDefault();
        return focus(event.key === 'Home' ? 1 : 31);
      } else return;
      event.preventDefault();
      draw();
      focus(day);
    });
    draw();
  }

  // Combo box: typing filters the menu; arrows move the highlight, Enter picks, Esc closes.
  for (const combo of all('.combo')) {
    const input = combo.querySelector('input');
    const menu = combo.querySelector('.menu');
    const options = all('[role="option"]', menu);
    let at = 0;
    const shown = () => options.filter((o) => !o.hidden);
    const open = (yes) => {
      menu.hidden = !yes;
      input.setAttribute('aria-expanded', yes);
    };
    const highlight = (n) => {
      const list = shown();
      at = list.length ? (n + list.length) % list.length : 0;
      for (const o of options) o.setAttribute('aria-selected', o === list[at]);
      if (list[at]) input.setAttribute('aria-activedescendant', list[at].id);
    };
    const pick = (option) => {
      input.value = option.textContent;
      open(false);
    };
    input.addEventListener('input', () => {
      for (const o of options) o.hidden = !o.textContent.toLowerCase().includes(input.value.toLowerCase());
      open(shown().length > 0);
      highlight(0);
    });
    input.addEventListener('click', () => open(true));
    input.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        if (menu.hidden) open(true);
        else highlight(at + (event.key === 'ArrowDown' ? 1 : -1));
      } else if (event.key === 'Enter' && !menu.hidden && shown()[at]) {
        event.preventDefault();
        pick(shown()[at]);
      } else if (event.key === 'Escape') open(false);
    });
    menu.addEventListener('mousedown', (event) => event.preventDefault());
    menu.addEventListener('click', (event) => event.target.closest('[role="option"]') && pick(event.target.closest('[role="option"]')));
    input.addEventListener('blur', () => open(false));
  }
  for (const button of all('[data-toggle-picker]')) {
    const picker = document.getElementById(button.dataset.togglePicker);
    button.addEventListener('click', () => (picker.hidden = !picker.hidden));
    document.addEventListener('click', (event) => {
      if (!picker.hidden && !picker.parentElement.contains(event.target) && event.target.isConnected) picker.hidden = true;
    });
    picker.parentElement.addEventListener('keydown', (event) => (event.key === 'Escape' || event.key === 'Enter') && (picker.hidden = true));
  }

  // Time pickers: AM/PM is a radio group; the dial selects the hour, then the minutes.
  document.addEventListener('click', (event) => {
    const half = event.target.closest('.ampm button');
    if (half) for (const other of half.parentElement.children) other.setAttribute('aria-checked', other === half);
  });
  for (const time of all('[data-dial]')) {
    const dial = time.querySelector('.dial');
    const [hour, minute] = all('.digit', time);
    let mode = 'hour';
    const value = { hour: 7, minute: 0 };
    const draw = () => {
      const count = mode === 'hour' ? 12 : 60;
      const angle = (value[mode] / count) * 360;
      dial.innerHTML = `<div class="hand" style="rotate:${angle}deg"></div>${Array.from({ length: 12 }, (_, x) => {
        const v = mode === 'hour' ? x || 12 : x * 5;
        const a = (x / 12) * 2 * Math.PI;
        return `<span class="${v % count === value[mode] % count ? 'on' : ''}" style="left:${128 + 104 * Math.sin(a)}px;top:${128 - 104 * Math.cos(a)}px">${mode === 'minute' ? String(v).padStart(2, '0') : v}</span>`;
      }).join('')}`;
      hour.textContent = value.hour;
      minute.textContent = String(value.minute).padStart(2, '0');
      hour.setAttribute('aria-pressed', mode === 'hour');
      minute.setAttribute('aria-pressed', mode === 'minute');
      dial.setAttribute('aria-valuenow', value[mode]);
      dial.setAttribute('aria-valuetext', mode === 'hour' ? `Hour ${value.hour} of 12` : `Minute ${value.minute} of 60`);
    };
    const pick = (event) => {
      const box = dial.getBoundingClientRect();
      const turn = (Math.atan2(event.clientX - box.left - 128, 128 - (event.clientY - box.top)) / (2 * Math.PI) + 1) % 1;
      if (mode === 'hour') value.hour = Math.round(turn * 12) % 12 || 12;
      else value.minute = Math.round(turn * 60) % 60;
      draw();
    };
    dial.addEventListener('pointerdown', (event) => {
      dial.setPointerCapture(event.pointerId);
      pick(event);
    });
    dial.addEventListener('pointermove', (event) => dial.hasPointerCapture(event.pointerId) && pick(event));
    dial.addEventListener('pointerup', () => {
      mode = 'minute';
      draw();
    });
    dial.addEventListener('keydown', (event) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      value[mode] = mode === 'hour' ? ((value.hour - 1 + step + 12) % 12) + 1 : (value.minute + step + 60) % 60;
      draw();
    });
    hour.addEventListener('click', () => ((mode = 'hour'), draw()));
    minute.addEventListener('click', () => ((mode = 'minute'), draw()));
    draw();
  }

  // Scroll fields: the centred value is the active one. Drag, wheel (one value a notch), click a
  // neighbour or press Up and Down.
  for (const field of all('.scroll-field')) {
    const items = all('li', field);
    const step = () => items[0].offsetHeight;
    const current = () => Math.max(0, Math.min(items.length - 1, Math.round(field.scrollTop / step())));
    const mark = () => items.forEach((li, x) => li.setAttribute('aria-selected', x === current()));
    const go = (x, behavior = 'smooth') => field.scrollTo({ top: Math.max(0, Math.min(items.length - 1, x)) * step(), behavior });
    field.addEventListener('scroll', mark, { passive: true });
    let start = null;
    let moved = false;
    field.addEventListener('pointerdown', (event) => {
      moved = false;
      // Touch scrolls by itself; only the mouse needs dragging.
      if (event.pointerType === 'mouse') start = { y: event.clientY, top: field.scrollTop };
    });
    addEventListener('pointermove', (event) => {
      if (!start) return;
      if (Math.abs(event.clientY - start.y) > 3) moved = true;
      if (!moved) return;
      field.classList.add('dragging');
      field.scrollTop = start.top + start.y - event.clientY;
    });
    addEventListener('pointerup', () => {
      if (!start) return;
      start = null;
      if (moved) go(current());
      setTimeout(() => field.classList.remove('dragging'), 300);
    });
    field.addEventListener('click', (event) => {
      const x = items.indexOf(event.target);
      if (x >= 0 && !moved) go(x);
    });
    let turned = 0;
    let last = 0;
    field.addEventListener('wheel', (event) => {
      event.preventDefault();
      turned += event.deltaY;
      if (Math.abs(turned) < 20 || event.timeStamp - last < 90) return;
      last = event.timeStamp;
      go(current() + Math.sign(turned));
      turned = 0;
    }, { passive: false });
    field.addEventListener('keydown', (event) => {
      const by = { ArrowDown: 1, ArrowUp: -1 }[event.key];
      if (!by) return;
      event.preventDefault();
      go(current() + by);
    });
    go(Number(field.dataset.start || 0), 'instant');
    mark();
  }
})();

// The dial picker's keyboard button switches to typing the time, and back.
document.addEventListener('click', (event) => {
  const button = event.target.closest('[data-typing]');
  if (!button) return;
  const time = button.closest('.time');
  const typing = time.classList.toggle('typing');
  button.querySelector('.icon').textContent = typing ? 'schedule' : 'keyboard';
  button.setAttribute('aria-label', typing ? 'Toggle dial picker' : 'Toggle input picker');
  for (const digit of time.querySelectorAll('.digit')) digit.contentEditable = typing ? 'plaintext-only' : 'false';
  if (typing) time.querySelector('.digit').focus();
});
