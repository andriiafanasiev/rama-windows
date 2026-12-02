import './style.css';
import { categories, products, profiles, img, uah } from './data.js';
import { initMotion } from './lib/motion.js';
import { initUI } from './lib/ui.js';

const tabs = document.querySelector('#cat-tabs');
const panels = document.querySelector('#cat-panels');

tabs.innerHTML = categories
  .map((c, i) => `<button type="button" role="tab" class="tab" id="t-${c.id}" aria-controls="${c.id}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''}>${c.name}</button>`)
  .join('');

panels.innerHTML = categories
  .map(
    (c, i) => `
  <div role="tabpanel" id="${c.id}" aria-labelledby="t-${c.id}" ${i ? 'hidden' : ''} class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    ${products
      .filter((p) => p.cat === c.id)
      .map(
        (p) => `
      <article class="flex flex-col overflow-hidden rounded-3xl bg-white">
        <img src="${img(p.photo, 800, 600)}" alt="" loading="lazy" class="aspect-[4/3] w-full object-cover" />
        <div class="flex grow flex-col p-5 sm:p-6">
          <h2 class="text-xl font-bold">${p.name}</h2>
          <ul class="mt-4 grid grow gap-2 text-sm text-graphite/70">
            ${p.specs.map((s) => `<li class="flex gap-2"><span class="mt-1.5 size-1.5 shrink-0 bg-signal"></span>${s}</li>`).join('')}
          </ul>
          <div class="mt-6 flex items-center justify-between gap-4 border-t border-graphite/10 pt-4">
            <p><span class="text-sm text-graphite/55">від</span> <b class="text-xl">${uah(p.from)}</b>${p.unit ? `<span class="text-sm text-graphite/55"> за ${p.unit}</span>` : ''}</p>
            <a href="./#contact" class="rounded-full bg-graphite px-4 py-2.5 text-sm font-semibold text-white">Замір</a>
          </div>
        </div>
      </article>`,
      )
      .join('')}
  </div>`,
  )
  .join('');

// Comparison table for window profiles
document.querySelector('#compare-head').innerHTML = '<th scope="col" class="p-4 text-left font-normal text-graphite/55">Профіль</th>' + profiles.map((p) => `<th scope="col" class="p-4 text-left text-lg font-bold">${p.name}</th>`).join('');
const rows = [
  ['Камер', (p) => p.chambers],
  ['Монтажна глибина', (p) => `${p.depth} мм`],
  ['Теплопередача, Вт/м²K', (p) => p.u],
  ['Ціна за м²', (p) => `від ${uah(p.rate)}`],
  ['Для чого', (p) => p.note],
];
document.querySelector('#compare-body').innerHTML = rows
  .map(([name, fn]) => `<tr class="border-t border-graphite/10"><th scope="row" class="p-4 text-left font-normal text-graphite/55">${name}</th>${profiles.map((p) => `<td class="p-4">${fn(p)}</td>`).join('')}</tr>`)
  .join('');

initUI();
initMotion();

// Open the tab from a link like catalog.html#doors
const hash = location.hash.slice(1);
if (categories.some((c) => c.id === hash)) document.querySelector(`#t-${hash}`).click();
