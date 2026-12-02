import './style.css';
import { initCalculator } from './calculator.js';
import { initMotion, gsap, reduced, cursor } from './lib/motion.js';
import { initUI } from './lib/ui.js';

// Profile anatomy: hotspots on the cross-section explain what is inside the frame
const parts = [
  { x: 27, y: 48, title: 'Сталеве армування', text: 'U-подібний профіль 1,5 мм усередині рами. Вікно не веде від перепадів температур, і стулка не провисає через роки.' },
  { x: 16, y: 26, title: '7 повітряних камер', text: 'Кожна камера як окремий шар повітря. У профілі Тепло їх сім, тому рама не холодна навіть у мороз.' },
  { x: 46, y: 22, title: 'Три контури ущільнення', text: 'Гума EPDM не дубіє на холоді і не пропускає протяг. Міняти її не доведеться років 15.' },
  { x: 62, y: 52, title: 'Аргон між склом', text: 'Інертний газ проводить тепло гірше за повітря. Разом з енергозберігаючим склом це мінус 30% втрат тепла через вікно.' },
  { x: 77, y: 17, title: 'Теплий дистанційний профіль', text: 'Композит замість алюмінію по краю склопакета. Саме тому на склі взимку не з\'являється конденсат.' },
];
const stage = document.querySelector('#anatomy');
const info = document.querySelector('#anatomy-info');
const list = document.querySelector('#anatomy-list');
stage.insertAdjacentHTML(
  'beforeend',
  parts.map((p, i) => `<button type="button" class="hotspot" style="left:${p.x}%;top:${p.y}%" data-part="${i}" aria-pressed="${i === 0}" aria-label="${p.title}">${i + 1}</button>`).join(''),
);
list.innerHTML = parts.map((p, i) => `<button type="button" class="tab" role="tab" data-part="${i}" aria-selected="${i === 0}">${i + 1}. ${p.title}</button>`).join('');
const showPart = (i) => {
  document.querySelectorAll('[data-part]').forEach((b) => {
    const on = Number(b.dataset.part) === i;
    b.setAttribute(b.classList.contains('hotspot') ? 'aria-pressed' : 'aria-selected', String(on));
  });
  info.innerHTML = `<p class="text-sm text-steel">${i + 1} з ${parts.length}</p><h3 class="mt-2 text-2xl font-bold">${parts[i].title}</h3><p class="mt-3 leading-relaxed text-graphite/75">${parts[i].text}</p>`;
  if (!reduced) gsap.from(info.children, { y: 12, opacity: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out' });
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-part]');
  if (b) showPart(Number(b.dataset.part));
});
showPart(0);

initUI();
initMotion();
initCalculator();
cursor();

if (!reduced) {
  // Hero: wordmark rises, the photo card lands on its tilt, then straightens out on scroll
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from('.giant', { yPercent: 40, opacity: 0, duration: 1.4 })
    .fromTo('.tilt', { y: 120, rotate: 6, opacity: 0 }, { y: 0, rotate: -2.5, opacity: 1, duration: 1.6 }, 0.25)
    .from('.tilt img', { scale: 1.3, duration: 2 }, 0.25)
    .from('.hero-fade', { y: 20, opacity: 0, duration: 1, stagger: 0.08 }, 0.9);
  gsap.to('.tilt', { rotate: 0, scale: 1.04, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom 40%', scrub: true } });
  gsap.to('.giant', { yPercent: 30, ease: 'none', scrollTrigger: { trigger: '[data-hero]', start: 'top top', end: 'bottom top', scrub: true } });

  // Process line draws as the steps scroll past
  gsap.fromTo('#process-line', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '#process', start: 'top 70%', end: 'bottom 60%', scrub: true } });
}
