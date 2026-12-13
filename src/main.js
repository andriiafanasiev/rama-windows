import './style.css';
import { applyDict, langSwitch, t, lang } from './lib/i18n.js';
import { uk } from './uk.js';
import { products, profiles, projects, img, uah } from './data.js';
import { initCalculator } from './calculator.js';
import { initUI } from './lib/ui.js';
import { initMotion, gsap, reduced } from './lib/motion.js';

applyDict(uk);
const L = (en, ukText) => (lang === 'uk' ? ukText : en);

// Marquee
const words = [L('Own factory', 'Власне виробництво'), L('Free measuring', 'Безкоштовний замір'), L('Roto hardware', 'Фурнітура Roto'), L('10-year warranty', 'Гарантія 10 років'), L('Fitting in one day', 'Монтаж за один день')];
document.querySelectorAll('[data-marquee]').forEach((el) => (el.innerHTML = words.map((w) => `<span>${w}<i class="not-italic text-signal">■</i></span>`).join('')));

// Products bento: the first one is tall
document.querySelector('[data-products]').innerHTML = products
  .map(
    (p, i) => `
  <a href="#measure" class="product ${i === 0 ? 'md:row-span-2 lg:col-span-2 lg:row-span-2 min-h-[420px] lg:min-h-[640px]' : i === 3 ? 'lg:col-span-2' : ''}">
    <img src="${img(p.photo, i === 0 ? 1200 : 900, i === 0 ? 1300 : 700)}" alt="" loading="lazy" />
    <div class="relative z-10 flex items-end justify-between gap-6">
      <div>
        <p class="text-sm text-white/70">${L('from', 'від')} ${uah(p.from)}</p>
        <h3 class="mt-1 font-display text-2xl font-semibold uppercase md:text-3xl">${t(p.name)}</h3>
        <p class="mt-2 max-w-sm text-[15px] text-white/70">${t(p.text)}</p>
      </div>
      <span class="p-arrow shrink-0" aria-hidden="true">↗</span>
    </div>
  </a>`,
  )
  .join('');

// Profile cards
document.querySelector('[data-profile-cards]').innerHTML = profiles
  .map(
    (p) => `
  <article class="profile-card ${p.id === 'standard' ? 'is-pick' : ''}">
    <div class="flex items-center justify-between gap-4">
      <h3 class="font-display text-2xl font-semibold uppercase">${t(p.name)}</h3>
      ${p.id === 'standard' ? `<span class="rounded bg-signal px-2.5 py-1 text-xs font-semibold text-graphite">${L('Most chosen', 'Найпопулярніший')}</span>` : ''}
    </div>
    <p class="mt-2 text-sm opacity-65">${t(p.note)}</p>
    <div class="chambers mt-8" aria-hidden="true">${Array.from({ length: 7 }, (_, i) => `<span class="${i < p.chambers ? 'on' : ''}"></span>`).join('')}</div>
    <dl class="mt-8 grid gap-3 text-[15px]">
      <div class="flex justify-between border-b border-current/12 pb-3"><dt class="opacity-60">${L('Chambers', 'Камер')}</dt><dd class="font-semibold">${p.chambers}</dd></div>
      <div class="flex justify-between border-b border-current/12 pb-3"><dt class="opacity-60">${L('Depth', 'Глибина')}</dt><dd class="font-semibold">${p.depth} ${L('mm', 'мм')}</dd></div>
      <div class="flex justify-between border-b border-current/12 pb-3"><dt class="opacity-60">${L('Heat loss (U)', 'Тепловтрати (U)')}</dt><dd class="font-semibold">${p.u} W/m²K</dd></div>
      <div class="flex justify-between"><dt class="opacity-60">${L('Per m²', 'За м²')}</dt><dd class="font-semibold">${L('from', 'від')} ${uah(p.rate)}</dd></div>
    </dl>
  </article>`,
  )
  .join('');

// Projects
document.querySelector('[data-projects]').innerHTML = projects
  .map(
    (p) => `
  <article class="project">
    <div class="overflow-hidden rounded-lg"><img src="${img(p.photo, 900, 1100)}" alt="${t(p.name)}" class="aspect-[9/11] w-full object-cover" loading="lazy" /></div>
    <h3 class="mt-4 font-display text-lg font-semibold uppercase">${t(p.name)}</h3>
    <p class="mt-1 text-graphite/60">${t(p.text)}</p>
  </article>`,
  )
  .join('');

initUI();
langSwitch();
initCalculator();
initMotion();

if (!reduced) {
  gsap.to('.hero-in', { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.1, delay: 0.5 });
  gsap.from('.pane', { scale: 0.6, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.12, delay: 0.3 });
  gsap.from('.handle, .spec-card', { opacity: 0, y: 20, duration: 0.8, ease: 'back.out(1.6)', stagger: 0.15, delay: 1.2 });
  gsap.fromTo('[data-process-line]', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#process ol', start: 'top 80%', end: 'bottom 50%', scrub: true } });
} else document.querySelectorAll('.hero-in').forEach((el) => (el.style.opacity = 1));
