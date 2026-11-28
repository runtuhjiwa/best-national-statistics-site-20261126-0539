// charts.js — grafik SVG tanpa pustaka, digambar dari data di data.js.
// Satu pekerjaan saja: mengubah deret {year, value} menjadi grafik garis
// atau batang yang responsif, lengkap dengan label sumbu dan nilai.

const NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs) {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
  return el;
}

function fmt(v, unit) {
  if (unit === '%') return v.toLocaleString('id-ID', { maximumFractionDigits: 2 }) + '%';
  if (unit === 'Rp triliun') return 'Rp' + v.toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' T';
  return v.toLocaleString('id-ID', { maximumFractionDigits: 2 });
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const start = Math.floor(min / s) * s;
  const ticks = [];
  for (let t = start; t <= max + s * 0.5; t += s) ticks.push(Math.round(t * 100) / 100);
  return ticks;
}

// Grafik garis dengan titik, label nilai, dan garis nol bila deretnya
// melewati angka negatif (misalnya pertumbuhan 2020).
export function lineChart(series, { height = 260 } = {}) {
  const W = 640, H = height, PL = 56, PR = 14, PT = 28, PB = 30;
  const pts = series.points;
  const values = pts.map((p) => p.value);
  let min = Math.min(...values), max = Math.max(...values);
  const pad = (max - min) * 0.15 || 1;
  min -= pad; max += pad;
  const x = (i) => PL + (i * (W - PL - PR)) / (pts.length - 1);
  const y = (v) => PT + ((max - v) * (H - PT - PB)) / (max - min);

  const svg = svgEl('svg', {
    viewBox: `0 0 ${W} ${H}`, role: 'img',
    'aria-label': series.title, class: 'chart',
  });
  // Hanya garis bantu yang benar-benar berada di dalam area plot, supaya
  // label sumbu tidak menabrak label tahun di bawah atau nilai di atas.
  for (const t of niceTicks(min, max, 4).filter((t) => t >= min && t <= max)) {
    const gy = y(t);
    svg.appendChild(svgEl('line', { x1: PL, y1: gy, x2: W - PR, y2: gy, class: 'grid' }));
    const lab = svgEl('text', { x: PL - 8, y: gy + 4, class: 'tick', 'text-anchor': 'end' });
    lab.textContent = fmt(t, series.unit);
    svg.appendChild(lab);
  }
  if (min < 0 && max > 0) {
    svg.appendChild(svgEl('line', { x1: PL, y1: y(0), x2: W - PR, y2: y(0), class: 'zero' }));
  }
  const path = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.value).toFixed(1)}`).join(' ');
  svg.appendChild(svgEl('path', { d: path, class: 'line', fill: 'none' }));
  const area = `${path} L${x(pts.length - 1).toFixed(1)},${H - PB} L${x(0).toFixed(1)},${H - PB} Z`;
  svg.insertBefore(svgEl('path', { d: area, class: 'area', fill: 'none' }), svg.querySelector('.line'));
  pts.forEach((p, i) => {
    svg.appendChild(svgEl('circle', { cx: x(i), cy: y(p.value), r: 4.5, class: 'dot' }));
    const val = svgEl('text', { x: x(i), y: y(p.value) - 10, class: 'vlabel', 'text-anchor': 'middle' });
    val.textContent = fmt(p.value, series.unit);
    svg.appendChild(val);
    const yr = svgEl('text', { x: x(i), y: H - 8, class: 'tick', 'text-anchor': 'middle' });
    yr.textContent = p.year;
    svg.appendChild(yr);
  });
  return svg;
}

// Grafik batang horizontal dengan label nilai di ujung batang.
export function barChart(items, { valueKey = 'value', labelKey = 'label', unit = '', height = 300 } = {}) {
  const W = 640, H = height, PL = 170, PR = 64, PT = 8, PB = 8;
  const max = Math.max(...items.map((d) => d[valueKey])) * 1.08;
  const rowH = (H - PT - PB) / items.length;
  const svg = svgEl('svg', {
    viewBox: `0 0 ${W} ${H}`, role: 'img',
    'aria-label': 'Grafik batang', class: 'chart',
  });
  items.forEach((d, i) => {
    const cy = PT + rowH * i + rowH / 2;
    const bw = ((W - PL - PR) * d[valueKey]) / max;
    const lab = svgEl('text', { x: PL - 10, y: cy + 4, class: 'barlabel', 'text-anchor': 'end' });
    lab.textContent = d[labelKey];
    svg.appendChild(lab);
    svg.appendChild(svgEl('rect', {
      x: PL, y: cy - 11, width: Math.max(bw, 2), height: 22, rx: 4, class: 'bar',
    }));
    const val = svgEl('text', { x: PL + Math.max(bw, 2) + 8, y: cy + 4, class: 'vlabel' });
    val.textContent = fmt(d[valueKey], unit);
    svg.appendChild(val);
  });
  return svg;
}

// Donat sederhana untuk pembagian (misalnya struktur umur).
export function donutChart(items, { size = 220 } = {}) {
  const total = items.reduce((s, d) => s + d.share, 0);
  const R = 80, C = 2 * Math.PI * R;
  const svg = svgEl('svg', {
    viewBox: `0 0 ${size} ${size}`, role: 'img',
    'aria-label': 'Grafik donat', class: 'chart donut',
  });
  const cx = size / 2, cy = size / 2;
  let offset = 0.25;
  items.forEach((d, i) => {
    const frac = d.share / total;
    const circle = svgEl('circle', {
      cx, cy, r: R, fill: 'none', class: `slice s${i}`,
      'stroke-dasharray': `${(frac * C).toFixed(1)} ${C.toFixed(1)}`,
      'stroke-dashoffset': (-offset * C).toFixed(1),
    });
    svg.appendChild(circle);
    offset += frac;
  });
  const mid = svgEl('text', { x: cx, y: cy - 4, class: 'donut-mid', 'text-anchor': 'middle' });
  mid.textContent = '100%';
  svg.appendChild(mid);
  const sub = svgEl('text', { x: cx, y: cy + 16, class: 'donut-sub', 'text-anchor': 'middle' });
  sub.textContent = 'penduduk';
  svg.appendChild(sub);
  return svg;
}
