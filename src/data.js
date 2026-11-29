// Product data and calculator rates. Prices are demo values in UAH.
export const img = (id, w = 1200, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=80`;

export const profiles = [
  { id: 'econom', name: 'Економ', chambers: 3, depth: 58, rate: 2800, u: '1,3', note: 'Для балконів і нежитлових приміщень' },
  { id: 'standard', name: 'Стандарт', chambers: 5, depth: 70, rate: 3600, u: '1,0', note: 'Для квартир, найпопулярніший вибір' },
  { id: 'warm', name: 'Тепло', chambers: 7, depth: 82, rate: 4600, u: '0,7', note: 'Для приватних будинків' },
];

export const glass = [
  { id: 'double', name: 'Двокамерний', add: 0 },
  { id: 'energy', name: 'Енергозберігаючий з аргоном', add: 650 },
  { id: 'acoustic', name: 'Шумозахисний', add: 900 },
];

export const colors = [
  { id: 'white', name: 'Білий', frame: '#f4f5f6', stroke: '#c9ced3', add: 0 },
  { id: 'anthracite', name: 'Антрацит', frame: '#383e45', stroke: '#22262b', add: 0.12 },
  { id: 'oak', name: 'Золотий дуб', frame: '#b07a3c', stroke: '#7d5226', add: 0.15 },
];

export const extras = { sash: 1800, net: 450, sill: 900, installShare: 0.15 };

export const categories = [
  { id: 'windows', name: 'Вікна' },
  { id: 'doors', name: 'Вхідні двері' },
  { id: 'sliding', name: 'Розсувні системи' },
  { id: 'panoramic', name: 'Панорамне скління' },
];

export const products = [
  { cat: 'windows', name: 'Вікно поворотно-відкидне', from: 6800, photo: '1613324061338-19d4528a5be9', specs: ['Профілі на 3, 5 або 7 камер', 'Фурнітура Roto, Німеччина', 'Мікропровітрювання'] },
  { cat: 'windows', name: 'Балконний блок', from: 14500, photo: '1615965149280-8c380be22930', specs: ['Двері і вікно в одній рамі', 'Низький поріг 20 мм', 'Ламінація з двох боків'] },
  { cat: 'windows', name: 'Вікно з фрамугою', from: 9200, photo: '1787539386490-85a97302af03', specs: ['Верхня частина відкидна', 'Для високих стель від 3 м', 'Збільшене армування'] },
  { cat: 'doors', name: 'Вхідні двері з терморозривом', from: 32000, photo: '1613544723301-176686aa9f09', specs: ['Клас зламостійкості RC4', 'Три контури ущільнення', 'Утеплення 80 мм'] },
  { cat: 'doors', name: 'Двері зі склом', from: 27500, photo: '1628744448840-55bdb2497bd4', specs: ['Триплекс 44.2', 'Багатозапірний замок', 'Колір за RAL'] },
  { cat: 'sliding', name: 'Підйомно-розсувна система HST', from: 68000, photo: '1702724758750-9ff8d50f02e5', specs: ['Стулки до 300 кг', 'Поріг урівень з підлогою', 'Відкривається однією рукою'] },
  { cat: 'sliding', name: 'Портальна система PSK', from: 42000, photo: '1774199679021-db3b421867c3', specs: ['Відкидання і зсув', 'Бюджетніша за HST', 'До 4 метрів ширини'] },
  { cat: 'panoramic', name: 'Панорамне вікно в підлогу', from: 38000, photo: '1726471809607-b7f016a1696e', specs: ['Висота до 3,2 м', 'Алюміній або ПВХ', 'Мультифункціональне скло'] },
  { cat: 'panoramic', name: 'Фасадне скління', from: 9500, unit: 'м²', photo: '1721815693498-cc28507c0ba2', specs: ['Стоєчно-ригельна система', 'Проєкт і розрахунок навантажень', 'Монтаж з вишки'] },
];

export const uah = (n) => Math.round(n).toLocaleString('uk-UA') + ' ₴';
