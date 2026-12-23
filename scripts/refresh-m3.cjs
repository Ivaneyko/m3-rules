#!/usr/bin/env node
// Adapted from abhixv/google-m3-expressive-design-skill (MIT, © 2026 abhixv), see NOTICE.md.
/*
 * refresh-m3.js — re-scrape m3.material.io so this skill can be updated when Material changes.
 *
 * Why this exists: m3.material.io is an Angular SPA. Fetching the page HTML gives you a title and
 * nothing else, so WebFetch/curl on a guideline URL returns an empty shell. The real content is
 * fetched at runtime as JSON. This script follows the same path the site does:
 *
 *   1. GET /                             -> find the hashed main bundle, e.g. /static/angular/main.<hash>.js
 *   2. grep the bundle for carbonVersion:"<YYYY-MM-DD_HH-MM-SS>"   (the content snapshot id)
 *   3. grep the bundle for the route table: {"slug":..,"exportedCarbonFileId":"<uuid>.json",..}
 *   4. GET /_dsm/content/m3/<carbonVersion>/<uuid>.json            (the actual page body)
 *
 * Caveat: steps 2–3 read minified JS, so they are the fragile part. If Material reorganizes its
 * bundle these regexes break — re-derive them by searching the bundle for "carbonVersion" and for a
 * known slug such as "building-with-m3-expressive".
 *
 * Usage:
 *   node refresh-m3.js routes                    list every slug -> content id
 *   node refresh-m3.js pages   <outdir>          write every page as markdown
 *   node refresh-m3.js images  <outdir>          write every page image + INDEX.tsv
 *   node refresh-m3.js json    <slug>            print one page's raw JSON (for checking the converter)
 *
 * Component token tables (the "Tokens & specs" module on a specs page) load from
 * _dsm/data/dsdb-m3/<carbonVersion>/TOKEN_TABLE.<component id>.json; `pages` fetches them too. System-level
 * values the site doesn't show in a table come from the generated androidx sources, plain text on GitHub:
 *   https://raw.githubusercontent.com/androidx/androidx/androidx-main/compose/material3/material3/
 *     src/commonMain/kotlin/androidx/compose/material3/tokens/{TypeScaleTokens,ShapeTokens,
 *     ExpressiveMotionTokens,StandardMotionTokens,ElevationTokens,MotionTokens}.kt
 *   .../androidx/compose/material3/MaterialShapes.kt      (the 35 shape names)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const https = require('https');

const HOST = 'https://m3.material.io';

function get(url, binary, depth = 0) {
  return new Promise((resolve, reject) => {
    if (depth > 5) return reject(new Error('too many redirects'));
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        return get(new URL(res.headers.location, url).href, binary, depth + 1).then(resolve, reject);
      }
      if (res.statusCode !== 200) { res.resume(); return reject(new Error('HTTP ' + res.statusCode + ' ' + url)); }
      const chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve(binary ? Buffer.concat(chunks) : Buffer.concat(chunks).toString('utf8')));
    }).on('error', reject);
  });
}

let _bundle = null;
async function bundle() {
  if (_bundle) return _bundle;
  const html = await get(HOST + '/');
  const m = html.match(/\/static\/angular\/main\.[a-f0-9]+\.js/);
  if (!m) throw new Error('main bundle not found in homepage HTML — site structure changed');
  _bundle = await get(HOST + m[0]);
  return _bundle;
}

async function carbonVersion() {
  const m = (await bundle()).match(/carbonVersion:"([^"]+)"/);
  if (!m) throw new Error('carbonVersion not found in bundle — site structure changed');
  return m[1];
}

async function routes() {
  const src = await bundle();
  const re = /"slug":"([^"]+)","exportedCarbonFileId":"([0-9a-f-]+\.json)","carbonPath":"([^"]+)"/g;
  const out = [];
  let m;
  while ((m = re.exec(src))) out.push({ slug: m[1], fileId: m[2], carbonPath: m[3] });
  const seen = new Set();
  const uniq = out.filter(r => !seen.has(r.fileId) && seen.add(r.fileId));
  if (!uniq.length) throw new Error('route table not found in bundle — site structure changed');
  return uniq;
}

const pageUrl = (v, fileId) => `${HOST}/_dsm/content/m3/${v}/${fileId}`;

// --- HTML fragment -> markdown -------------------------------------------------
// The page JSON holds Froala HTML: paragraphs, lists whose items wrap <p>, tables whose cells wrap
// <p>, tooltip elements around glossary words, and a Material Symbols ligature ("star", "warning")
// in front of notes. Convert it to plain markdown an agent can read in one pass.

const decode = s => s
  .replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/&rsquo;/g, '’').replace(/&lsquo;/g, '‘').replace(/&rdquo;/g, '”')
  .replace(/&ldquo;/g, '“').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–').replace(/&hellip;/g, '…')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&amp;/g, '&');

// inline HTML -> one line of markdown
function inline(h) {
  let s = h || '';
  // a list inside a caption becomes "a; b; c"
  s = s.replace(/<\/li>\s*<li[^>]*>/gi, '; ').replace(/<\/?(li|ul|ol)\b[^>]*>/gi, ' ');
  s = s.replace(/<br\s*\/?>/gi, ' ').replace(/<\/?p[^>]*>/gi, ' ');
  s = s.replace(/<a [^>]*href="([^"]*)"[^>]*>(.*?)<\/a>/gis, (_, href, t) => {
    const txt = inline(t);
    return txt ? `[${txt}](${href})` : '';
  });
  s = s.replace(/<(strong|b)\b[^>]*>(.*?)<\/\1>/gis, (_, __, t) => { const x = inline(t); return x ? '**' + x + '**' : ''; });
  s = s.replace(/<(em|i)\b[^>]*>(.*?)<\/\1>/gis, (_, __, t) => { const x = inline(t); return x ? '*' + x + '*' : ''; });
  s = s.replace(/<code[^>]*>(.*?)<\/code>/gis, (_, t) => '`' + decode(t.replace(/<[^>]+>/g, '')).trim() + '`');
  s = s.replace(/<[^>]+>/g, '');
  s = decode(s).replace(/\s+/g, ' ').trim();
  // "**Foo** bar" glued as "**Foo**bar" in the source
  s = s.replace(/(\*\*[^*\s](?:[^*]*[^*\s])?\*\*)(?=[A-Za-z0-9])/g, '$1 ');
  return s.replace(/\s+([;,.:])/g, '$1');
}

function table(h) {
  // lay cells out on a grid so rowspan and colspan land in the right column
  const rows = [];
  [...h.matchAll(/<tr[^>]*>(.*?)<\/tr>/gis)].forEach((r, ri) => {
    rows[ri] = rows[ri] || [];
    let col = 0;
    for (const c of r[1].matchAll(/<t([hd])([^>]*)>(.*?)<\/t\1>/gis)) {
      while (rows[ri][col] !== undefined) col++;
      const rs = +((c[2].match(/rowspan="?(\d+)/i) || [])[1] || 1);
      const cs = +((c[2].match(/colspan="?(\d+)/i) || [])[1] || 1);
      const txt = inline(c[3]).replace(/\|/g, '\\|');
      for (let y = 0; y < rs; y++) for (let x = 0; x < cs; x++) {
        rows[ri + y] = rows[ri + y] || [];
        rows[ri + y][col + x] = y === 0 && x === 0 ? txt : (y > 0 ? txt : '');
      }
      col += cs;
    }
  });
  if (!rows.length) return '';
  for (const r of rows) for (let i = 0; i < r.length; i++) if (r[i] === undefined) r[i] = '';
  const n = Math.max(...rows.map(r => r.length));
  const pad = r => r.concat(Array(n - r.length).fill(''));
  const line = r => '| ' + pad(r).join(' | ') + ' |';
  return '\n' + [line(rows[0]), '| ' + Array(n).fill('---').join(' | ') + ' |', ...rows.slice(1).map(line)].join('\n') + '\n';
}

// innermost list first, so nested lists indent under their item
function lists(s) {
  const re = /<(ul|ol)\b[^>]*>((?:(?!<(?:ul|ol)\b)[\s\S])*?)<\/\1>/i;
  let m;
  while ((m = s.match(re))) {
    const ordered = m[1].toLowerCase() === 'ol';
    const indent = t => t.replace(/[\u0000\u0001]/g, '\n').split('\n').filter(x => x.trim()).map(x => '  ' + x);
    const items = [];
    let n = 0;
    // an <li>, or a nested list placed straight in the outer list (then it belongs to the item before)
    for (const it of m[2].matchAll(/<li[^>]*>([\s\S]*?)<\/li>|\u0000([\s\S]*?)\u0001/gi)) {
      if (it[2] !== undefined) {
        if (items.length) items[items.length - 1] += '\n' + indent(it[2]).join('\n');
        else items.push(indent(it[2]).join('\n'));
        continue;
      }
      const at = it[1].indexOf('\u0000');
      const head = inline(at < 0 ? it[1] : it[1].slice(0, at));
      const sub = at < 0 ? [] : indent(it[1].slice(at));
      items.push([(ordered ? `${++n}. ` : '- ') + head, ...sub].join('\n'));
    }
    // \u0000 … \u0001 wrap a converted list, so an outer <li> can indent it
    s = s.slice(0, m.index) + '\u0000' + items.join('\n') + '\u0001' + s.slice(m.index + m[0].length);
  }
  return s.replace(/[\u0000\u0001]/g, '\n\n');
}

function html2md(h) {
  if (!h) return '';
  let s = h.replace(/<app-froala-tooltip-element[^>]*>(.*?)<\/app-froala-tooltip-element>/gis, '$1');
  s = s.replace(/<table[\s\S]*?<\/table>/gi, t => '\n' + table(t) + '\n');
  // a <br> inside a paragraph starts a new paragraph (the site separates them with <br><br>);
  // move a <br> that ends inside a link or bold text out of it first, so the split doesn't cut the tag
  s = s.replace(/((?:\s*<br\s*\/?>)+)\s*(<\/(?:a|strong|b|em|i)>)/gi, '$2$1');
  s = s.replace(/<p([^>]*)>([\s\S]*?)<\/p>/gi, (_, a, t) => `<p${a}>` + t.replace(/(\s*<br\s*\/?>\s*)+/gi, '</p><p>') + '</p>');
  s = lists(s);
  // blocks: headings and paragraphs become their own lines; anything still inline is joined
  s = s.replace(/<h([1-6])[^>]*>(.*?)<\/h\1>/gis, (_, n, t) => '\n\n' + '#'.repeat(+n) + ' ' + inline(t) + '\n\n');
  s = s.replace(/<p[^>]*>(.*?)<\/p>/gis, (_, t) => '\n\n' + inline(t) + '\n\n');
  s = s.replace(/<br\s*\/?>/gi, '\n');
  s = s.split('\n').map(line => (/^(\||- |\s+- |\d+\. |#)/.test(line) ? line : inline(line))).join('\n');
  s = s.replace(/^\s*(star|warning|info|error|lightbulb)\s*(Note|Caution|Warning|Important|Tip):\s*/gim, '**$2:** ');
  return s.replace(/[ \t]+\n/g, '\n').replace(/\n{3,}/g, '\n\n').trim();
}
const strip = h => inline(h);

// boilerplate repeated on every specs page, with no rule in it
const BOILERPLATE = /^Color values are implemented through design tokens\./;
const MODIFIER = { DO: 'Do', "DON'T": "Don't", CAUTION: 'Caution' };

// --- token tables ---------------------------------------------------------------
// A specs page's "Tokens & specs" module loads _dsm/data/dsdb-m3/<version>/TOKEN_TABLE.<component>.json:
// the component's token sets, each token's display group, and a reference tree per context
// (platform, theme, contrast, font…) ending in a resolved value. The snapshot writes the web,
// light, default-contrast value, plus the dark and contrast values where they differ.

const tokenTableUrl = (v, id) => `${HOST}/_dsm/data/dsdb-m3/${v}/TOKEN_TABLE.${id}.json`;
// contexts reported beside the main value when they differ from it
const VARIANTS = [['Dark'], ['Medium contrast'], ['High contrast'], ['Desktop']];

function fmtValue(r) {
  if (!r || r.undefined) return '';
  // the JSON leaves a zero out, so a measurement with a unit and no value is 0
  const len = x => (x ? +(+(x.value || 0)).toFixed(2) + (x.unit === 'POINTS' ? 'pt' : x.unit === 'PERCENT' ? '%' : 'dp') : '');
  if (r.length) return len(r.length);
  if (r.shape) {
    const sh = r.shape;
    const f = (sh.family || '').replace('SHAPE_FAMILY_', '').toLowerCase().replace(/_/g, ' ');
    if (f === 'circular') return 'full';
    const d = len(sh.defaultSize || {});
    const corners = ['topLeft', 'topRight', 'bottomRight', 'bottomLeft'].map(k => (sh[k] ? len(sh[k]) : d));
    const base = corners.every(c => c === corners[0]) ? corners[0] : 'corners ' + corners.join(' ') + ' (top-left, top-right, bottom-right, bottom-left)';
    return f && f !== 'rounded corners' ? `${f} ${base}` : base;
  }
  if (r.type) {
    const t = r.type;
    // the typeface is the theme's choice (and Google Sans in Google's own contexts), so it's left out
    return [
      t.fontSize && t.lineHeight ? `${t.fontSize.value}/${t.lineHeight.value}` : len(t.fontSize),
      t.fontWeight, t.fontTracking && t.fontTracking.value ? 'tracking ' + t.fontTracking.value : ''].filter(Boolean).join(' ');
  }
  if (r.opacity !== undefined) return String(+(+r.opacity).toFixed(3));
  if (r.elevation) return len(r.elevation);
  if (r.fontWeight !== undefined) return String(r.fontWeight);
  if (r.fontSize) return len(r.fontSize);
  if (r.lineHeight) return len(r.lineHeight);
  if (r.fontTracking) return len(r.fontTracking);
  if (r.fontNames) return '';
  if (r.color) return r.color.hex || '';
  const k = Object.keys(r)[0];
  return k ? k + ' ' + JSON.stringify(r[k]).slice(0, 60) : '';
}

function renderTokenTable(sys, setNames) {
  const tag = Object.fromEntries(sys.tags.map(t => [t.name, t.displayName]));
  const groups = Object.fromEntries(sys.displayGroups.map(g => [g.name, g]));
  const groupPath = n => { const out = []; for (let g = groups[n]; g; g = groups[g.parentGroup]) out.unshift(g.displayName); return out.join(' / '); };
  const groupOrder = n => { const out = []; for (let g = groups[n]; g; g = groups[g.parentGroup]) out.unshift(g.orderInParentTokenSet ?? g.orderInParentDisplayGroup ?? 0); return out; };
  const cmp = (a, b) => { for (let i = 0; i < Math.max(a.length, b.length); i++) { const d = (a[i] ?? -1) - (b[i] ?? -1); if (d) return d; } return 0; };
  const firstRef = n => (n && n.childNodes && n.childNodes[0] ? n.childNodes[0].tokenName : '');
  const describe = c => {
    const ref = firstRef(c.referenceTree), val = fmtValue(c.resolvedValue);
    const r = ref ? '`' + ref + '`' : '';
    return r && val ? `${r} = ${val}` : r || val;
  };
  // the main value: each context group at its own default (light theme, default contrast, mobile…),
  // except the platform, where the web wins, and the audience, where third-party apps (3P) win
  const groupOf = t => t.split('/tags/')[0];
  const groupName = Object.fromEntries(sys.contextTagGroups.map(g => [g.name, g.displayName]));
  const defaults = new Set(sys.contextTagGroups.map(g => g.defaultTag));
  const preferred = t => (groupName[groupOf(t)] === 'Platform' && tag[t] === 'Web') || (groupName[groupOf(t)] === 'Audience' && tag[t] === '3P');
  const score = (c, need) => {
    const tags = c.contextTags || [];
    if (need && !tags.some(t => tag[t] === need)) return -1e9;
    return tags.reduce((s, t) => s + (tag[t] === need || preferred(t) ? 3 : defaults.has(t) ? 1 : -10), 0);
  };
  const best = (trees, need) => trees.reduce((b, c) => (score(c, need) > score(b, need) ? c : b), trees[0]);

  const out = [];
  for (const setName of setNames) {
    const set = sys.tokenSets.find(s => s.displayName === setName || s.tokenSetName === setName);
    if (!set) continue;
    const toks = sys.tokens.filter(t => t.name.startsWith(set.name + '/'));
    const live = toks.filter(t => !t.deprecationMessage);
    live.sort((a, b) => cmp(groupOrder(a.displayGroup), groupOrder(b.displayGroup)) || (a.orderInDisplayGroup ?? 0) - (b.orderInDisplayGroup ?? 0));
    const rows = [];
    for (const t of live) {
      const trees = ((sys.contextualReferenceTrees[t.name] || {}).contextualReferenceTree) || [];
      if (!trees.length) continue;
      const def = best(trees, null), main = describe(def);
      const other = [];
      for (const [v] of VARIANTS) {
        const c = best(trees, v);
        if (score(c, v) > -1e9) { const d = describe(c); if (d && d !== main) other.push(`${v}: ${d}`); }
      }
      rows.push([groupPath(t.displayGroup), '`' + t.tokenNameSuffix + '`', main, other.join('; ')].map(x => String(x).replace(/\|/g, '\\|')));
    }
    const skipped = toks.length - live.length;
    out.push(`#### Tokens: ${set.displayName} (\`${set.tokenSetName}\`)`);
    if (rows.length) {
      const hasOther = rows.some(r => r[3]);
      const head = hasOther ? ['State / part', 'Token', 'Value (web, light, default contrast)', 'Other contexts'] : ['State / part', 'Token', 'Value (web, light, default contrast)'];
      out.push(['| ' + head.join(' | ') + ' |', '| ' + head.map(() => '---').join(' | ') + ' |',
        ...rows.map(r => '| ' + (hasOther ? r : r.slice(0, 3)).join(' | ') + ' |')].join('\n'));
    }
    if (skipped) out.push(`*${skipped} deprecated token${skipped > 1 ? 's' : ''} left out.*`);
  }
  return out.join('\n\n');
}

let TOKEN_TABLES = {}; // "<id>|<set names>" -> markdown, filled before pages are written
const tokenKey = ch => {
  const id = (ch.resourceName || '').split('components/')[1];
  const sets = ((ch.moduleConfigurationOverrides || {}).tokenSets) || [];
  return id + '|' + sets.join('\u0001');
};

function chunkToMd(ch) {
  const footer = strip(ch.footer), alt = strip(ch.altText);
  if (ch.contentChunkType === 'RESOURCE') {
    if (ch.libraryModuleType === 'TOKEN_TABLE') return TOKEN_TABLES[tokenKey(ch)] || '*[Token table: not fetched.]*';
    return '';
  }
  if (ch.contentChunkType === 'IMAGE' || ch.contentChunkType === 'VIDEO') {
    const link = ch.linkUrl ? ` (${ch.linkUrl})` : '';
    // a custom caption name marks a link card (blog, overview pages), not a Do/Don't example
    if (ch.captionModifierCustomName) {
      return `> **Card: ${strip(ch.captionModifierCustomName)}**${footer ? ' — ' + footer : ''}${alt ? ` *(${alt})*` : ''}${link}`;
    }
    const kind = MODIFIER[ch.captionModifier] || (ch.contentChunkType === 'VIDEO' ? 'Video' : 'Figure');
    const text = footer || alt;
    if (!text) return link ? `> **${kind}:**${link}` : '';
    const extra = footer && alt && !footer.includes(alt) ? ` *(Picture: ${alt})*` : '';
    return `> **${kind}:** ${text}${extra}${link}`;
  }
  const parts = [];
  const md = html2md(ch.htmlValue).split('\n\n').filter(p => !BOILERPLATE.test(p)).join('\n\n');
  if (md) parts.push(md);
  if (footer && !md.includes(footer)) parts.push(`> **${MODIFIER[ch.captionModifier] || 'Caption'}:** ${footer}`);
  if (ch.linkUrl) parts.push(`Link: ${ch.linkUrl}`);
  if (ch.snippetCode) parts.push('```' + (ch.snippetLanguage || '') + '\n' + ch.snippetCode + '\n```');
  return parts.join('\n\n');
}

function pageToMd(d) {
  const L = ['# ' + (d.headerTitle || d.title || '(untitled)')];
  if (d.description) L.push('> ' + strip(d.description));
  L.push('slug: ' + d.slug + '  |  updated: ' + (d.updatedTimestamp || '?'));
  // XR (spatial) guidance goes last, so the 2D guidance reads without it
  const secs = d.sections || [];
  const ordered = [...secs.filter(s => s.name !== 'XR'), ...secs.filter(s => s.name === 'XR')];
  // each tab is a level-2 heading; the page's own headings move one level down under it
  const demote = md => md.replace(/^(#{1,5}) /gm, '#$1 ');
  for (const sec of ordered) {
    const notes = [];
    if (sec.name === 'XR') notes.push('extended reality only, not 2D or web');
    if (sec.isVisible === false) notes.push('tab hidden on the site');
    if (sec.name) L.push('## ' + sec.name + (notes.length ? ' (' + notes.join('; ') + ')' : ''));
    for (const blk of sec.contentBlocks || []) {
      if (blk.isHidden) continue;
      if (blk.title) L.push('#### ' + strip(blk.title));
      for (const ch of blk.contentChunks || []) {
        const md = chunkToMd(ch);
        if (md) L.push(ch.libraryModuleType === 'TOKEN_TABLE' ? md : demote(md));
      }
    }
  }
  return L.join('\n\n').replace(/\n{3,}/g, '\n\n') + '\n';
}

// --- concurrency --------------------------------------------------------------
async function pool(items, worker, conc = 12) {
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(conc, items.length) }, async () => {
    while (i < items.length) await worker(items[i++]);
  }));
}

(async () => {
  const [cmd, outdir] = process.argv.slice(2);

  if (cmd === 'routes') {
    for (const r of await routes()) console.log([r.slug, r.carbonPath, r.fileId].join('\t'));
    return;
  }

  if (cmd === 'json') {
    const slug = outdir;
    if (!slug) throw new Error('usage: refresh-m3.js json <slug>');
    const v = await carbonVersion();
    const r = (await routes()).find(x => x.slug === slug);
    if (!r) throw new Error('no route ' + slug);
    process.stdout.write(await get(pageUrl(v, r.fileId)));
    return;
  }

  if (cmd === 'pages') {
    if (!outdir) throw new Error('usage: refresh-m3.js pages <outdir>');
    const v = await carbonVersion();
    const rs = await routes();
    fs.mkdirSync(outdir, { recursive: true });
    console.error(`carbonVersion=${v}  routes=${rs.length}`);
    let ok = 0, bad = 0;
    const pages = [];
    await pool(rs, async r => {
      try { pages.push([r, JSON.parse(await get(pageUrl(v, r.fileId)))]); }
      catch (e) { bad++; console.error('  fail ' + r.slug + ': ' + e.message); }
    });
    // token tables: one download per component (each file is large), rendered for every set list a page asks for
    const byId = new Map();
    for (const [, d] of pages) for (const sec of d.sections || []) for (const blk of sec.contentBlocks || []) for (const ch of blk.contentChunks || []) {
      if (ch.libraryModuleType !== 'TOKEN_TABLE') continue;
      const key = tokenKey(ch), id = key.split('|')[0];
      if (!byId.has(id)) byId.set(id, new Set());
      byId.get(id).add(key);
    }
    let tables = 0;
    for (const [id, keys] of byId) {
      try {
        const sys = JSON.parse(await get(tokenTableUrl(v, id))).system;
        for (const key of keys) {
          const names = key.split('|')[1] ? key.split('|')[1].split('\u0001') : sys.tokenSets.map(s => s.displayName);
          TOKEN_TABLES[key] = renderTokenTable(sys, names);
          tables++;
        }
      } catch (e) { console.error('  token table ' + id + ' failed: ' + e.message); }
    }
    for (const [r, d] of pages) {
      fs.writeFileSync(path.join(outdir, r.slug.replace(/[\/\\]/g, '_') + '.md'), pageToMd(d));
      ok++;
    }
    console.error(`wrote ${ok} pages (${tables} token tables from ${byId.size} components), ${bad} failed`);
    return;
  }

  if (cmd === 'images') {
    if (!outdir) throw new Error('usage: refresh-m3.js images <outdir>');
    const v = await carbonVersion();
    const rs = await routes();
    fs.mkdirSync(outdir, { recursive: true });

    // collect (slug, url, caption) for every image chunk
    const found = [];
    await pool(rs, async r => {
      let d;
      try { d = JSON.parse(await get(pageUrl(v, r.fileId))); } catch (e) { return; }
      for (const sec of d.sections || []) for (const blk of sec.contentBlocks || []) {
        if (blk.isHidden) continue;
        for (const ch of blk.contentChunks || []) {
          if (!ch.imageUrl || !/^https?:/.test(ch.imageUrl)) continue;
          found.push({ slug: r.slug, url: ch.imageUrl, cap: strip(ch.footer) || strip(ch.altText) || strip(blk.title) || '' });
        }
      }
    });
    console.error('images found: ' + found.length);

    // reserve filenames up front so workers never collide
    const taken = new Set();
    for (const f of found) {
      const sub = f.slug.replace(/[\/\\]/g, '_');
      const base = (f.cap || 'image').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 70) || 'image';
      const ext = (f.url.match(/\.(png|jpe?g|gif|webp|svg)/i) || [, 'png'])[1].toLowerCase();
      let rel = `${sub}/${base}.${ext}`, k = 2;
      while (taken.has(rel)) rel = `${sub}/${base}-${k++}.${ext}`;
      taken.add(rel);
      f.rel = rel;
    }
    for (const s of new Set(found.map(f => f.rel.split('/')[0]))) fs.mkdirSync(path.join(outdir, s), { recursive: true });

    const idx = [];
    let ok = 0, bad = 0;
    await pool(found, async f => {
      const dest = path.join(outdir, f.rel);
      if (fs.existsSync(dest) && fs.statSync(dest).size > 500) { idx.push(f.rel + '\t' + f.cap); ok++; return; }
      for (let a = 0; a < 3; a++) {
        try {
          const buf = await get(f.url, true);
          if (buf.length < 500) break;
          fs.writeFileSync(dest, buf);
          idx.push(f.rel + '\t' + f.cap);
          ok++;
          return;
        } catch (e) { await new Promise(r => setTimeout(r, 400 * (a + 1))); }
      }
      bad++;
    }, 16);
    idx.sort();
    fs.writeFileSync(path.join(outdir, 'INDEX.tsv'), idx.join('\n') + '\n');
    console.error(`downloaded ${ok}, failed ${bad}`);
    return;
  }

  console.error('usage: refresh-m3.js routes | pages <outdir> | images <outdir> | json <slug>');
  process.exit(1);
})().catch(e => { console.error('ERROR: ' + e.message); process.exit(1); });
