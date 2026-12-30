// The theme builder: a colour scheme from a source colour with Google's material-color-utilities,
// following foundations/color.md (roles, three contrast levels, extra colours).
const builder = document.getElementById('builder');
const status = builder.querySelector('[data-problem]');

let m3;
try {
  m3 = await import('/vendor/material-color-utilities/index.js');
} catch {
  status.hidden = false;
  status.textContent = 'The colour library isn’t installed. Run npm install in the repo, then reload.';
}

const DEFAULTS = { source: '#6750a4', variant: 'TonalSpot', contrast: '0', secondary: '', tertiary: '', neutral: '', extra: '', harmonise: true, font: 'Roboto Flex' };
const kebab = (name) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

const stored = () => {
  try {
    return JSON.parse(localStorage.getItem('m3-theme'));
  } catch {
    return null;
  }
};
let choice = { ...DEFAULTS, ...stored()?.choice };
// Baseline means no override at all: the pages use the values from the token files.
let baseline = !stored()?.css;

function schemeCss(dark) {
  const { argbFromHex: argb, hexFromArgb: hex, Hct, TonalPalette, MaterialDynamicColors: roles } = m3;
  const Scheme = m3[`Scheme${choice.variant}`];
  const scheme = new Scheme(Hct.fromInt(argb(choice.source)), dark, Number(choice.contrast));
  for (const key of ['secondary', 'tertiary', 'neutral']) {
    if (!choice[key]) continue;
    scheme[`${key}Palette`] = TonalPalette.fromInt(argb(choice[key]));
    if (key === 'neutral') scheme.neutralVariantPalette = TonalPalette.fromInt(argb(choice[key]));
  }
  const lines = Object.getOwnPropertyNames(roles)
    .filter((name) => !name.endsWith('PaletteKeyColor') && roles[name]?.getArgb)
    .map((name) => `  --${kebab(name)}: ${hex(roles[name].getArgb(scheme))};`);
  if (choice.extra) {
    const group = m3.customColor(argb(choice.source), { value: argb(choice.extra), name: 'extra', blend: choice.harmonise });
    for (const [name, value] of Object.entries(group[dark ? 'dark' : 'light'])) {
      lines.push(`  --${kebab(name.replace(/color/i, (c) => (c === 'Color' ? 'Extra' : 'extra')))}: ${hex(value)};`);
    }
  }
  return lines.join('\n');
}

function css() {
  const font = choice.font === 'Roboto Flex' ? '' : `\n  --font: '${choice.font}', system-ui, sans-serif;`;
  return `:root {${font}\n${schemeCss(false)}\n}\n:root[data-theme='dark'] {\n${schemeCss(true)}\n}\n`;
}

function save() {
  if (!m3) return;
  if (baseline && choice.font === DEFAULTS.font) localStorage.removeItem('m3-theme');
  else {
    const text = baseline ? `:root { --font: '${choice.font}', system-ui, sans-serif; }\n` : css();
    localStorage.setItem('m3-theme', JSON.stringify({ choice, font: choice.font, css: text }));
  }
  window.applyTheme();
  show();
}

function show() {
  for (const control of builder.querySelectorAll('[name]')) {
    if (control.type === 'checkbox') control.checked = choice[control.name];
    else if (control.type === 'color') control.value = choice[control.name] || '#808080';
    else control.value = choice[control.name];
  }
  for (const button of builder.querySelectorAll('[data-contrast]')) button.setAttribute('aria-pressed', !baseline && button.dataset.contrast === choice.contrast);
  for (const button of builder.querySelectorAll('[data-preset]')) button.setAttribute('aria-pressed', baseline ? button.dataset.preset === 'baseline' : button.dataset.preset === choice.source);
  for (const note of builder.querySelectorAll('[data-optional]')) note.textContent = choice[note.dataset.optional] || 'from the source';
  builder.querySelector('[data-extra]').hidden = !choice.extra || baseline;
  builder.querySelector('[data-code]').textContent = baseline ? '/* Baseline: the values in tokens.css. Pick a source colour to build your own. */' : css();
}

builder.addEventListener('input', (event) => {
  const control = event.target.closest('[name]');
  if (!control) return;
  choice[control.name] = control.type === 'checkbox' ? control.checked : control.value;
  if (control.name !== 'font') baseline = false;
  save();
});

builder.addEventListener('click', async (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.contrast !== undefined) {
    choice.contrast = button.dataset.contrast;
    baseline = false;
  } else if (button.dataset.preset === 'baseline') {
    choice = { ...DEFAULTS };
    baseline = true;
  } else if (button.dataset.preset) {
    choice.source = button.dataset.preset;
    baseline = false;
  } else if (button.dataset.clear) choice[button.dataset.clear] = '';
  else if ('copy' in button.dataset) {
    await navigator.clipboard.writeText(builder.querySelector('[data-code]').textContent);
    return;
  } else return;
  save();
});

if (m3) show();
