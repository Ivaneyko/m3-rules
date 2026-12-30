// Page chrome and the small behaviours the test pages need.
const root = document.documentElement;
const store = (value) => {
  try {
    if (value === undefined) return localStorage.getItem('theme');
    localStorage.setItem('theme', value);
  } catch {
    return null;
  }
};
root.dataset.theme = store() ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

// One list of pages, used by the side navigation and the overview.
const PAGES = [
  ['Actions', [['buttons', 'Buttons', 'smart_button'], ['icon-buttons', 'Icon buttons', 'favorite'], ['button-groups', 'Button groups', 'view_column'], ['split-button', 'Split button', 'vertical_split'], ['fabs', 'FABs', 'add_box'], ['extended-fab', 'Extended FAB', 'add_circle'], ['fab-menu', 'FAB menu', 'menu_open']]],
  ['Communication', [['badges', 'Badges', 'mark_chat_unread'], ['progress', 'Progress indicators', 'progress_activity'], ['loading-indicator', 'Loading indicator', 'motion_photos_on'], ['snackbar', 'Snackbar', 'call_to_action'], ['tooltips', 'Tooltips', 'chat_bubble']]],
  ['Containment', [['bottom-sheets', 'Bottom sheets', 'bottom_sheets'], ['cards', 'Cards', 'crop_square'], ['carousel', 'Carousel', 'view_carousel'], ['dialogs', 'Dialogs', 'web_asset'], ['dividers', 'Dividers', 'horizontal_rule'], ['lists', 'Lists', 'list'], ['side-sheets', 'Side sheets', 'side_navigation']]],
  ['Navigation', [['app-bars', 'App bars', 'web'], ['navigation-bar', 'Navigation bar', 'bottom_navigation'], ['navigation-rail', 'Navigation rail', 'side_navigation'], ['navigation-drawer', 'Navigation drawer', 'menu_open'], ['tabs', 'Tabs', 'tab'], ['toolbars', 'Toolbars', 'build']]],
  ['Selection', [['checkbox', 'Checkbox', 'check_box'], ['chips', 'Chips', 'label'], ['menus', 'Menus', 'menu_open'], ['radio-button', 'Radio button', 'radio_button_checked'], ['sliders', 'Sliders', 'tune'], ['switch', 'Switch', 'toggle_on']]],
  ['Text inputs', [['text-fields', 'Text fields', 'text_fields'], ['select', 'Select', 'arrow_drop_down_circle'], ['search', 'Search', 'search'], ['date-pickers', 'Date pickers', 'calendar_month'], ['time-pickers', 'Time pickers', 'schedule'], ['scroll-fields', 'Scroll fields', 'unfold_more']]],
];
const SCREENS = [['sign-up', 'Sign-up form', 'person_add', 'Fields, errors on submit, submit and cancel'], ['settings', 'Settings', 'settings', 'Switches, a saved form, a destructive dialog'], ['store', 'Store, adaptive', 'storefront', 'Navigation bar or rail, list and detail, tabs, FAB']];
const here = location.pathname.split('/').pop().replace('.html', '') || 'index';
// A screen shown inside the viewer is just the screen; opened by itself it gets a way back.
const screen = 'screen' in document.body.dataset;
const embedded = window.parent !== window;

const overview = document.getElementById('overview');
if (overview) {
  const card = (href, icon, title, sub = '') => `<a class="card filled state" href="${href}"><span class="icon" aria-hidden="true">${icon}</span><strong>${title}</strong>${sub ? `<span class="note">${sub}</span>` : ''}</a>`;
  overview.innerHTML = `<section id="screens"><h2>Screens</h2><div class="cards">${SCREENS.map(([file, title, icon, sub]) => card(`screens.html#${file}`, icon, title, sub)).join('')}</div></section>` +
    PAGES.map(([group, pages]) => `<section><h2>${group}</h2><div class="cards">${pages.map(([file, title, icon]) => card(`${file}.html`, icon, title)).join('')}</div></section>`).join('');
}

const header = document.createElement('header');
header.className = screen ? 'toolstrip' : 'site-header';
if (screen) {
  header.innerHTML = `<a class="btn text xs state" href="screens.html#${here}"><span class="icon" aria-hidden="true">arrow_back</span>Back to playground</a><button type="button" class="btn text xs state" data-theme-toggle></button>`;
} else {
  const nav = (href, title, on) => `<a class="state" href="${href}" ${on ? 'aria-current="page"' : ''}>${title}</a>`;
  header.innerHTML = `<button type="button" class="icon-btn state menu-toggle" aria-label="Open the page list"><span class="icon" aria-hidden="true">menu</span></button><a class="brand" href="/">M3 rules</a><nav aria-label="Sections">${nav('/', 'Components', here !== 'screens' && here !== 'theme')}${nav('screens.html', 'Screens', here === 'screens')}${nav('theme.html', 'Theme', here === 'theme')}</nav><button type="button" class="icon-btn state" data-theme-toggle><span class="icon" aria-hidden="true"></span></button>`;

  const side = document.createElement('nav');
  side.className = 'side';
  side.setAttribute('aria-label', 'Pages');
  const link = (href, title, on) => `<a class="state" href="${href}" ${on ? 'aria-current="page"' : ''}>${title}</a>`;
  side.innerHTML = link('/', 'Overview', here === 'index') + link('theme.html', 'Theme builder', here === 'theme') +
    `<h2>Screens</h2>${SCREENS.map(([file, title]) => link(`screens.html#${file}`, title, here === 'screens' && location.hash === `#${file}`)).join('')}` +
    PAGES.map(([group, pages]) => `<h2>${group}</h2>${pages.map(([file, title]) => link(`${file}.html`, title, file === here)).join('')}`).join('');
  document.body.prepend(side);
  side.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest' });
}
if (!embedded) document.body.prepend(header);
else document.body.dataset.embedded = '';
const toggle = header.querySelector('[data-theme-toggle]');
const label = () => {
  const next = root.dataset.theme === 'dark' ? 'Light theme' : 'Dark theme';
  toggle.setAttribute('aria-label', next);
  if (screen) toggle.textContent = next;
  else toggle.firstElementChild.textContent = root.dataset.theme === 'dark' ? 'light_mode' : 'dark_mode';
};
label();
// The viewer and its screen share the theme.
addEventListener('storage', () => {
  root.dataset.theme = store() ?? root.dataset.theme;
  label();
});

// Screens viewer: one screen at phone, tablet or desktop width, scaled to fit.
const viewer = document.getElementById('viewer');
if (viewer) {
  const frame = viewer.querySelector('iframe');
  const stage = viewer.querySelector('.stage');
  let width = 390;
  const fit = () => {
    const scale = Math.min(1, stage.clientWidth / width);
    const height = 800;
    frame.style.width = `${width}px`;
    frame.style.height = `${height}px`;
    frame.style.transform = `scale(${scale})`;
    stage.style.height = `${height * scale}px`;
    frame.style.left = `${Math.max(0, (stage.clientWidth - width * scale) / 2)}px`;
  };
  const show = () => {
    const [file, title, , sub] = SCREENS.find(([f]) => `#${f}` === location.hash) ?? SCREENS[0];
    viewer.querySelector('h1').textContent = title;
    viewer.querySelector('.note').textContent = sub;
    viewer.querySelector('[data-full]').href = `${file}.html`;
    frame.title = title;
    frame.src = `${file}.html`;
    for (const a of document.querySelectorAll('.side a[href^="screens.html#"]')) a.toggleAttribute('aria-current', a.getAttribute('href') === `screens.html#${file}`);
    for (const a of document.querySelectorAll('.side [aria-current]')) a.setAttribute('aria-current', 'page');
  };
  viewer.addEventListener('click', (event) => {
    const button = event.target.closest('[data-width]');
    if (!button) return;
    width = Number(button.dataset.width);
    fit();
  });
  addEventListener('hashchange', show);
  addEventListener('resize', fit);
  show();
  fit();
}

// One snackbar at a time; the next waits. Without an action it closes after 6 s; with one it stays.
const queue = [];
let current;
const live = document.body.appendChild(document.createElement('div'));
live.setAttribute('role', 'status');
function snackbar(message, { action, close, trigger } = {}) {
  queue.push({ message, action, close, trigger });
  if (!current) nextSnackbar();
}
function nextSnackbar() {
  const item = queue.shift();
  if (!item) return;
  const bar = document.createElement('div');
  let timer;
  bar.className = 'snackbar';
  bar.appendChild(document.createElement('span')).textContent = item.message;
  const done = () => {
    clearTimeout(timer);
    if (bar.contains(document.activeElement)) item.trigger?.focus();
    bar.remove();
    current = null;
    nextSnackbar();
  };
  if (item.action) {
    const button = bar.appendChild(document.createElement('button'));
    button.type = 'button';
    button.className = 'btn text state';
    button.textContent = item.action;
    button.addEventListener('click', done);
  }
  if (item.close) {
    bar.insertAdjacentHTML('beforeend', '<button type="button" class="icon-btn state" aria-label="Close"><span class="icon" aria-hidden="true">close</span></button>');
    bar.lastChild.addEventListener('click', done);
  }
  if (!item.action && !item.close) timer = setTimeout(done, 6000);
  bar.addEventListener('keydown', (event) => event.key === 'Escape' && done());
  current = bar;
  live.append(bar);
}

function selectTab(tab) {
  const list = tab.closest('[role="tablist"]');
  for (const other of list.querySelectorAll('[role="tab"]')) {
    const on = other === tab;
    other.setAttribute('aria-selected', on);
    other.tabIndex = on ? 0 : -1;
    document.getElementById(other.getAttribute('aria-controls')).hidden = !on;
  }
}

function openMenu(button, open) {
  const menu = document.getElementById(button.dataset.menu);
  menu.hidden = !open;
  button.setAttribute('aria-expanded', open);
  if (open) {
    menu.classList.remove('flip-x', 'flip-y');
    const box = menu.getBoundingClientRect();
    if (box.right > document.documentElement.clientWidth - 8) menu.classList.add('flip-x');
    if (menu.classList.contains('flip-x') && menu.getBoundingClientRect().left < 8) menu.classList.remove('flip-x');
    if (box.bottom > innerHeight - 8 && button.getBoundingClientRect().top > box.height + 8) menu.classList.add('flip-y');
    nudge(menu);
  }
  (open ? menu.querySelector('[role^="menuitem"], [role="option"]') : button).focus();
}

// A menu closes on Esc and on a click outside; the arrows move through it.
document.addEventListener('keydown', (event) => {
  const anchor = event.target.closest('.anchor');
  if (!anchor) return;
  const button = anchor.querySelector('[data-menu]');
  if (!button) return;
  if (event.key === 'Escape') openMenu(button, false);
  const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
  if (!step) return;
  event.preventDefault();
  if (document.getElementById(button.dataset.menu).hidden) return openMenu(button, true);
  const items = [...anchor.querySelectorAll('[role^="menuitem"], [role="option"]')];
  items[(items.indexOf(event.target) + step + items.length) % items.length].focus();
});
document.addEventListener('click', (event) => {
  for (const button of document.querySelectorAll('[data-menu][aria-expanded="true"]')) {
    if (!button.parentElement.contains(event.target)) openMenu(button, false);
  }
});

document.addEventListener('click', (event) => {
  const el = event.target.closest('button');
  if (!el) return;
  if (el.classList.contains('menu-toggle')) document.body.classList.toggle('side-open');
  if (el.classList.contains('nav-item')) {
    for (const other of el.closest('nav').querySelectorAll('.nav-item')) other.removeAttribute('aria-current');
    el.setAttribute('aria-current', 'page');
  }
  if (el === toggle) {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    store(root.dataset.theme);
    label();
  }
  if (el.dataset.snackbar) snackbar(el.dataset.snackbar, { action: el.dataset.action, close: 'close' in el.dataset, trigger: el });
  // A persistent rich tooltip opens on click and stays until another element is used.
  const persistent = 'persist' in el.dataset ? el.closest('.tip') : null;
  for (const tip of document.querySelectorAll('.tip.open')) if (tip !== persistent && !tip.contains(el)) tip.classList.remove('open');
  persistent?.classList.toggle('open');
  if (el.dataset.menu) openMenu(el, document.getElementById(el.dataset.menu).hidden);
  if (el.getAttribute('role') === 'menuitem' && !el.dataset.submenu && el.getAttribute('aria-disabled') !== 'true' && el.parentElement.parentElement.querySelector('[data-menu]')) openMenu(document.querySelector(`[data-menu="${el.parentElement.id}"]`), false);
  if (el.dataset.open) document.getElementById(el.dataset.open).showModal();
  if ('toggle' in el.dataset) el.setAttribute('aria-pressed', el.getAttribute('aria-pressed') !== 'true');
  const group = el.closest('.group');
  if (group && !('multi' in group.dataset)) for (const button of group.querySelectorAll('button')) button.setAttribute('aria-pressed', button === el);
  if (el.getAttribute('role') === 'tab') selectTab(el);
});

document.addEventListener('keydown', (event) => {
  const tab = event.target.closest('[role="tab"]');
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  if (!tab || !step) return;
  const tabs = [...tab.closest('[role="tablist"]').querySelectorAll('[role="tab"]')];
  const next = tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length];
  next.focus();
  selectTab(next);
});

// The modal component list on narrow windows closes on a click outside it and on Esc.
document.addEventListener('click', (event) => {
  if (!event.target.closest('.side, .menu-toggle')) document.body.classList.remove('side-open');
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') document.body.classList.remove('side-open');
});

addEventListener('scroll', () => {
  for (const bar of document.querySelectorAll('.app-bar')) bar.classList.toggle('scrolled', scrollY > 0);
});

// Errors sit at the field, in place of its supporting text, and all show at once.
for (const form of document.querySelectorAll('form[data-validate]')) {
  form.noValidate = true;
  const check = (input) => {
    const field = input.closest('.field');
    const supporting = field.querySelector('.supporting');
    supporting.dataset.help ??= supporting.textContent;
    const bad = !input.validity.valid;
    field.classList.toggle('error', bad);
    input.setAttribute('aria-invalid', bad);
    supporting.textContent = bad ? input.dataset.error : supporting.dataset.help;
    if (bad) supporting.setAttribute('role', 'alert');
    else supporting.removeAttribute('role');
    const icon = field.querySelector('[data-error-icon]');
    if (icon) icon.hidden = !bad;
    return !bad;
  };
  const inputs = [...form.querySelectorAll('.field input')];
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const invalid = inputs.filter((input) => !check(input));
    if (invalid.length) invalid[0].focus();
    else snackbar(form.dataset.validate);
  });
  form.addEventListener('input', (event) => {
    if (event.target.closest('.field.error')) check(event.target);
  });
}

// Whatever still crosses an edge (a menu or a tooltip) moves back inside.
function nudge(popup) {
  popup.style.marginLeft = popup.style.marginRight = '';
  popup.getAnimations?.().forEach((animation) => animation.finish());
  const box = popup.getBoundingClientRect();
  const width = document.documentElement.clientWidth;
  const shift = box.left < 8 ? 8 - box.left : box.right > width - 8 ? width - 8 - box.right : 0;
  if (shift) [popup.style.marginLeft, popup.style.marginRight] = [`${shift}px`, `${-shift}px`];
}
for (const tip of document.querySelectorAll('.tip')) {
  for (const type of ['pointerenter', 'focusin']) tip.addEventListener(type, () => nudge(tip.querySelector(':scope > .rich')));
}
