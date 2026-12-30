#!/usr/bin/env node
// Writes the playground's HTML pages. Edit this file, not the pages.
//
//   node scripts/playground-pages.mjs
import { writeFileSync } from 'node:fs';
import { usage } from './playground-usage.mjs';

const i = (n, c = '') => `<span class="icon ${c}" aria-hidden="true">${n}</span>`;
const ib = (n, name, c = '', attrs = '') => `<button type="button" class="icon-btn state ${c}" aria-label="${name}" title="${name}" ${attrs}>${i(n)}</button>`;
const btn = (t, c = 'filled', attrs = '', icon = '') => `<button type="button" class="btn state ${c}" ${attrs}>${icon ? i(icon) : ''}${t}</button>`;
const page = (file, title, body, screen = false) => writeFileSync(`playground/${file}.html`, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} · M3 playground</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Roboto+Flex:wght@400;500;700&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Rounded:FILL@0..1&display=block">
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">
<link rel="stylesheet" href="actions.css">
<link rel="stylesheet" href="containment.css">
<link rel="stylesheet" href="navigation.css">
<link rel="stylesheet" href="inputs.css">
<link rel="stylesheet" href="feedback.css">
<link rel="icon" href="data:,">
<script src="theme-apply.js"></script>
</head>
<body${screen ? ' data-screen' : ''}>
${body.trim()}
<script src="playground.js"></script>
<script src="actions.js"></script>
<script src="containment.js"></script>
<script src="navigation.js"></script>
<script src="inputs.js"></script>
<script src="feedback.js"></script>
<script src="tooltip.js"></script>
</body>
</html>
`);
const sec = (title, ...parts) => `<section>\n<h2>${title}</h2>\n${parts.join('\n')}\n</section>`;
const row = (...parts) => `<div class="row">${parts.join('\n')}</div>`;
const note = (t) => `<p class="note">${t}</p>`;
const main = (title, ...parts) => `<main class="page">\n<h1>${title}</h1>\n${parts.join('\n')}\n</main>`;

const field = ({ id, label, type = 'text', help = '', error = '', attrs = '', value = '', trail = '' }) => `<div class="field">
<div class="box"><input id="${id}" name="${id}" type="${type}" placeholder=" " value="${value}" aria-describedby="${id}-help" ${error ? `data-error="${error}"` : ''} ${attrs}><label for="${id}">${label}</label>${error ? `<span class="icon" data-error-icon role="img" aria-label="Error" hidden>error</span>` : ''}${trail}</div>
<div class="supporting" id="${id}-help">${help}</div>
</div>`;
const select = (id, label, options) => `<div class="field"><div class="box"><div class="anchor"><button type="button" class="select" id="${id}" data-menu="${id}-menu" aria-haspopup="listbox" aria-expanded="false" aria-labelledby="${id}-label ${id}">${options[0]}</button><label id="${id}-label">${label}</label><div class="menu" role="listbox" id="${id}-menu" hidden>${options.map((o, x) => `<button type="button" role="option" class="state" aria-selected="${x === 0}">${o}</button>`).join('')}</div></div>${i('arrow_drop_down')}</div><div class="supporting"></div></div>`;
const check = (label, attrs = '', type = 'checkbox') => `<label class="check"><input type="${type}" ${attrs}>${label}</label>`;
const chip = (t, on) => `<button type="button" class="chip state" data-toggle aria-pressed="${on}">${i('check')}${t}</button>`;
const item = ({ lead = '', title, sub = '', trail = '', tag = 'li', attrs = '' }) => `<${tag} class="item ${tag === 'button' ? 'state' : ''}" ${attrs}>${lead}<span class="text">${title}${sub ? `<small>${sub}</small>` : ''}</span>${trail}</${tag}>`;
const group = (name, names) => `<div class="group" role="group" aria-label="${name}">${names.map((n, x) => btn(n, '', `aria-pressed="${x === 0}"`)).join('')}</div>`;
const tabs = (name, list) => `<div class="tabs" role="tablist" aria-label="${name}">${list.map(([id, t], x) => `<button type="button" role="tab" class="state" id="${id}-tab" aria-controls="${id}" aria-selected="${x === 0}" tabindex="${x ? -1 : 0}"><span class="label">${t}</span></button>`).join('')}</div>`;
const navItem = (icon, label, on, badge = '') => `<button type="button" class="nav-item" ${on ? 'aria-current="page"' : ''}><span class="pill"><span class="badged">${i(icon)}${badge}</span></span>${label}</button>`;
const dialog = (id, title, text, actions) => `<dialog class="dialog" role="alertdialog" id="${id}" aria-labelledby="${id}-title"><h2 id="${id}-title">${title}</h2><p>${text}</p><form method="dialog" class="actions">${actions}</form></dialog>`;
const act = (t, attrs = '') => `<button class="btn text state" ${attrs}>${t}</button>`;


const list = (title, items) => `<div><h3>${title}</h3><ul>${items.map((t) => `<li>${t}</li>`).join('')}</ul></div>`;
const about = (u) => (u ? `<section class="usage" aria-label="How to use it">${list('When to use it', u.use)}${list('Where', u.where)}${list('Avoid', u.avoid)}</section>` : '');
const comp = (file, title, ...parts) => page(file, title, main(title, about(usage[file]), ...parts));
const frame = (inner, style = '') => `<div class="frame" style="${style}">${inner}</div>`;

const tog = (t, c, on, attrs = '', icon = '') => btn(t, c, `data-toggle aria-pressed="${on}" ${attrs}`, icon);
const sizes = [['xs', 'Extra small'], ['', 'Small'], ['m', 'Medium'], ['l', 'Large'], ['xl', 'Extra large']];
const styles = [['filled', 'Filled'], ['tonal', 'Tonal'], ['outlined', 'Outlined'], ['elevated', 'Elevated'], ['text', 'Text']];
const menu = (id, items) => `<div class="menu" role="menu" id="${id}" hidden>${items.map(([n, t]) => `<button type="button" role="menuitem" class="state" data-snackbar="${t}">${i(n)}${t}</button>`).join('')}</div>`;

comp('buttons', 'Buttons',
  sec('Colour styles, by emphasis', row(...styles.map(([c, t]) => btn(t, c)))),
  sec('Disabled', row(...styles.map(([c, t]) => btn(t, c, 'disabled')))),
  sec('Five sizes, round', row(...sizes.map(([s, t]) => btn(t, `filled ${s}`, '', 'edit'))), note('Press and hold to see the corners morph.')),
  sec('Five sizes, square', row(...sizes.map(([s, t]) => btn(t, `tonal square ${s}`)))),
  sec('Outlined across sizes', row(...sizes.map(([s, t]) => btn(t, `outlined ${s}`)))),
  sec('With an icon', row(btn('New note', 'filled', '', 'add'), btn('Share', 'tonal', '', 'share'), btn('Download', 'outlined', '', 'download'))),
  sec('Toggle: outlined icon off, filled on', row(tog('Save', 'filled', false, '', 'bookmark'), tog('Save', 'tonal', false, '', 'bookmark'), tog('Save', 'outlined', false, '', 'bookmark'), tog('Save', 'elevated', false, '', 'bookmark')), row(tog('Favourite', 'filled square', true, '', 'favorite'), tog('Favourite', 'tonal square', false, '', 'favorite'))));

const ibs = ['filled', 'tonal', 'outlined', ''];
comp('icon-buttons', 'Icon buttons',
  sec('Colour styles: filled, tonal, outlined, standard', row(...ibs.map((c) => ib('settings', 'Settings', c))), row(...ibs.map((c) => ib('settings', 'Settings', c, 'disabled')))),
  sec('Five sizes', row(...sizes.map(([s]) => ib('edit', 'Edit', `tonal ${s}`)))),
  sec('Narrow, default, wide', row(ib('add', 'Add', 'filled narrow'), ib('add', 'Add', 'filled'), ib('add', 'Add', 'filled wide')), row(ib('add', 'Add', 'tonal m narrow'), ib('add', 'Add', 'tonal m'), ib('add', 'Add', 'tonal m wide'))),
  sec('Square', row(...sizes.map(([s]) => ib('mic', 'Record', `filled square ${s}`)))),
  sec('Toggle', row(...ibs.map((c) => ib('favorite', 'Add to favorites', c, 'data-toggle aria-pressed="false"'))), row(...ibs.map((c) => ib('bookmark', 'Bookmark', c, 'data-toggle aria-pressed="true"')))));

const standard = (s, items) => `<div class="group-standard ${s}" role="group" aria-label="Playback">${items.join('')}</div>`;
const connected = (name, names, s = '', multi = false) => `<div class="group ${s}" role="group" aria-label="${name}" ${multi ? 'data-multi' : ''}>${names.map((n, x) => btn(n, s, `aria-pressed="${x === 0}" ${multi ? 'data-toggle' : ''}`)).join('')}</div>`;
comp('button-groups', 'Button groups',
  sec('Standard group: press a button and its neighbours give way', ...['xs', '', 'm'].map((s) => row(standard(s, [ib('skip_previous', 'Previous', `tonal ${s}`), ib('play_arrow', 'Play', `filled wide ${s}`), ib('skip_next', 'Next', `tonal ${s}`)])))),
  sec('Standard group of buttons', row(standard('', [btn('Reply', 'tonal'), btn('Reply all', 'tonal'), btn('Forward', 'tonal')]))),
  sec('Connected, single select', connected('Calendar view', ['Day', 'Week', 'Month'])),
  sec('Connected, multi select', connected('Filters', ['Wifi', 'Parking', 'Pool'], '', true)),
  sec('Connected, sizes XS to XL', connected('Size XS', ['S', 'M', 'L'], 'xs'), connected('Size M', ['S', 'M', 'L'], 'm'), connected('Size L', ['S', 'M', 'L'], 'l'), connected('Size XL', ['S', 'M', 'L'], 'xl')));

const split = (s, c, label, icon, id) => `<div class="split ${s}">${btn(label, `${c} ${s} lead`, '', icon)}<div class="anchor"><button type="button" class="btn state ${c} ${s} trail" data-menu="${id}" aria-haspopup="menu" aria-expanded="false" aria-label="More options for ${label.toLowerCase()}">${i('keyboard_arrow_down')}</button>${menu(id, [['schedule', 'Send later'], ['save', 'Save draft'], ['delete', 'Discard']])}</div></div>`;
comp('split-button', 'Split button',
  sec('Styles', row(split('', 'filled', 'Send', 'send', 'sp1'), split('', 'tonal', 'Send', 'send', 'sp2'), split('', 'outlined', 'Send', 'send', 'sp3'), split('', 'elevated', 'Send', 'send', 'sp4'))),
  sec('Five sizes', ...sizes.map(([s], x) => row(split(s, 'filled', 'Send', 'send', `sz${x}`)))),
  '<div style="min-height:160px"></div>');

const fab = (cls, name, icon = 'edit') => `<button type="button" class="fab state ${cls}" aria-label="${name}" title="${name}">${i(icon, 'filled')}</button>`;
const xfab = (cls, label, id = '') => `<button type="button" class="fab state ${cls}" ${id ? `id="${id}"` : ''}>${i('add')}<span class="fab-label">${label}</span></button>`;
comp('fabs', 'FABs',
  sec('FAB, medium FAB (most recommended), large FAB', row(fab('', 'Compose'), fab('medium', 'Compose'), fab('large', 'Compose'))),
  sec('Tonal colours', row(fab('', 'Compose'), fab('secondary', 'Compose'), fab('tertiary', 'Compose'))),
  sec('Solid colours', row(fab('solid', 'Compose'), fab('solid secondary', 'Compose'), fab('solid tertiary', 'Compose'))),
  note('Shown side by side to compare. A screen has at most one.'));
comp('extended-fab', 'Extended FAB',
  sec('Small, medium, large', row(xfab('', 'Create'), xfab('medium', 'Create'), xfab('large', 'Create'))),
  sec('Shrinks to a FAB while scrolling down', `<div style="position:relative;max-width:412px"><div data-shrinks="shrink" style="height:280px;overflow:auto" class="frame" tabindex="0" aria-label="Orders, scroll to try"><ul class="list">${Array.from({ length: 12 }, (_, x) => item({ title: `Order ${1000 + x}`, sub: 'Scroll to try' })).join('')}</ul></div><div style="position:absolute;right:16px;bottom:16px">${xfab('', 'New order', 'shrink')}</div></div>`));
comp('fab-menu', 'FAB menu',
  sec('Opens from a FAB', `<div class="frame" style="display:flex;justify-content:flex-end;align-items:flex-end;height:360px;padding:16px"><div class="fab-menu anchor"><button type="button" class="fab state" data-menu="fabm" data-icon="add" aria-haspopup="menu" aria-expanded="false" aria-label="Create">${i('add')}</button>${menu('fabm', [['mail', 'Message'], ['event', 'Event'], ['task_alt', 'Task'], ['description', 'Document']])}</div></div>`));

const linear = (attrs, name) => `<div class="progress-linear" role="progressbar" aria-label="${name}" ${attrs}></div>`;
const circular = (attrs, name) => `<div class="progress-circular" role="progressbar" aria-label="${name}" ${attrs}></div>`;
const loading = (attrs = '', cls = '', name = 'Loading') => `<div class="loading ${cls}" role="progressbar" aria-label="${name}" ${attrs}></div>`;
const column = (id, ...parts) => `<div id="${id}" style="display:flex;flex-direction:column;gap:24px">${parts.join('')}</div>`;
const dot = '<span class="badge dot" role="img" aria-label="New notification"></span>';

comp('badges', 'Badges',
  sec('Small dot, count, four characters at most', row(`<span class="badged">${i('mail')}${dot}</span>`, `<span class="badged">${i('notifications')}<span class="badge">3</span></span>`, `<span class="badged">${i('chat')}<span class="badge">999+</span></span>`)),
  sec('On navigation destinations', frame(`<nav class="nav-bar" aria-label="Badged bar">${navItem('mail', 'Mail', true)}${navItem('chat', 'Chat', false, '<span class="badge">12</span>')}${navItem('groups', 'Spaces', false, dot)}</nav>`), note('Select a destination: its badge goes away.')));

comp('progress', 'Progress indicators',
  sec('Determinate', column('det',
    note('Linear, flat'), linear('data-value="60" aria-valuenow="60"', 'Uploading photos'),
    note('Linear, wavy'), linear('data-wavy data-value="60" aria-valuenow="60"', 'Exporting video'),
    note('Circular, flat and wavy'), row(circular('data-value="60" aria-valuenow="60"', 'Downloading map'), circular('data-wavy data-value="60" aria-valuenow="60"', 'Backing up files'))),
    row(btn('Run from 0', 'tonal', 'data-run="det"'))),
  sec('Indeterminate', note('Linear, flat'), linear('', 'Loading article'), note('Linear, wavy'), linear('data-wavy', 'Syncing mail'), note('Circular, flat and wavy'), row(circular('', 'Loading report'), circular('data-wavy', 'Refreshing page'))),
  sec('Large, for large windows', row(circular('data-wavy data-size="120" data-value="70" aria-valuenow="70"', 'Installing update'))),
  sec('In a button', row(`<button type="button" class="btn filled state" disabled aria-busy="true">${circular('data-size="18"', 'Saving')}Saving</button>`, `<button type="button" class="btn tonal state">${circular('data-size="18"', 'Sending')}Sending</button>`)));

comp('loading-indicator', 'Loading indicator',
  sec('Default, 48', row(loading())),
  sec('Contained, over other content', `<div class="card filled" style="min-height:160px;align-items:center;justify-content:center">${loading('', 'contained', 'Refreshing page')}</div>`),
  sec('Sizes, 24 to 240', row(loading('data-size="24"'), loading(), loading('data-size="96"'), loading('data-size="160"', 'contained'))),
  note('Soft burst, 9-sided cookie, pentagon, pill, sunny, 4-sided cookie, oval. The outlines are drawn to match the names; Compose\u2019s own shape geometry has no web version.'));

const snack = (label, message, attrs = '') => btn(label, 'tonal', `data-snackbar="${message}" ${attrs}`);
comp('snackbar', 'Snackbar',
  sec('No action: closes after 6 s', row(snack('Save', 'Changes saved'))),
  sec('One text action: stays until used', row(snack('Archive email', 'Email archived', 'data-action="Undo"'))),
  sec('Action and close button', row(snack('Send', 'Message not sent. Check your connection.', 'data-action="Retry" data-close'))),
  sec('Two lines and a long action', row(snack('Move files', 'Your 24 photos were moved to the shared family album', 'data-action="Open the shared album" data-close'))),
  note('Press several buttons: snackbars appear one after another, never stacked. Esc closes a focused one.'));

const tip = (id, icon, name) => ib(icon, name);
const rich = (id, label, title, text, actions, attrs = '') => `<span class="tip">${btn(label, 'outlined', `aria-describedby="${id}" ${attrs}`)}<span class="rich" role="tooltip" id="${id}"><strong>${title}</strong><p>${text}</p><span class="row">${actions}</span></span></span>`;
comp('tooltips', 'Tooltips',
  sec('Plain, above icon buttons', `<div style="padding-top:32px">${row(tip('tip-add', 'library_add', 'Add to library'), tip('tip-share', 'share', 'Share'))}</div>`),
  sec('Plain, below in an app bar', frame(`<header class="app-bar"><h2>Library</h2>${tip('tip-search', 'search', 'Search')}</header>`, 'overflow:visible;margin-bottom:32px')),
  sec('Rich, on hover or focus', `<div style="min-height:200px">${rich('tip-offline', 'Offline mode', 'Offline mode', 'Saved items stay available without a connection.', btn('Learn more', 'text xs') + btn('Settings', 'text xs'))}</div>`),
  sec('Persistent, opens on click', `<div style="min-height:180px">${rich('tip-lists', 'What is new?', 'Shared lists', 'Invite people to edit a list with you.', btn('Try it', 'text xs'), 'data-persist')}</div>`));

const overflow = (id) => `<div class="anchor overflow">${ib('more_vert', 'More options', '', `data-menu="${id}" aria-haspopup="menu" aria-expanded="false"`)}${menu(id, [['share', 'Share'], ['archive', 'Archive']])}</div>`;
const kinds = ['elevated', 'filled', 'outlined'];
const cap = (s) => s[0].toUpperCase() + s.slice(1);
comp('cards', 'Cards',
  sec('With actions: the card itself is not a target', `<div class="cards">${kinds.map((c) => `<article class="card ${c}"><div class="media" role="presentation"></div><strong>${cap(c)} card</strong><p class="note">Supporting text about one subject.</p>${row(btn('Open', 'tonal'), btn('Later', 'text'))}${overflow(`c-${c}`)}</article>`).join('')}</div>`),
  sec('Directly actionable: the whole card is one target', `<div class="cards">${kinds.map((c) => `<a class="card state ${c}" href="#open"><strong>${cap(c)} card</strong><p class="note">Hover, press or Tab to it.</p></a>`).join('')}</div>`),
  '<div style="min-height:80px"></div>');

const li = (lead, title, sub, trail = '', cls = '') => `<li class="item ${cls}">${lead}<span class="text">${title}${sub ? `<small>${sub}</small>` : ''}</span>${trail}</li>`;
const av = (l) => `<span class="avatar" aria-hidden="true">${l}</span>`;
const thumb = (c = '') => `<span class="thumb ${c}" aria-hidden="true"></span>`;
const option = (title, on, multi) => `<li class="item state" role="option" aria-selected="${on}" tabindex="${multi || on ? 0 : -1}"><span class="icon" data-mark aria-hidden="true">${multi ? (on ? 'check_box' : 'check_box_outline_blank') : on ? 'radio_button_checked' : 'radio_button_unchecked'}</span><span class="text">${title}</span></li>`;
const listbox = (name, names, multi = false) => `<ul class="list" role="listbox" data-arrows aria-label="${name}" ${multi ? 'aria-multiselectable="true"' : ''}>${names.map((n, x) => option(n, x === 0, multi)).join('')}</ul>`;
comp('lists', 'Lists',
  sec('One, two and three lines', `<ul class="list">${li(i('inbox'), 'One line, 56', '', '<span class="meta">24</span>')}${li(av('A'), 'Two lines, 72', 'Supporting text', '<span class="meta">€24</span>', 'two')}${li(thumb(), '<span class="overline">Overline</span>Three lines, 88', 'Longer supporting text that runs over to a second line so the item is three lines high.', i('lock'), 'three')}${li(thumb('video'), 'Video, 100 × 56', '12 minutes', '', 'two')}</ul>`),
  sec('Segmented, with actions on the whole item', `<ul class="list segmented" data-arrows>${['Invoices', 'Parcels', 'Addresses'].map((t) => `<li><button type="button" class="item state">${i('folder')}<span class="text">${t}</span>${i('chevron_right')}</button></li>`).join('')}</ul>`),
  sec('Standard', `<ul class="list standard">${li(av('B'), 'Bohdan Lysenko', 'Sent a file', '<span class="meta">9:41</span>', 'two')}<li role="presentation"><hr class="middle" style="margin-top:0;margin-bottom:0"></li>${li(av('C'), 'Clara Madsen', 'Asked a question', '<span class="meta">8:02</span>', 'two')}</ul>`),
  sec('Single select', listbox('Delivery speed', ['Standard', 'Express', 'Same day'])),
  sec('Multi select', listbox('Extras', ['Gift wrap', 'Printed invoice', 'Carbon offset'], true)),
  sec('Settings, with switches', `<ul class="list">${['Email', 'Push'].map((t) => `<li><label class="item state"><span class="text">${t} notifications</span><input type="checkbox" role="switch" class="switch" ${t === 'Email' ? 'checked' : ''}></label></li>`).join('')}</ul>`),
  sec('Multi-action', `<ul class="list">${['Quarterly report', 'Meeting notes'].map((t) => `<li class="item two"><button type="button" class="primary-action state">${i('description')}<span class="text">${t}<small>Edited today</small></span></button>${ib('bookmark', 'Bookmark', '', 'data-toggle aria-pressed="false"')}${ib('more_vert', 'More options')}</li>`).join('')}</ul>`),
  sec('Expand and collapse', `<details class="expander"><summary class="item state">${i('folder')}<span class="text">Archive</span><span class="toggle">${i('expand_more')}</span></summary><ul class="list">${li(i('description'), '2025', '')}${li(i('description'), '2024', '')}</ul></details>`));

comp('dividers', 'Dividers',
  sec('Full width', '<p>Between larger, unrelated sections</p><hr><p>Next section</p>'),
  sec('Inset', `<div><ul class="list standard">${li(av('A'), 'Anna', 'Related items')}</ul><hr class="inset"><ul class="list standard">${li(av('B'), 'Bohdan', 'Related items')}</ul></div>`),
  sec('Middle inset', '<div><p>Above</p><hr class="middle"><p>Below</p></div>'),
  sec('Vertical, on large screens', '<div class="row" style="align-items:stretch;min-height:80px"><p>Text</p><span class="vertical-divider" role="presentation"></span><p>Media</p></div>'));

const slides = ['Kyoto', 'Lofoten', 'Carpathians', 'Skagen', 'Lisbon', 'Tatras', 'Madeira'];
const carousel = (kind, name) => `<ul class="carousel ${kind}" data-arrows aria-label="${name}">${slides.map((s, x) => `<li><button type="button" class="state" aria-label="${s}, ${x + 1} of ${slides.length}"><span>${s}</span></button></li>`).join('')}</ul>`;
const showAll = `<div>${btn('Show all', 'text', 'data-snackbar="Would open a list of every item"')}</div>`;
comp('carousel', 'Carousel',
  sec('Multi-browse: many visual items at once', carousel('multi', 'Places to visit'), showAll),
  sec('Uncontained: items flow past the edge', carousel('uncontained', 'Recent trips'), showAll),
  sec('Center-aligned hero: one large item with a peek', carousel('hero', 'Featured places'), showAll),
  sec('Full-screen: vertical, portrait, compact and medium', `<div class="frame" style="max-width:280px">${carousel('full', 'Stories')}</div>`));

const field2 = (id, label) => field({ id, label });
comp('dialogs', 'Dialogs',
  sec('Basic', row(btn('Discard draft', 'outlined', 'data-open="d1"'), btn('With an icon', 'outlined', 'data-open="d2"'), btn('Full-screen on phones', 'outlined', 'data-open="d3"'))),
  dialog('d1', 'Discard draft?', 'The draft is removed from this device.', act('Cancel') + act('Discard', 'value="discard"')),
  `<dialog class="dialog" id="d2" role="alertdialog" aria-labelledby="d2-title">${i('location_on')}<h2 id="d2-title">Use your location?</h2><p>It shows pickup points near you. You can turn this off in Settings.</p><form method="dialog" class="actions">${act('Don’t allow')}${act('Allow')}</form></dialog>`,
  `<dialog class="full-screen" id="d3" aria-labelledby="d3-title"><header>${ib('close', 'Close', '', 'data-close')}<h2 id="d3-title">New event</h2>${btn('Create', 'text', 'data-close data-snackbar="Event created"')}</header><div class="content">${field2('ev-name', 'Title')}${field2('ev-place', 'Place')}${field2('ev-date', 'Date')}</div><div class="actions">${btn('Cancel', 'text', 'data-close')}${btn('Create', 'text', 'data-close data-snackbar="Event created"')}</div></dialog>`);

const sheetList = `<ul class="list standard">${[['share', 'Share'], ['link', 'Copy link'], ['edit', 'Rename'], ['download', 'Download'], ['delete', 'Move to trash']].map(([n, t]) => `<li><button type="button" class="item state" data-close data-snackbar="${t}">${i(n)}<span class="text">${t}</span></button></li>`).join('')}</ul>`;
comp('bottom-sheets', 'Bottom sheets',
  sec('Modal: blocks the app, at most half the height at first', row(btn('Share options', 'filled', 'data-open="bs"')), note('Drag the handle up or select it for full height. The scrim, a choice or a drag down closes it.')),
  sec('Standard: both usable', `<div class="frame" style="height:320px;display:flex;flex-direction:column;justify-content:space-between"><p style="padding:16px">Map or main content stays usable.</p><div class="sheet-standard"><button type="button" class="handle-button" aria-label="Drag handle" aria-expanded="true" data-collapse></button><ul class="list standard">${li(av('P'), 'Now playing', 'Song title', ib('play_arrow', 'Play'), 'two')}</ul></div></div>`),
  `<dialog class="sheet" id="bs" aria-label="Share options"><button type="button" class="handle-button" aria-label="Drag handle"></button>${sheetList}</dialog>`);

const sheetHead = (title) => `<header><h2>${title}</h2>${ib('close', 'Close', '', 'data-close')}</header>`;
const filters = `<div class="content">${check('In stock', 'checked')}${check('On sale')}${check('Free delivery')}</div>`;
const footer = `<footer>${btn('Apply', 'filled', 'data-close')}${btn('Reset', 'outlined')}</footer>`;
comp('side-sheets', 'Side sheets',
  sec('Standard: beside the content, medium and expanded', `<div class="frame" style="display:flex;max-width:720px;height:360px"><div style="flex:1;padding:16px">Content shrinks to make room.</div><span class="vertical-divider"></span><aside class="side-sheet" aria-label="Filters">${sheetHead('Filters')}${filters}${footer}</aside></div>`),
  sec('Modal: on compact', row(btn('Open filters', 'filled', 'data-open="ss"'))),
  `<dialog class="side-sheet" id="ss" aria-label="Filters">${sheetHead('Filters')}${filters}${footer}</dialog>`);

const bar = (inner, cls = '') => `<header class="app-bar ${cls}">${inner}</header>`;
const headline = (title, sub = '') => `<div class="headline"><h2>${title}</h2>${sub ? `<span class="subtitle">${sub}</span>` : ''}</div>`;
const rowsOf = (n) => `<ul class="list standard">${Array.from({ length: n }, (_, x) => li(av(String.fromCharCode(65 + x)), `Contact ${x + 1}`, 'Scroll to see the bar fill', '', 'two')).join('')}</ul>`;
const flex = (title, sub, cls) => bar(`${ib('arrow_back', 'Back')}<span class="spacer"></span>${ib('more_vert', 'More options')}${headline(title, sub)}`, `flexible ${cls} ${sub ? 'has-subtitle' : ''}`);
comp('app-bars', 'App bars',
  sec('Small: fills on scroll', `<div class="frame screen-demo" tabindex="0" aria-label="Scrolling example">${bar(`${ib('arrow_back', 'Back')}${headline('Inbox', '24 messages')}${ib('attach_file', 'Attach')}${ib('event', 'Calendar')}`)}${rowsOf(8)}</div>`),
  sec('Centred text, one emphasised action', frame(bar(`${ib('menu', 'Menu')}${headline('Draft')}${ib('send', 'Send', 'filled')}`, 'centered'))),
  sec('Medium flexible, 112 and 136', frame(flex('Reading list', '', '')), frame(flex('Reading list', '12 saved articles', ''))),
  sec('Large flexible, 120 and 152', frame(flex('Trip to Lofoten', '', 'large')), frame(flex('Trip to Lofoten', 'Four days in June', 'large'))),
  sec('Search', frame(bar(`<button type="button" class="search-bar state">${i('search')}Search inbox</button>${'<span class="avatar" aria-label="Account">A</span>'}`))));

const bnav = (items, cls = '') => `<nav class="nav-bar ${cls}" aria-label="Sample bar">${items}</nav>`;
const hitem = (icon, label, on) => `<button type="button" class="nav-item" ${on ? 'aria-current="page"' : ''}><span class="hpill">${i(icon, on ? 'filled' : '')}${label}</span></button>`;
comp('navigation-bar', 'Navigation bar',
  sec('Compact: vertical items', frame(bnav(`${navItem('home', 'Home', true)}${navItem('grid_view', 'Catalogue')}${navItem('shopping_bag', 'Basket', false, '<span class="badge">2</span>')}${navItem('person', 'Account')}`))),
  sec('Medium: horizontal items, centred', `<div class="frame wide">${bnav(`${hitem('home', 'Home', true)}${hitem('grid_view', 'Catalogue')}${hitem('person', 'Account')}`, 'horizontal')}</div>`),
  sec('With a FAB above it', `<div class="frame" style="height:220px;display:flex;flex-direction:column;justify-content:flex-end"><div style="display:flex;justify-content:flex-end;padding:16px">${fab('', 'Compose')}</div>${bnav(`${navItem('mail', 'Mail', true)}${navItem('chat', 'Chat')}${navItem('videocam', 'Meet')}`)}</div>`));

const ritem = (icon, label, on, count = '') => `<button type="button" class="nav-item rail-item" ${on ? 'aria-current="page"' : ''}><span class="wrap"><span class="pill"><span class="badged">${i(icon)}${count ? `<span class="badge on-icon">${count}</span>` : ''}</span></span><span>${label}</span>${count ? `<span class="badge at-end" aria-hidden="true">${count}</span>` : ''}</span></button>`;
const items = `${ritem('inbox', 'Inbox', true, '3')}${ritem('send', 'Sent')}${ritem('favorite', 'Saved')}${ritem('delete', 'Trash')}`;
const railTop = (id) => `<div class="rail-top">${ib('menu', 'Menu', '', `data-rail="${id}" aria-expanded="false" aria-controls="${id}"`)}<button type="button" class="fab state shrunk" aria-label="Compose">${i('edit')}<span class="fab-label">Compose</span></button></div>`;
const ditem = (icon, label, on, count = '') => `<button type="button" class="drawer-item state" ${on ? 'aria-current="page"' : ''}>${i(icon, on ? 'filled' : '')}<span>${label}</span>${count ? `<span class="count">${count}</span>` : ''}</button>`;
const drawer = `<h3>Mail</h3>${ditem('inbox', 'Inbox', true, '24')}${ditem('send', 'Sent')}${ditem('favorite', 'Saved')}<hr><h3>Labels</h3>${ditem('label', 'Receipts')}${ditem('label', 'Travel')}`;
comp('navigation-drawer', 'Navigation drawer',
  note('No longer recommended: M3 Expressive replaces it with the expanded navigation rail. Use it only to keep an existing drawer consistent.'),
  sec('Standard', `<div class="frame wide" style="display:flex;height:480px"><nav class="drawer" aria-label="Standard drawer">${drawer}</nav><div style="flex:1;padding:16px">Content beside the drawer.</div></div>`),
  sec('Modal', row(btn('Open the drawer', 'outlined', 'data-open="nd"'))),
  `<dialog class="rail-modal" id="nd" aria-label="Destinations"><nav class="drawer modal">${drawer}</nav></dialog>`);

comp('navigation-rail', 'Navigation rail',
  sec('Collapsed, expands from the menu button', `<div class="frame wide" style="display:flex;height:480px"><nav class="rail" id="rail1" aria-label="Sample rail">${railTop('rail1')}${items}</nav><div style="flex:1;padding:16px">The content adjusts as the rail expands.</div></div>`),
  sec('Modal expanded rail, for compact and medium', row(btn('Open the rail', 'outlined', 'data-open="rm"'))),
  `<dialog class="rail-modal" id="rm" aria-label="Destinations"><nav class="rail expanded"><div class="rail-top">${ib('menu_open', 'Close menu', '', 'data-close')}</div>${items}</nav></dialog>`);

const tabset = (name, list, cls = '') => `<div class="tabs ${cls}" role="tablist" aria-label="${name}">${list.map(([id, t, icon, badge], x) => `<button type="button" role="tab" class="state" id="${id}-tab" aria-controls="${id}" aria-selected="${x === 0}" tabindex="${x ? -1 : 0}"><span class="label">${icon ? i(icon) : ''}<span class="tab-badge">${t}${badge ? `<span class="badge">${badge}</span>` : ''}</span></span></button>`).join('')}</div>${list.map(([id, t], x) => `<div role="tabpanel" id="${id}" aria-labelledby="${id}-tab" style="padding:16px" ${x ? 'hidden' : ''}>${t}</div>`).join('')}`;
comp('tabs', 'Tabs',
  sec('Primary, 48', frame(tabset('Catalogue', [['t1', 'Covers'], ['t2', 'Sleeves'], ['t3', 'Accessories']]))),
  sec('Primary with icons, 64', frame(tabset('Travel', [['u1', 'Flights', 'flight'], ['u2', 'Stays', 'hotel'], ['u3', 'Cars', 'directions_car']], 'icons'))),
  sec('With badges', frame(tabset('Messages', [['v1', 'Chats', '', '4'], ['v2', 'Calls'], ['v3', 'Files']]))),
  sec('Secondary, below primary tabs', frame(tabset('Device', [['w1', 'Overview'], ['w2', 'Specs'], ['w3', 'Reviews']], 'secondary'))),
  sec('Scrollable', frame(tabset('Genres', ['Fiction', 'Biography', 'Travel', 'Science', 'History', 'Poetry', 'Cooking'].map((g, x) => [`g${x}`, g]), 'scrollable'))));

const tool = (name, list, cls = '') => `<div class="toolbar ${cls}" role="toolbar" aria-label="${name}">${list.join('')}</div>`;
const edits = () => [ib('format_bold', 'Bold', 'tonal', 'data-toggle aria-pressed="true"'), ib('format_italic', 'Italic', 'tonal', 'data-toggle aria-pressed="false"'), ib('format_underlined', 'Underline', 'tonal', 'data-toggle aria-pressed="false"'), ib('link', 'Add link'), ib('image', 'Add image')];
comp('toolbars', 'Toolbars',
  sec('Docked, standard', frame(tool('Formatting', edits()))),
  sec('Docked, vibrant', frame(tool('Editing', edits(), 'vibrant'))),
  sec('Floating', row(tool('History', [ib('undo', 'Undo'), ib('redo', 'Redo'), ib('add', 'Insert', 'filled wide'), ib('delete', 'Delete')], 'floating'))),
  sec('Floating with a FAB', `<div class="toolbar-row">${tool('Draft', [ib('undo', 'Undo'), ib('redo', 'Redo'), ib('palette', 'Colour')], 'floating')}${fab('secondary', 'Done', 'check')}</div>`, `<div class="toolbar-row">${tool('Draft, vibrant', [ib('undo', 'Undo'), ib('redo', 'Redo'), ib('palette', 'Colour')], 'floating vibrant')}${fab('tertiary', 'Done', 'check')}</div>`),
  sec('Floating, vertical, for larger windows', row(tool('Drawing', [ib('edit', 'Pen'), ib('ink_eraser', 'Eraser'), ib('shapes', 'Shapes')], 'floating vertical'))));

const opts = (title, ...rows) => `<fieldset><legend>${title}</legend>${rows.join('')}</fieldset>`;
comp('checkbox', 'Checkbox',
  sec('Parent and children: some checked is indeterminate', opts('Notifications', check('All notifications', 'data-parent="n"'), ...[['Email', 'checked'], ['Text message', ''], ['Post', '']].map(([t, c]) => `<label class="check child"><input type="checkbox" data-child="n" ${c}>${t}</label>`))),
  sec('Disabled', opts('Plan', check('Included feature', 'checked disabled'), check('Not available', 'disabled'))),
  sec('Error', `<label class="check invalid"><input type="checkbox" aria-invalid="true" aria-describedby="terms">I accept the terms</label><p class="field-error" id="terms" role="alert">Accept the terms to continue</p>`));
comp('radio-button', 'Radio button',
  sec('One of five or fewer, one pre-selected', opts('Delivery', check('Courier', 'name="d" checked', 'radio'), check('Pickup point', 'name="d"', 'radio'), check('Post office', 'name="d"', 'radio'), check('Drone (not available)', 'name="d" disabled', 'radio'))));
const sw = (t, attrs = '', cls = '') => `<label class="check switch-row">${t}<input type="checkbox" role="switch" class="switch ${cls}" ${attrs}></label>`;
comp('switch', 'Switch',
  sec('Takes effect at once', sw('Wifi', 'checked'), sw('Bluetooth')),
  sec('With icons in the handle', sw('Dark theme', 'checked', 'icons'), sw('Power saving', '', 'icons')),
  sec('Disabled', sw('Managed by your company', 'checked disabled')));

const fchip = (t, on, cls = '') => `<button type="button" class="chip state ${cls}" data-toggle aria-pressed="${on}">${i('check')}${t}</button>`;
const ichip = (t, avatar) => `<span class="chip input ${avatar ? 'person' : ''}" tabindex="0">${avatar ? `<span class="avatar" aria-hidden="true">${t[0]}</span>` : ''}${t}<button type="button" class="remove" aria-label="Remove ${t}">${i('close')}</button></span>`;
comp('chips', 'Chips',
  sec('Filter', `<div class="chips" role="group" aria-label="Filter results">${fchip('In stock', true)}${fchip('On sale', false)}${fchip('New', false)}${fchip('Free delivery', false)}</div>`),
  sec('Filter, elevated, over an image', `<div class="card filled"><div class="chips">${fchip('Open now', true, 'elevated')}${fchip('Top rated', false, 'elevated')}</div></div>`),
  sec('Filter that opens a menu', `<div class="anchor"><button type="button" class="chip state" data-menu="size-menu" aria-haspopup="menu" aria-expanded="false">Size${i('arrow_drop_down')}</button>${menu('size-menu', [['straighten', 'Small'], ['straighten', 'Medium'], ['straighten', 'Large']])}</div>`),
  sec('Input: type a name and press Enter', `<div class="chips" id="people">${ichip('Anna', true)}${ichip('Bohdan', true)}${ichip('design')}</div>`, `<div class="field"><div class="box"><input id="to" placeholder=" " data-chips="people"><label for="to">To</label></div><div class="supporting">Backspace in an empty field selects the last chip</div></div>`),
  note('Assist and suggestion chips are replaced by extra small buttons.'), row(btn('Add to calendar', 'outlined square xs', '', 'event'), btn('Sounds good', 'outlined square xs')));

const mi = ({ icon = '', t, sub = '', key = '', role = 'menuitem', attrs = '' }) => `<button type="button" role="${role}" class="state" ${attrs}>${icon}<span class="text">${t}${sub ? `<small>${sub}</small>` : ''}</span>${key ? `<kbd>${key}</kbd>` : ''}</button>`;
const opener = (id, label, inner, cls = '', icon = 'edit') => `<div class="anchor">${btn(label, 'outlined', `data-menu="${id}" aria-haspopup="menu" aria-expanded="false"`, icon)}<div class="menu ${cls}" role="menu" id="${id}" hidden>${inner}</div></div>`;
const tick = (on) => `<span class="icon" data-check style="visibility:${on ? 'visible' : 'hidden'}" aria-hidden="true">check</span>`;
const edit = [mi({ icon: i('content_cut'), t: 'Cut', key: '⌘X' }), mi({ icon: i('content_copy'), t: 'Copy', key: '⌘C' }), mi({ icon: i('content_paste'), t: 'Paste', key: '⌘V', attrs: 'aria-disabled="true"' }), '<hr>', mi({ icon: i('share'), t: 'Share', sub: 'Link or file' })].join('');
const views = [['List', true], ['Grid', false], ['Board', false]].map(([t, on]) => mi({ icon: tick(on), t, role: 'menuitemradio', attrs: `aria-checked="${on}"` })).join('');
comp('menus', 'Menus',
  sec('Vertical menu, standard and vibrant', row(opener('m1', 'Edit', edit), opener('m2', 'Edit, vibrant', edit, 'vibrant'))),
  sec('Selection with a check mark', row(opener('m3', 'View', views, '', 'visibility'))),
  sec('Submenu', row(opener('m4', 'File', `${mi({ icon: i('note_add'), t: 'New' })}${mi({ icon: i('download'), t: 'Export as', key: i('chevron_right'), attrs: 'data-submenu="sub" aria-haspopup="menu" aria-expanded="false"' })}<div class="menu submenu" role="menu" id="sub" hidden>${mi({ t: 'PDF' })}${mi({ t: 'Image' })}</div>`, '', 'folder'))),
  sec('Context menu: right-click the card', `<div class="card outlined" data-context="ctx" style="min-height:220px">Right-click anywhere here<div class="menu" role="menu" id="ctx" hidden>${edit}</div></div>`),
  '<div style="min-height:200px"></div>');

const range = (id, label, value, { cls = '', attrs = '', extra = '', before = false, stop = true } = {}) => `<label for="${id}">${label}</label>\n<div class="slider ${cls}" style="--p:${value / 100}"><input id="${id}" type="range" min="0" max="100" value="${value}" ${attrs}>${before ? '<i class="before"></i>' : ''}<i class="active"></i><i class="inactive"></i>${stop ? '<i class="stop"></i>' : ''}${extra}<i class="handle a"></i><output for="${id}">${value}</output></div>`;
comp('sliders', 'Sliders',
  sec('Standard', range('s1', 'Volume', 40)),
  sec('With stops: the handle snaps', range('s2', 'Quality', 50, { attrs: 'step="25"', extra: [0.25, 0.5, 0.75].map((a) => `<i class="tick" style="--at:${a}"></i>`).join('') })),
  sec('Centred', range('s3', 'Balance', 70, { cls: 'centred', before: true })),
  sec('Range', `<label id="price">Price</label><div class="slider range" role="group" aria-labelledby="price" style="--q:.2;--p:.7"><input class="low" type="range" min="0" max="100" value="20" aria-label="Lowest price"><input type="range" min="0" max="100" value="70" aria-label="Highest price"><i class="before"></i><i class="active"></i><i class="inactive"></i><i class="stop"></i><i class="handle b"></i><i class="handle a"></i><output>20</output></div>`),
  sec('Sizes S to XL', ...[['s', 'Small'], ['m', 'Medium'], ['l', 'Large'], ['xl', 'Extra large']].map(([c, t]) => range(`s-${c}`, t, 60, { cls: c }))),
  sec('Inset icon, size M and up', range('s4', 'Brightness', 60, { cls: 'm', extra: `<i class="inset">${i('brightness_6')}</i>` })),
  sec('Vertical', `<div class="row">${[['v1', 'Bass', 30], ['v2', 'Treble', 65]].map(([id, t, v]) => `<div class="slider-vertical"><div class="slider" style="--p:${v / 100}"><input id="${id}" type="range" min="0" max="100" value="${v}" aria-label="${t}" aria-orientation="vertical"><i class="active"></i><i class="inactive"></i><i class="stop"></i><i class="handle a"></i></div></div>`).join('')}</div>`),
  sec('Disabled', range('s5', 'Locked', 30, { cls: 'disabled', attrs: 'disabled' })));

const tf = ({ id, label, type = 'text', value = '', help = '', cls = '', attrs = '', lead = '', prefix = '', suffix = '', trail = '', counter = false, area = '' }) => {
  const control = area ? `<textarea id="${id}" class="${area}" placeholder=" " aria-describedby="${id}-help" ${attrs}>${value}</textarea>` : `<input id="${id}" type="${type}" placeholder=" " value="${value}" aria-describedby="${id}-help" ${attrs}>`;
  const clear = !area && !trail && type === 'text' && !attrs.includes('readonly') && !attrs.includes('disabled') ? ib('cancel', 'Clear', 'clear') : '';
  return `<div class="field ${cls}"><div class="box">${lead ? `<span class="icon leading" aria-hidden="true">${lead}</span>` : ''}${prefix ? `<span class="affix prefix">${prefix}</span>` : ''}${control}<label for="${id}">${label}</label>${suffix ? `<span class="affix suffix">${suffix}</span>` : ''}${trail || clear}</div><div class="below"><span class="supporting" id="${id}-help" ${cls.includes('error') ? 'role="alert"' : ''}>${help}</span>${counter ? `<span data-counts="${id}"></span>` : ''}</div></div>`;
};
comp('text-fields', 'Text fields',
  sec('Filled (the default)', tf({ id: 'a', label: 'Full name' }), tf({ id: 'b', label: 'City', value: 'Kyiv', help: 'Where we deliver' })),
  sec('Outlined: only where filled lacks contrast', tf({ id: 'c', label: 'Company', cls: 'outlined' })),
  sec('Icons', tf({ id: 'd', label: 'Email', type: 'email', lead: 'mail' }), tf({ id: 'e', label: 'Password', type: 'password', value: 'secret12', trail: ib('visibility', 'Show password', '', 'data-password="e"') })),
  sec('Prefix, suffix, counter', tf({ id: 'f', label: 'Price', prefix: '€', attrs: 'inputmode="decimal"' }), tf({ id: 'g', label: 'Weight', suffix: 'kg', attrs: 'inputmode="decimal"' }), tf({ id: 'h', label: 'Nickname', counter: true, attrs: 'maxlength="20"' })),
  sec('Multi-line grows; a fixed height scrolls', tf({ id: 'j', label: 'Note', area: 'grow' }), tf({ id: 'k', label: 'Description', area: 'fixed' })),
  sec('Error, disabled, read-only', tf({ id: 'l', label: 'Email', value: 'anna@', cls: 'error', attrs: 'aria-invalid="true"', help: 'Enter the full address, like name@example.com', trail: '<span class="icon" role="img" aria-label="Error">error</span>' }), tf({ id: 'm', label: 'Account', value: 'Free plan', cls: 'disabled', attrs: 'disabled' }), tf({ id: 'n', label: 'Order number', value: '1042', attrs: 'readonly', help: 'Read-only' })),
  sec('Connected: three related fields at most', `<div class="connected">${tf({ id: 'o', label: 'First name' })}${tf({ id: 'p', label: 'Last name' })}${tf({ id: 'q', label: 'Phone', type: 'tel' })}</div>`));
const cities = ['Aarhus', 'Berlin', 'Copenhagen', 'Gdansk', 'Kyiv', 'Lviv', 'Oslo', 'Odesa', 'Warsaw'];
comp('select', 'Select',
  sec('Combo box: type to filter', `<div class="field"><div class="box"><div class="anchor combo"><input id="city" placeholder=" " role="combobox" aria-expanded="false" aria-controls="city-list" aria-autocomplete="list" autocomplete="off"><label for="city">City</label><div class="menu" role="listbox" id="city-list" hidden>${cities.map((c, x) => `<button type="button" role="option" class="state" id="city-${x}" aria-selected="false" tabindex="-1">${c}</button>`).join('')}</div></div>${i('arrow_drop_down')}</div><div class="supporting">Arrows move, Enter picks, Esc closes</div></div>`),
  sec('A text field that opens a menu', select('country', 'Country', ['Ukraine', 'Poland', 'Denmark', 'Norway'])),
  '<div style="min-height:220px"></div>');

const suggestions = `<ul class="list standard results" hidden>${[['history', 'Invoices from May'], ['history', 'Parcel 1042'], ['search', 'Gift cards'], ['search', 'Delivery addresses']].map(([n, t]) => `<li><button type="button" class="item state">${i(n)}<span class="text">${t}</span></button></li>`).join('')}</ul><span role="status" class="note" style="position:absolute;clip-path:inset(50%)"></span>`;
const searchBar = (label, trail) => `<div class="search"><div class="bar">${i('search')}<input type="search" placeholder="${label}" aria-label="${label}">${trail}</div>${suggestions}</div>`;
comp('search', 'Search',
  sec('Search bar with a docked view', searchBar('Search your orders', `${ib('mic', 'Voice search')}<span class="avatar" role="img" aria-label="Account">A</span>`)),
  '<div style="min-height:260px"></div>',
  sec('Full-screen view, the default on phones', row(btn('Search', 'tonal', 'data-open="sf"', 'search'))),
  `<dialog class="search-full" id="sf" aria-label="Search"><div class="search"><div class="bar">${ib('arrow_back', 'Back', '', 'data-close')}<input type="search" placeholder="Search your orders" aria-label="Search your orders" autofocus></div>${suggestions.replace(' hidden', '')}</div></dialog>`);

const calendar = (kind, target = '') => `<div class="calendar" data-kind="${kind}"></div>`;
const dateField = `<div class="date-field" style="position:relative;max-width:360px"><div class="field"><div class="box"><input id="event" placeholder=" " aria-describedby="event-help"><label for="event">Event date</label>${ib('calendar_today', 'Choose date', '', 'data-toggle-picker="docked"')}</div><div class="supporting" id="event-help">DD/MM/YYYY</div></div><div class="picker docked" id="docked" data-calendar="single" data-target="event" hidden>${calendar('single')}</div></div>`;
const modal = (id, kind, title) => `<dialog class="picker" id="${id}" data-calendar="${kind}" aria-label="${title}"><header><small>${title}</small><p data-headline>${kind === 'range' ? 'Start – End' : 'Select date'}</p></header><hr style="margin:0">${calendar(kind)}<form method="dialog" class="actions">${act('Cancel')}${act('OK')}</form></dialog>`;
comp('date-pickers', 'Date pickers',
  sec('Full-screen range, recommended on phones', row(btn('Pick a stay', 'outlined', 'data-open="df"'))),
  `<dialog class="picker full" id="df" data-calendar="range" aria-label="Select dates"><header class="full-bar">${ib('close', 'Close', '', 'data-close')}${btn('Save', 'text', 'data-close data-snackbar="Dates saved"')}</header><header><small>Select dates</small><p data-headline>Start – End</p></header><hr style="margin:0">${calendar('range')}</dialog>`,
  sec('Docked: a field with a dropdown calendar, medium and expanded', dateField),
  '<div style="min-height:400px"></div>',
  sec('Modal and range, for near dates', row(btn('Pick a date', 'outlined', 'data-open="dp"'), btn('Pick a range', 'outlined', 'data-open="dr"'), btn('Type a date', 'outlined', 'data-open="di"'))),
  modal('dp', 'single', 'Select date'), modal('dr', 'range', 'Select dates'),
  `<dialog class="picker" id="di" aria-label="Enter date" style="width:328px"><header><small>Select date</small><p>Enter date</p></header><div style="padding:0 12px">${tf({ id: 'dob', label: 'Date of birth', help: 'DD/MM/YYYY', attrs: 'inputmode="numeric"' })}</div><form method="dialog" class="actions">${act('Cancel')}${act('OK')}</form></dialog>`);

const ampm = '<div class="ampm" role="radiogroup" aria-label="AM or PM"><button type="button" role="radio" class="state" aria-checked="true">AM</button><button type="button" role="radio" class="state" aria-checked="false">PM</button></div>';
const wheel = (name, values, start) => `<ul class="scroll-field ${String(values[values.length - 1]).length > 2 && typeof values[0] === 'number' ? 'wide' : ''}" tabindex="0" role="listbox" aria-label="${name}" data-start="${start}">${values.map((v) => `<li role="option">${v}</li>`).join('')}</ul>`;
const hours = Array.from({ length: 12 }, (_, x) => x + 1);
const mins = Array.from({ length: 60 }, (_, x) => String(x).padStart(2, '0'));
comp('time-pickers', 'Time pickers',
  sec('Input: typed, inline or modal', `<div class="time"><span class="note">Enter time</span><div class="fields"><input aria-label="Hour" inputmode="numeric" maxlength="2" value="07"><span class="sep" aria-hidden="true">:</span><input aria-label="Minute" inputmode="numeric" maxlength="2" value="30">${ampm}</div></div>`),
  sec('Dial: modal only; hour first, then minutes', row(btn('Set alarm', 'tonal', 'data-open="tp"', 'schedule'))),
  `<dialog id="tp" aria-label="Select time" style="padding:0;border:0;background:none"><form method="dialog" class="time" data-dial><div class="fields"><button type="button" class="digit state" aria-label="Hour"></button><span class="sep" aria-hidden="true">:</span><button type="button" class="digit state" aria-label="Minute"></button>${ampm}</div><div class="dial" tabindex="0" role="slider" aria-label="Time dial"></div><div class="row" style="justify-content:space-between">${ib('keyboard', 'Toggle input picker', '', 'data-typing')}<span>${act('Cancel')}${act('OK')}</span></div></form></dialog>`,
  sec('Scroll: compact, inline or on a sheet', `<div class="row time-wheels">${wheel('Hour', hours, 6)}${wheel('Minute', mins, 30)}${wheel('AM or PM', ['AM', 'PM'], 0)}</div>`));
comp('scroll-fields', 'Scroll fields',
  sec('Scroll, or click the value above or below', `<div class="row">${wheel('Weight, kilograms', Array.from({ length: 80 }, (_, x) => x + 40), 30)}${wheel('Grams', [0, 100, 200, 300, 400, 500, 600, 700, 800, 900], 0)}</div>`, note('Always offer typing as well.'), `<div style="max-width:200px">${tf({ id: 'kg', label: 'Weight', suffix: 'kg', value: '70', attrs: 'inputmode="numeric"' })}</div>`));

page('sign-up', 'Sign-up form', `<main class="page" style="max-width:448px">
<h1>Create account</h1>
<form data-validate="Account created" style="display:flex;flex-direction:column;gap:20px">
<p class="note">* Required field</p>
${field({ id: 'name', label: 'Name*', attrs: 'required autocomplete="name"', error: 'Enter your name' })}
${field({ id: 'email', label: 'Email*', type: 'email', attrs: 'required autocomplete="email"', error: 'Enter an address like name@example.com' })}
${field({ id: 'password', label: 'Password*', type: 'password', attrs: 'required minlength="8" autocomplete="new-password"', help: 'At least 8 characters', error: 'Use 8 characters or more' })}
${field({ id: 'birth', label: 'Date of birth', help: 'Optional. YYYY-MM-DD', attrs: 'pattern="\\d{4}-\\d{2}-\\d{2}" autocomplete="bday"', error: 'Write the date as YYYY-MM-DD' })}
${row('<button type="submit" class="btn state filled">Create account</button>', '<a class="btn state text" href="/" target="_top">Cancel</a>')}
</form>
</main>`, true);

page('settings', 'Settings', `<header class="app-bar"><a class="icon-btn state" href="screens.html#settings" target="_top" aria-label="Back">${i('arrow_back')}</a><h1>Settings</h1></header>
<main class="page" style="max-width:640px">
${sec('Takes effect at once', `<ul class="list">
<li class="item">${i('notifications')}<label class="text" for="push">Push notifications<small>Order updates on this device</small></label><input id="push" type="checkbox" role="switch" class="switch" checked></li>
<li class="item">${i('location_on')}<label class="text" for="loc">Share location<small>Shows nearby pickup points</small></label><input id="loc" type="checkbox" role="switch" class="switch"></li>
</ul>`)}
<form data-validate="Profile saved" style="display:flex;flex-direction:column;gap:20px">
<h2>Profile</h2>
${note('All fields are required.')}
${field({ id: 'display', label: 'Display name', value: 'Anna', attrs: 'required', error: 'Enter a display name' })}
${select('lang', 'Language', ['English', 'Українська', 'Dansk'])}
${check('Email me the newsletter')}
${row('<button type="submit" class="btn state filled">Save</button>')}
</form>
<hr>
${row(btn('Delete account', 'outlined', 'data-open="gone"'))}
</main>
${dialog('gone', 'Delete account?', 'Your orders and saved addresses are deleted. This can\u2019t be undone.', act('Cancel') + act('Delete account', 'value="delete"'))}`, true);

const shop = [['home', 'Home', true], ['grid_view', 'Catalogue'], ['shopping_bag', 'Basket'], ['person', 'Account']];
const orders = [['1042', 'Shipped', 'Arrives Friday'], ['1038', 'Packing', 'Leaves tomorrow'], ['1021', 'Delivered', 'Left at the door']];
page('store', 'Store (adaptive)', `<style>
.shell { display:flex; min-height:calc(100vh - 40px); }
.shell > div { flex:1; min-width:0; padding-bottom:88px; }
body > .nav-bar { position:fixed; gap:0; z-index:4; left:0; right:0; bottom:0; }
.panes { display:grid; gap:24px; padding:16px; align-items:start; }
.fab-spot { position:fixed; z-index:4; right:16px; bottom:80px; }
@media (min-width:600px) { .panes { padding:24px; } .fab-spot { bottom:24px; } .shell > div { padding-bottom:0; } }
@media (min-width:840px) { .panes { grid-template-columns:360px 1fr; } .shell .back { display:none; } }
@media (max-width:839px) { .shell:not(.detail) .detail-pane, .shell.detail .list-pane { display:none; } }
@media (max-width:599px) { body:has(.shell.detail) .fab-spot { display:none; } }
@media (max-width:599px) { .shell .rail { display:none; } }
@media (min-width:600px) { body > .nav-bar { display:none; } body:has(.nav-bar) .snackbar { bottom:16px; } }
</style>
<div class="shell">
<nav class="rail" aria-label="Main">${shop.map((s) => navItem(...s)).join('')}</nav>
<div>
<header class="app-bar"><h1>Orders</h1>${ib('search', 'Search orders')}${ib('account_circle', 'Account')}</header>
<main class="panes">
<section class="list-pane" aria-label="Orders">
${row(chip('Open', false), chip('This month', false))}
<div class="list">${orders.map(([n, s, d], x) => item({ tag: 'button', lead: i('package_2'), title: `Order ${n}`, sub: `${s} · ${d}`, attrs: `type="button" ${x === 0 ? 'aria-current="true"' : ''} data-order="${n}" data-status="${s}. ${d}."` })).join('')}</div>
</section>
<section class="card outlined detail-pane" aria-live="polite">
<div class="row">${ib('arrow_back', 'Back to orders', 'back')}<h2 id="order-title">Order 1042</h2></div>
<p class="note" id="order-status">Shipped. Arrives Friday.</p>
<div class="progress-linear" role="progressbar" aria-label="Delivery progress" aria-valuenow="70" data-value="70"></div>
${tabs('Order', [['items', 'Items'], ['address', 'Address']])}
<div role="tabpanel" id="items" aria-labelledby="items-tab"><ul class="list">${item({ title: 'Fabric cover', sub: 'Green, A5', trail: '<small>€24</small>' })}${item({ title: 'Card sleeve', sub: 'Pack of 3', trail: '<small>€9</small>' })}</ul></div>
<div role="tabpanel" id="address" aria-labelledby="address-tab" hidden>12 Harbour Street, Aarhus</div>
${row(btn('Track parcel', 'filled', 'data-snackbar="Tracking link copied"'), btn('Cancel order', 'outlined', 'data-open="cancel"'))}
</section>
</main>
</div>
</div>
<button type="button" class="fab state fab-spot">${i('add')}New order</button>
<nav class="nav-bar" aria-label="Main">${shop.map((s) => navItem(...s)).join('')}</nav>
${dialog('cancel', 'Cancel this order?', 'The items go back on sale and you are refunded.', act('Keep order') + act('Cancel order', 'value="cancel"'))}
<script>
document.addEventListener('click', (event) => {
  const order = event.target.closest('[data-order]');
  if (event.target.closest('.back')) document.querySelector('.shell').classList.remove('detail');
  if (!order) return;
  document.querySelector('.shell').classList.add('detail');
  for (const other of document.querySelectorAll('[data-order]')) other.removeAttribute('aria-current');
  order.setAttribute('aria-current', 'true');
  document.getElementById('order-title').textContent = 'Order ' + order.dataset.order;
  document.getElementById('order-status').textContent = order.dataset.status;
});
</script>`, true);

page('index', 'Overview', main('M3 rules playground',
  note('Components and screens built from the rule files. A wrong page means fixing the rule or the page.'),
  '<div id="overview" style="display:flex;flex-direction:column;gap:32px"></div>'));

const widths = [['390', 'Phone', true], ['768', 'Tablet'], ['1200', 'Desktop']];
page('screens', 'Screens', `<main class="page" id="viewer">
<h1>Screens</h1>
<p class="note"></p>
<div class="bar">
<div class="group" role="group" aria-label="Window size">${widths.map(([w, t, on]) => btn(t, '', `data-width="${w}" aria-pressed="${!!on}"`)).join('')}</div>
<a class="btn state outlined" data-full href="store.html">${i('open_in_full')}Open full screen</a>
</div>
<div class="stage"><iframe title="Screen preview" src="about:blank"></iframe></div>
</main>`);

// Theme builder
const roleGroups = [
  ['Primary', ['primary', 'on-primary', 'primary-container', 'on-primary-container']],
  ['Secondary', ['secondary', 'on-secondary', 'secondary-container', 'on-secondary-container']],
  ['Tertiary', ['tertiary', 'on-tertiary', 'tertiary-container', 'on-tertiary-container']],
  ['Error', ['error', 'on-error', 'error-container', 'on-error-container']],
  ['Surface', ['surface', 'on-surface', 'surface-variant', 'on-surface-variant']],
  ['Surface containers', ['surface-container-lowest', 'surface-container-low', 'surface-container', 'surface-container-high', 'surface-container-highest']],
  ['Outline and inverse', ['outline', 'outline-variant', 'inverse-surface', 'inverse-on-surface', 'inverse-primary']],
];
const onOf = (role) => {
  if (role.startsWith('on-')) return role.slice(3);
  if (role === 'inverse-on-surface') return 'inverse-surface';
  if (role === 'inverse-primary') return 'inverse-surface';
  if (role.startsWith('surface')) return 'on-surface';
  if (role === 'outline' || role === 'outline-variant') return 'on-surface';
  return role === 'inverse-surface' ? 'inverse-on-surface' : `on-${role}`;
};
const swatch = (role, ink = onOf(role)) => `<li style="background:var(--${role});color:var(--${ink})">${role}</li>`;
const colour = (name, label, optional = true) => `<label class="swatch-input"><input type="color" name="${name}"><span>${label}${optional ? `<small class="note" data-optional="${name}"></small>` : ''}</span></label>${optional ? ib('close', `Clear ${label.toLowerCase()}`, '', `data-clear="${name}"`) : ''}`;
const presets = [['baseline', 'Baseline'], ['#0b57d0', 'Blue'], ['#146c2e', 'Green'], ['#b3261e', 'Red'], ['#8c5000', 'Amber']];
const variants = [['TonalSpot', 'Tonal spot'], ['Fidelity', 'Fidelity'], ['Content', 'Content'], ['Vibrant', 'Vibrant'], ['Expressive', 'Expressive'], ['Neutral', 'Neutral'], ['Monochrome', 'Monochrome']];
const native = (name, label, options) => `<label class="pick">${label}<select name="${name}">${options.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>`;

page('theme', 'Theme builder', `<main class="page" id="builder">
<h1>Theme builder</h1>
${note('Choose a source colour and the whole playground, screens included, takes the theme. It stays in this browser.')}
<p class="field-error" data-problem role="alert" hidden></p>
<div class="builder">
<section class="controls" aria-label="Theme settings">
<h3>Source colour</h3>
${row(...presets.map(([v, t]) => `<button type="button" class="chip state" data-preset="${v}" aria-pressed="false">${t}</button>`))}
<div class="row">${colour('source', 'Your colour', false)}</div>
${native('variant', 'Scheme variant', variants)}
<h3>Contrast</h3>
<div class="group" role="group" aria-label="Contrast">${[['0', 'Standard'], ['0.5', 'Medium'], ['1', 'High']].map(([v, t]) => btn(t, '', `data-contrast="${v}" aria-pressed="false"`)).join('')}</div>
<h3>Brand colours, optional</h3>
<div class="row">${colour('secondary', 'Secondary')}</div>
<div class="row">${colour('tertiary', 'Tertiary')}</div>
<div class="row">${colour('neutral', 'Neutral')}</div>
<h3>Extra colour, such as success</h3>
<div class="row">${colour('extra', 'Extra')}</div>
${check('Harmonise it towards the source', 'name="harmonise"')}
${native('font', 'Typeface', ['Roboto Flex', 'Inter', 'Noto Sans', 'Nunito', 'Roboto Serif'].map((f) => [f, f]))}
</section>
<section aria-label="Preview">
<h2>Components</h2>
<div class="card outlined">
${row(btn('Filled'), btn('Tonal', 'tonal'), btn('Outlined', 'outlined'), btn('Text', 'text'), ib('favorite', 'Favourite', 'filled'))}
${row(chip('Selected', true), chip('Filter', false), `<input type="checkbox" role="switch" class="switch" checked aria-label="Sample switch">`, `<button type="button" class="fab state" aria-label="Compose">${i('edit')}</button>`)}
<div class="field"><div class="box"><input id="t-name" placeholder=" "><label for="t-name">Name</label></div><div class="supporting">Supporting text</div></div>
<div class="slider" style="--p:.6"><input type="range" min="0" max="100" value="60" aria-label="Sample slider"><i class="active"></i><i class="inactive"></i><i class="stop"></i><i class="handle a"></i></div>
<ul class="list">${item({ lead: '<span class="avatar" aria-hidden="true">A</span>', title: 'Anna Koval', sub: 'Order shipped' })}${item({ lead: i('inventory_2'), title: 'Parcel 1042', sub: 'Arrives Friday' })}</ul>
${row(btn('Show a snackbar', 'tonal', 'data-snackbar="Saved" data-action="Undo"'))}
</div>
<h2>Colour roles</h2>
${roleGroups.map(([name, roles]) => `<h3>${name}</h3><ul class="roles">${roles.map((r) => swatch(r)).join('')}</ul>`).join('')}
<div data-extra hidden><h3>Extra</h3><ul class="roles">${swatch('extra', 'on-extra')}${swatch('on-extra', 'extra')}${swatch('extra-container', 'on-extra-container')}${swatch('on-extra-container', 'extra-container')}</ul></div>
<h2>CSS</h2>
${row(btn('Copy CSS', 'outlined', 'data-copy data-snackbar="CSS copied"', 'content_copy'))}
<pre data-code tabindex="0" aria-label="Theme CSS"></pre>
</section>
</div>
</main>
<script type="module" src="theme-builder.js"></script>`);
