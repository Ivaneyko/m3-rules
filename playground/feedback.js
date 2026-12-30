// Progress indicators and the loading indicator, drawn from components/feedback.md.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';
  const add = (parent, tag, cls) => {
    const el = parent.appendChild(document.createElementNS(NS, tag));
    if (cls) el.setAttribute('class', cls);
    return el;
  };

  // Linear: 4 thick, 4 apart, a 4 stop dot when determinate. Wave: amplitude 3, wavelength 40
  // (20 when indeterminate), 10 high.
  function linear(el) {
    const wavy = 'wavy' in el.dataset;
    const unknown = !('value' in el.dataset);
    const height = wavy ? 10 : 4;
    const svg = add(el, 'svg');
    svg.setAttribute('height', height);
    const track = add(svg, 'path', 'track');
    const active = add(svg, 'path', 'active');
    const stop = add(svg, 'path', 'stop');
    // A stroke from `from` to `to`, measured to the outside of its round caps.
    const line = (from, to, amplitude, length, phase) => {
      const first = from + 2;
      const last = to - 2;
      if (last < first) return '';
      let d = '';
      for (let x = first; ; x = Math.min(x + 2, last)) {
        const y = height / 2 + amplitude * Math.sin(((x - phase) / length) * 2 * Math.PI);
        d += `${d ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(2)}`;
        if (x >= last) return last === first ? `${d}h.01` : d;
      }
    };
    return (time) => {
      const width = el.clientWidth;
      const phase = still ? 0 : (time / 1000) * (unknown ? 20 : 40);
      let start = 0;
      // At the very start the active indicator is a dot.
      let end = Math.max(4, width * (el.dataset.value / 100));
      if (unknown) {
        const t = still ? 0.5 : (time % 1800) / 1800;
        end = Math.min(width, width * 1.6 * t);
        start = Math.max(0, width * (1.6 * t - 0.6));
      }
      active.setAttribute('d', line(start, end, wavy ? 3 : 0, unknown ? 20 : 40, phase));
      const before = start > 0 ? line(0, start - 4, 0, 1, 0) : '';
      const after = line(end > 0 ? end + 4 : 0, width, 0, 1, 0);
      track.setAttribute('d', before + after);
      stop.setAttribute('d', unknown || end > width - 4 ? '' : `M${width - 2} ${height / 2}h.01`);
    };
  }

  // Circular: 40 (48 wavy), 4 thick, 4 apart, wave amplitude 1.6 and wavelength 15, clockwise from
  // the top. The wave scales with the size.
  function circular(el) {
    const wavy = 'wavy' in el.dataset;
    const unknown = !('value' in el.dataset);
    const base = wavy ? 48 : 40;
    const size = Number(el.dataset.size) || base;
    const svg = add(el, 'svg');
    svg.setAttribute('width', size);
    svg.setAttribute('height', size);
    svg.setAttribute('viewBox', `0 0 ${base} ${base}`);
    const track = add(svg, 'path', 'track');
    const active = add(svg, 'path', 'active');
    const c = base / 2;
    const amplitude = wavy ? 1.6 : 0;
    const radius = c - 2 - amplitude;
    const waves = Math.round((2 * Math.PI * radius) / 15);
    const gap = 8 / radius; // 4 clear plus the two round caps
    const turn = 2 * Math.PI;
    const arc = (from, to, amp, phase) => {
      let d = '';
      for (let a = from; ; a = Math.min(a + 0.05, to)) {
        const r = radius + amp * Math.sin(a * waves - phase);
        d += `${d ? 'L' : 'M'}${(c + r * Math.sin(a)).toFixed(2)} ${(c - r * Math.cos(a)).toFixed(2)}`;
        if (a >= to) return d;
      }
    };
    return (time) => {
      const phase = still ? 0 : time / 160;
      let from = 0;
      let to = turn * (el.dataset.value / 100);
      if (unknown) {
        from = still ? 0 : (time / 1400) * turn;
        to = from + turn * (still ? 0.3 : 0.15 + 0.5 * Math.abs(Math.sin(time / 900)));
      }
      active.setAttribute('d', arc(from, Math.max(to, from + 0.001), amplitude, phase));
      const rest = turn - (to - from);
      track.setAttribute('d', rest > 2 * gap ? arc(to + gap, from + turn - gap, 0, 0) : '');
    };
  }

  // Loading indicator: the active shape (38 of 48) loops through seven shapes. The sources give the
  // count, not the outlines, so these outlines are approximations.
  function loading(el) {
    const wave = (n, depth) => (a) => 1 - depth + depth * Math.cos(n * a);
    const oval = (x, y) => (a) => (x * y) / Math.hypot(y * Math.cos(a), x * Math.sin(a));
    // A pentagon with rounded corners, and a capsule tilted 45 degrees.
    const pentagon = (a) => 0.9 + 0.07 * Math.cos(5 * a) + 0.02 * Math.cos(10 * a);
    const pill = (a) => {
      const t = a - Math.PI / 4;
      const c = Math.abs(Math.cos(t));
      const s = Math.abs(Math.sin(t));
      const half = 0.38;
      const r = 0.62;
      return s * (half / Math.max(c, 1e-6)) <= r && c > 1e-6 && (r / Math.max(s, 1e-6)) * c <= half ? r / s : half * c + Math.sqrt(Math.max(0, r * r - half * half * s * s));
    };
    const shapes = [wave(10, 0.09), wave(9, 0.055), pentagon, pill, wave(8, 0.14), wave(4, 0.14), oval(1, 0.72)];
    const size = Number(el.dataset.size) || 48;
    el.style.width = el.style.height = `${size}px`;
    const shape = el.appendChild(document.createElement('i'));
    const radii = shapes.map((f) => Array.from({ length: 120 }, (_, k) => f((k / 120) * 2 * Math.PI)));
    return (time) => {
      const step = still ? 0 : time / 650;
      const index = Math.floor(step) % radii.length;
      const t = Math.min(1, (step % 1) * 1.6);
      const eased = 1 - (1 - t) ** 3;
      const spin = still ? 0 : (Math.floor(step) + eased) * 90;
      const next = radii[(index + 1) % radii.length];
      shape.style.clipPath = `polygon(${radii[index]
        .map((r, k) => {
          const mixed = r + (next[k] - r) * eased;
          const a = ((k / 120) * 360 + spin) * (Math.PI / 180);
          return `${(50 + 50 * mixed * Math.sin(a)).toFixed(2)}% ${(50 - 50 * mixed * Math.cos(a)).toFixed(2)}%`;
        })
        .join(',')})`;
    };
  }

  const draw = [
    ...[...document.querySelectorAll('.progress-linear')].map(linear),
    ...[...document.querySelectorAll('.progress-circular')].map(circular),
    ...[...document.querySelectorAll('.loading')].map(loading),
  ];
  const frame = (time) => {
    for (const update of draw) update(time);
    requestAnimationFrame(frame);
  };
  if (draw.length) requestAnimationFrame(frame);

  // Determinate demo: progress that really advances.
  let timer;
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-run]');
    if (!button) return;
    const targets = document.querySelectorAll(`#${button.dataset.run} [data-value]`);
    let value = 0;
    clearInterval(timer);
    timer = setInterval(() => {
      value += 2;
      for (const t of targets) {
        t.dataset.value = value;
        t.setAttribute('aria-valuenow', value);
      }
      if (value >= 100) clearInterval(timer);
    }, 80);
  });
})();
