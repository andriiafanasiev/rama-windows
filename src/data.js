// Products and calculator rates in English and Ukrainian. Prices are demo values in UAH.
import { lang } from './lib/i18n.js';

export const img = (id, w = 1200, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`;

export const profiles = [
  { id: 'econom', name: { en: 'Basic', uk: 'Економ' }, chambers: 3, depth: 58, rate: 2800, u: '1.3', note: { en: 'Balconies and storage rooms', uk: 'Балкони і нежитлові приміщення' } },
  { id: 'standard', name: { en: 'Standard', uk: 'Стандарт' }, chambers: 5, depth: 70, rate: 3600, u: '1.0', note: { en: 'Apartments, our most popular choice', uk: 'Квартири, найпопулярніший вибір' } },
  { id: 'warm', name: { en: 'Warm', uk: 'Тепло' }, chambers: 7, depth: 82, rate: 4600, u: '0.7', note: { en: 'Private houses', uk: 'Приватні будинки' } },
];

export const glass = [
  { id: 'double', name: { en: 'Double glazing', uk: 'Двокамерний' }, add: 0 },
  { id: 'energy', name: { en: 'Low-E with argon', uk: 'Енергозберігаючий з аргоном' }, add: 650 },
  { id: 'acoustic', name: { en: 'Acoustic', uk: 'Шумозахисний' }, add: 900 },
];

export const colors = [
  { id: 'white', name: { en: 'White', uk: 'Білий' }, frame: '#f4f5f6', stroke: '#c9ced3', add: 0 },
  { id: 'anthracite', name: { en: 'Anthracite', uk: 'Антрацит' }, frame: '#383e45', stroke: '#22262b', add: 0.12 },
  { id: 'oak', name: { en: 'Golden oak', uk: 'Золотий дуб' }, frame: '#b07a3c', stroke: '#7d5226', add: 0.15 },
];

export const extras = { sash: 1800, net: 450, sill: 900, installShare: 0.15 };

export const products = [
  { id: 'windows', name: { en: 'Windows', uk: 'Вікна' }, from: 6800, photo: '1613324061338-19d4528a5be9', text: { en: 'Tilt-and-turn, with transoms or as balcony units. German Roto hardware.', uk: 'Поворотно-відкидні, з фрамугою або балконні блоки. Фурнітура Roto, Німеччина.' } },
  { id: 'doors', name: { en: 'Entrance doors', uk: 'Вхідні двері' }, from: 27500, photo: '1613544723301-176686aa9f09', text: { en: 'Thermally broken, RC4 burglar resistance, three seal lines.', uk: 'З терморозривом, клас зламостійкості RC4, три контури ущільнення.' } },
  { id: 'sliding', name: { en: 'Sliding systems', uk: 'Розсувні системи' }, from: 42000, photo: '1702724758750-9ff8d50f02e5', text: { en: 'HST and PSK doors to the terrace, with a flush threshold.', uk: 'HST і PSK на терасу, поріг урівень з підлогою.' } },
  { id: 'panoramic', name: { en: 'Panoramic glazing', uk: 'Панорамне скління' }, from: 38000, photo: '1726471809607-b7f016a1696e', text: { en: 'Floor-to-ceiling windows up to 3.2 m, in aluminium or PVC.', uk: 'Вікна в підлогу до 3,2 м, з алюмінію або ПВХ.' } },
];

export const projects = [
  { photo: '1628744448840-55bdb2497bd4', name: { en: 'Family house, Ihren', uk: 'Будинок, Ігрень' }, text: { en: '14 windows, entrance door', uk: '14 вікон, вхідні двері' } },
  { photo: '1724931282671-2d3bcd6de8f2', name: { en: 'Barn house, Novoselivka', uk: 'Барнхаус, Новоселівка' }, text: { en: 'Panoramic glazing, warm profile', uk: 'Панорамне скління, профіль Тепло' } },
  { photo: '1721815693498-cc28507c0ba2', name: { en: 'Townhouse, Sokil', uk: 'Таунхаус, Сокіл' }, text: { en: 'Facade glazing, 3 floors', uk: 'Фасадне скління, 3 поверхи' } },
];

export const uah = (n) => Math.round(n).toLocaleString(lang === 'uk' ? 'uk-UA' : 'en-GB').replace(/,/g, ' ') + ' ₴';
