// Window price calculator with a live SVG preview.
import { profiles, glass, colors, extras, uah } from './data.js';
import { gsap, reduced } from './lib/motion.js';
import { t, lang } from './lib/i18n.js';

const L = (en, uk) => (lang === 'uk' ? uk : en);

const round100 = (n) => Math.round(n / 100) * 100;

export function initCalculator() {
  const form = document.querySelector('#calc');
  if (!form) return;

  // Option groups rendered from data
  form.querySelector('[data-profiles]').innerHTML = profiles
    .map(
      (p) => `<label><input class="peer sr-only" type="radio" name="profile" value="${p.id}" ${p.id === 'standard' ? 'checked' : ''} />
      <span class="opt"><b class="block font-semibold">${t(p.name)}</b><span class="text-sm opacity-70">${p.chambers} ${L('chambers', 'камер')}, ${p.depth} ${L('mm', 'мм')}</span></span></label>`,
    )
    .join('');
  form.querySelector('[data-glass]').innerHTML = glass
    .map((g, i) => `<label><input class="peer sr-only" type="radio" name="glass" value="${g.id}" ${i === 0 ? 'checked' : ''} /><span class="opt">${t(g.name)}</span></label>`)
    .join('');
  form.querySelector('[data-colors]').innerHTML = colors
    .map(
      (c, i) => `<label class="cursor-pointer"><input class="peer sr-only" type="radio" name="color" value="${c.id}" ${i === 0 ? 'checked' : ''} />
      <span class="swatch" style="--c:${c.frame}"><span class="sr-only">${t(c.name)}</span></span></label>`,
    )
    .join('');

  const out = {
    price: document.querySelector('#calc-price'),
    lines: document.querySelector('#calc-lines'),
    w: document.querySelector('#w-val'),
    h: document.querySelector('#h-val'),
    color: document.querySelector('#color-name'),
    frame: document.querySelector('#preview-frame'),
    panes: document.querySelector('#preview-panes'),
    dimW: document.querySelector('#dim-w'),
    dimH: document.querySelector('#dim-h'),
  };
  const shown = { v: 0 };

  function update() {
    const d = new FormData(form);
    const w = Number(d.get('width'));
    const h = Number(d.get('height'));
    const sashes = Number(d.get('sashes'));
    const area = (w * h) / 1e6;
    const p = profiles.find((x) => x.id === d.get('profile'));
    const g = glass.find((x) => x.id === d.get('glass'));
    const c = colors.find((x) => x.id === d.get('color'));

    const lines = [[`${L('Profile', 'Профіль')} ${t(p.name)}, ${area.toFixed(2)} ${L('m²', 'м²')}`, area * p.rate]];
    if (g.add) lines.push([t(g.name), area * g.add]);
    if (c.add) lines.push([`${L('Laminate', 'Ламінація')}: ${t(c.name).toLowerCase()}`, area * p.rate * c.add]);
    if (sashes) lines.push([`${L('Opening sashes', 'Стулки, що відкриваються')}: ${sashes}`, sashes * extras.sash]);
    if (d.get('net')) lines.push([L('Insect screen', 'Москітна сітка'), Math.max(1, sashes) * extras.net]);
    if (d.get('sill')) lines.push([L('Window sill', 'Підвіконня'), (w / 1000) * extras.sill]);
    const sub = lines.reduce((s, l) => s + l[1], 0);
    if (d.get('install')) lines.push([L('Fitting, reveals, old window removal', 'Монтаж, відкоси, вивіз старого вікна'), sub * extras.installShare]);
    const total = round100(lines.reduce((s, l) => s + l[1], 0));

    out.w.textContent = `${w} ${L('mm', 'мм')}`;
    out.h.textContent = `${h} ${L('mm', 'мм')}`;
    out.color.textContent = t(c.name);
    out.lines.innerHTML = lines.map(([n, v]) => `<li class="flex justify-between gap-4"><span class="text-white/55">${n}</span><span>${uah(round100(v))}</span></li>`).join('');
    if (reduced) out.price.textContent = uah(total);
    else gsap.to(shown, { v: total, duration: 0.6, ease: 'power3.out', onUpdate: () => (out.price.textContent = uah(round100(shown.v))) });
    draw(w, h, sashes, c);
  }

  // Frame keeps the real proportions; opening sashes show the dashed opening marker
  function draw(w, h, sashes, c) {
    const box = 200;
    const s = box / Math.max(w, h);
    const fw = w * s;
    const fh = h * s;
    const x = (260 - fw) / 2;
    const y = (240 - fh) / 2 + 6;
    Object.entries({ x, y, width: fw, height: fh }).forEach(([k, v]) => out.frame.setAttribute(k, v));
    out.frame.setAttribute('fill', c.frame);
    out.frame.setAttribute('stroke', c.stroke);
    const panes = Math.max(1, sashes === 0 ? 1 : sashes === 1 ? 2 : 3);
    const pw = fw / panes;
    let svg = '';
    for (let i = 0; i < panes; i++) {
      const px = x + i * pw;
      const opening = sashes === 0 ? false : sashes === 1 ? i === panes - 1 : i !== 1;
      svg += `<rect x="${px + 8}" y="${y + 8}" width="${pw - 16}" height="${fh - 16}" rx="1.5" fill="url(#sky)" stroke="${c.stroke}" stroke-width="1.5"/>`;
      if (opening) {
        const right = i < panes / 2;
        const hx = right ? px + pw - 8 : px + 8;
        const ox = right ? px + 8 : px + pw - 8;
        svg += `<path d="M${ox} ${y + 8} L${hx} ${y + fh / 2} L${ox} ${y + fh - 8}" fill="none" stroke="#16181b" stroke-opacity=".45" stroke-width="1" stroke-dasharray="4 4"/>`;
        svg += `<rect x="${hx + (right ? -6 : 2)}" y="${y + fh / 2 - 10}" width="4" height="20" rx="2" fill="#16181b"/>`;
      }
    }
    out.panes.innerHTML = svg;
    out.dimW.setAttribute('x', 130);
    out.dimW.setAttribute('y', y - 8);
    out.dimW.textContent = w;
    out.dimH.setAttribute('transform', `translate(${x - 10} ${y + fh / 2}) rotate(-90)`);
    out.dimH.textContent = h;
  }

  form.addEventListener('input', update);
  update();
}
