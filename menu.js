'use strict';

const categories = [
  ['all', 'Барлығы'], ['doner', 'Дөнер'], ['combo', 'Комбо'], ['baguettes', 'Багет'],
  ['fries', 'Фри'], ['drinks', 'Сусындар'], ['sauces', 'Тұздықтар'],
];
const categoryThumbs = {
  all: 'cat-all.jpg',
  doner: 'cat-doner.jpg',
  combo: 'cat-combo.jpg',
  baguettes: 'cat-baguettes.jpg',
  fries: 'cat-snacks.jpg',
  drinks: 'cat-drinks.jpg',
  sauces: 'cat-sauces.jpg',
};
const categoryLabels = Object.fromEntries(categories);

const catalog = [
  ['doner','doner','Тауық дөнері','Грильдегі лаваш. Өлшемін таңдаңыз.','doner',[['Кіші',1190],['Орта',1590],['Ұлы',2090]]],
  ['combo','doner-combo','Дөнер комбо','Дөнер, фри, тұздық және кола.','combo',[['Өлшем 1',2500],['Өлшем 1,5',3000]]],
  ['combo','student','Студент комбо','2 дөнер, фри, тұздық, халапеньо және 1 л кола.','student',3600],
  ['fries','fries','Фри','','fries',800],
  ['combo','baguette-combo','Тауық багет комбо','Тауық еті салынған багет, фри, тұздық және кола.','baguette-combo',2500],
  ['combo','set5','Дөнер сеті','5 тауық дөнері және 5 айран.','set5',7000],
  ['doner','shawarma','Ұлы шаурма','','shaurma',1090],
  ['fries','nuggets','Наггетс','','nuggets',1200],
  ['baguettes','baguette','Багет','','baguette',1190],
  ['baguettes','baguette-grill','Багет кәуаппен','','baguette-grill',1599],
  ['combo','combo-3','Комбо 3','','combo-3',9000],
  ['combo','box','Doner & Box','3 дөнер және 3 айран.','box',4500],
  ['combo','combo-5','5 комбо','5 тауық дөнері, 5 кола (0,5 л), 5 фри, тұздықтар және бұрыш.','combo-5',11000],
  ['sauces','garlic','Сарымсақ тұздығы','','garlic',200],
  ['sauces','cheese','Ірімшік тұздығы','','cheese',200],
  ['sauces','ketchup','Кетчуп','','ketchup',150],
  ['sauces','pepper','Ащы бұрыш','','pepper',150],
];
const drinkSizes = [['0,5 л', 450], ['1 л', 650], ['1,5 л', 850]];
const drinks = [
  ['cola','Кола','coca cola coca-cola', drinkSizes, '', ['drink-cola-05.jpg','drink-cola-1.jpg','drink-cola-15.jpg']],
  ['fanta','Фанта','fanta', drinkSizes, '', ['drink-fanta-05.jpg','drink-fanta-1.jpg','drink-fanta-15.jpg']],
  ['pepsi','Пепси','pepsi', drinkSizes, '', ['drink-pepsi-05.jpg','drink-pepsi-1.jpg','drink-pepsi-15.jpg']],
  ['mojito','Мохито','mojito', drinkSizes, '', ['drink-mojito-05.jpg','drink-mojito-1.jpg','drink-mojito-15.jpg']],
  ['gorilla','Горилла','gorilla', [['0,450 л', 600]], 'Көлемі: 0,450 л', 'drink-gorilla-can.png'],
  ['dizzy','Дизи','dizzy', [['0,33 л', 550]], 'Көлемі: 0,33 л', 'drink-dizzy.jpg'],
  ['fuzetea','Фюс чай','fuze tea fuzetea шай', drinkSizes, '', ['drink-fuzetea.jpg','drink-fuzetea-1.jpg','drink-fuzetea-15.jpg']],
  ['maxitea','Макси чай','maxi tea maxitea шай', drinkSizes, '', ['drink-maxitea.jpg','drink-maxitea-1.jpg','drink-maxitea-15.jpg']],
];
for (const [id, name, aliases, sizes, desc, drinkImg] of drinks) {
  catalog.push(['drinks',id,name,desc,drinkImg,sizes,aliases]);
}

const photoFiles = {
  doner: 'item-doner-studio.jpg',
  shaurma: 'item-shaurma-studio.jpg',
  baguette: 'item-baguette.jpg',
  'baguette-grill': 'item-baguette-grill.jpg',
  combo: 'combo-doner.jpg',
  student: 'combo-student.jpg',
  'baguette-combo': 'combo-baguette.jpg',
  set5: 'combo-set5.jpg',
  'combo-3': 'combo-3-studio.jpg',
  box: 'combo-box.jpg',
  'combo-5': 'combo-5-studio.jpg',
  fries: 'item-fries-studio.jpg',
  nuggets: 'item-nuggets-studio.jpg',
  garlic: 'item-garlic.jpg',
  cheese: 'item-cheese.png',
  ketchup: 'item-ketchup.jpg',
  pepper: 'item-pepper.jpg',
};
const products = catalog.map(([category,id,name,desc,image,prices,aliases = '']) => {
  const variantImages = Array.isArray(image) ? image : null;
  const singleImage = variantImages ? variantImages[0] : (photoFiles[image] || (typeof image === 'string' && image.includes('.') ? image : null));
  return {
    category,id,name,desc,
    image: singleImage,
    variantImages,
    whiteBg: category === 'drinks' || category === 'sauces',
    isCombo: category === 'combo',
    aliases,
    variants: Array.isArray(prices) ? prices : [['',prices]],
  };
});
const productsById = new Map(products.map(product => [product.id, product]));
const modes = {pickup:'Өзім алып кетемін',delivery:'Жеткізу',drive:'Автокафе'};
const storageKey = 'khan-foods-cart-v1';
const money = value => new Intl.NumberFormat('kk-KZ').format(value) + ' ₸';
const chosen = new Map();
const $ = id => document.getElementById(id);
const grid = $('products');
const filterBar = $('filters');
const basket = $('basket');
const orderForm = $('order-form');
const search = $('search');
let activeCategory = location.hash === '#menu-drinks' ? 'drinks' : 'all';
let expanded = false;
let toastTimer = null;

function showToast(message) {
  const toast = $('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2000);
}

function itemDetails(key) {
  const [id, index] = key.split(':');
  const product = productsById.get(id);
  const variant = product?.variants[Number(index)];
  return variant ? {product, title: [product.name, variant[0]].filter(Boolean).join(' · '), price: variant[1]} : null;
}

function loadCart() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return new Map(Object.entries(data).filter(([key, value]) =>
      itemDetails(key) && Number.isInteger(value) && value >= 1 && value <= 99));
  } catch {
    return new Map();
  }
}
const cart = loadCart();
let lastDraft = [];
try {
  lastDraft = Object.entries(JSON.parse(localStorage.getItem('khan-last-draft') || '{}'))
    .filter(([key,qty]) => itemDetails(key) && Number.isInteger(qty) && qty >= 1 && qty <= 99);
} catch {}

let favorites;
try { favorites = new Set(JSON.parse(localStorage.getItem('khan-favorites') || '[]')); }
catch { favorites = new Set(); }
let favoritesOnly = false;
let groupsOnly = false;
const sharedSets = new Set(['student','set5','combo-3','box','combo-5']);

function renderMenu() {
  for (const button of filterBar.querySelectorAll('button')) {
    button.setAttribute('aria-pressed', String(button.dataset.category === activeCategory));
  }
  const normalize = text => text.toLocaleLowerCase('kk').replaceAll('ё','е').replaceAll('ө','о');
  const tokens = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
  const matching = products.filter(product => {
    if (favoritesOnly && !favorites.has(product.id)) return false;
    if (groupsOnly && !sharedSets.has(product.id)) return false;
    if (activeCategory !== 'all' && product.category !== activeCategory) return false;
    const haystack = normalize([product.name, product.desc, product.aliases,
      ...product.variants.map(([name]) => name)].join(' '));
    return tokens.every(token => haystack.includes(token));
  });
  const sort = $('sort').value;
  if (sort === 'low' || sort === 'high') {
    const currentPrice = p => p.variants[chosen.get(p.id) ?? 0][1];
    matching.sort((a,b) => {
      const first = currentPrice(a);
      const second = currentPrice(b);
      if (first === null || second === null) return Number(first === null) - Number(second === null);
      return sort === 'low' ? first - second : second - first;
    });
  }
  const featured = sort !== 'low' && sort !== 'high' && activeCategory === 'all' && tokens.length === 0 && !expanded && !favoritesOnly && !groupsOnly;
  const moreBtn = $('more');
  moreBtn.hidden = !featured || matching.length <= 8;
  if (!moreBtn.hidden) {
    moreBtn.textContent = `Толық мәзірді көру (${matching.length})`;
  }
  const visible = featured ? matching.slice(0, 8) : matching;
  grid.innerHTML = visible.length ? visible.map(product => {
    const selected = chosen.get(product.id) ?? 0;
    const [size, price] = product.variants[selected];
    const activeImage = (product.variantImages && product.variantImages[selected]) || product.image;
    const key = `${product.id}:${selected}`;
    const inCart = cart.get(key) || 0;
    const image = activeImage
      ? `<button type="button" class="zoom-photo${product.whiteBg ? ' is-white' : ''}${product.isCombo ? ' is-combo' : ''}" data-zoom="${product.id}" aria-label="${product.name} суретін үлкейту"><img class="card-media" loading="lazy" alt="${product.name}" src="assets/${activeImage}"></button>`
      : `<div class="card-badge"><img src="assets/${categoryThumbs[product.category] || 'cat-all.jpg'}" alt="" width="28" height="28">${categoryLabels[product.category] || ''}</div>`;
    const choices = product.variants.length > 1 ? `<div class="variants" role="group" aria-label="${product.name} нұсқалары">${product.variants.map(([label], index) =>
      `<button type="button" class="variant" data-product="${product.id}" data-variant="${index}" aria-pressed="${index === selected}">${label}</button>`).join('')}</div>` : '';
    const actionControl = inCart > 0
      ? `<div class="inline-qty" role="group" aria-label="${product.name} саны"><button type="button" data-card-delta="-1" data-product="${product.id}" aria-label="Санын азайту">−</button><span>${inCart}</span><button type="button" data-card-delta="1" data-product="${product.id}" aria-label="Санын көбейту">+</button></div>`
      : `<button type="button" class="add" data-add="${product.id}" aria-label="Себетке қосу · ${product.name}${size ? ' · ' + size : ''}">+</button>`;
    return `<article class="card${product.image ? '' : ' text-card'}"><button type="button" class="heart" data-favorite="${product.id}" aria-label="${product.name} · Таңдаулы" aria-pressed="${favorites.has(product.id)}">${favorites.has(product.id) ? '♥' : '♡'}</button>${image}<div class="card-content">
      <h3>${product.name}</h3>${product.desc ? `<p>${product.desc}</p>` : ''}${choices}
      <div class="card-end"><span class="price${price === null ? ' pending' : ''}">${price === null ? 'Бағасын сұрау' : money(price)}</span>
      ${actionControl}</div></div></article>`;
  }).join('') : '<p class="empty" role="status">Бұл іздеу бойынша ештеңе табылмады.</p>';
}

function renderCart(focus = null) {
  const rows = [...cart].map(([key, qty]) => ({ key, qty, ...itemDetails(key) }));
  const count = rows.reduce((sum, row) => sum + row.qty, 0);
  const known = rows.reduce((sum, row) => sum + (row.price ?? 0) * row.qty, 0);
  const unknown = rows.some(row => row.price === null);
  document.querySelectorAll('[data-count]').forEach(el => { el.textContent = count; });
  document.querySelectorAll('[data-mobile-total]').forEach(el => {
    el.textContent = unknown && !known ? 'Бағасы нақтыланады' : money(known);
  });
  document.body.classList.toggle('has-cart', count > 0);
  $('clear-cart').hidden = count === 0;
  $('basket-items').innerHTML = count ? rows.map(row => `<div class="basket-row">
    <div><strong>${row.title}</strong><small>${row.price === null ? 'Бағасы нақтыланады' : money(row.qty * row.price)}</small></div>
    <div class="qty"><button type="button" data-key="${row.key}" data-delta="-1" aria-label="${row.title} санын азайту">−</button>
    <b>${row.qty}</b><button type="button" data-key="${row.key}" data-delta="1" aria-label="${row.title} санын көбейту">+</button></div>
  </div>`).join('') : '<p>Себет бос. Мәзірден тағам немесе сусын қосыңыз.</p>';
  orderForm.hidden = !count;
  $('repeat').hidden = count > 0 || lastDraft.length === 0;
  $('total-label').textContent = unknown ? 'Бағасы көрсетілгендер' : 'Жалпы сомасы';
  $('total').textContent = unknown && !known ? 'Нақтылау қажет' : money(known);
  $('unknown').hidden = !unknown;
  if (focus) {
    const controls = [...$('basket-items').querySelectorAll('button')];
    (controls.find(btn => btn.dataset.key === focus.key && btn.dataset.delta === focus.delta)
      || controls[Math.min(focus.index, controls.length - 1)] || $('close')).focus();
  }
}

function saveCart() {
  try { localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(cart))); } catch {}
}

function changeCart(key, delta, focus = null) {
  const next = Math.min(99, (cart.get(key) || 0) + delta);
  if (next <= 0) cart.delete(key);
  else cart.set(key, next);
  saveCart();
  renderCart(focus);
  renderMenu();
  return next;
}

function setCategory(category) {
  favoritesOnly = false;
  groupsOnly = false;
  $('fav-only').setAttribute('aria-pressed','false');
  $('group-only').setAttribute('aria-pressed','false');
  activeCategory = category;
  expanded = false;
  search.value = '';
  renderMenu();
}

filterBar.innerHTML = categories.map(([id, label]) =>
  `<button class="chip" type="button" data-category="${id}" aria-pressed="false"><img class="cat-thumb" src="assets/${categoryThumbs[id]}" alt="" width="44" height="44">${label}</button>`).join('');

filterBar.addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (button) setCategory(button.dataset.category);
});

document.querySelectorAll('[data-filter]').forEach(link => {
  link.addEventListener('click', event => {
    if (link.tagName === 'A') event.preventDefault();
    setCategory(link.dataset.filter);
    $('menu').scrollIntoView();
  });
});

document.querySelectorAll('a[href="#menu"]:not([data-filter])').forEach(link => {
  link.addEventListener('click', () => setCategory('all'));
});

search.addEventListener('input', renderMenu);
$('sort').addEventListener('change', renderMenu);

document.addEventListener('click', event => {
  const customZoom = event.target.closest('[data-zoom-src]');
  if (customZoom) {
    $('photo-title').textContent = customZoom.dataset.zoomTitle || '';
    $('photo-large').src = customZoom.dataset.zoomSrc;
    $('photo-large').alt = customZoom.dataset.zoomTitle || '';
    $('photo-view').showModal();
    return;
  }
  const zoom = event.target.closest('[data-zoom]');
  if (!zoom) return;
  const product = productsById.get(zoom.dataset.zoom);
  if (!product) return;
  const selected = chosen.get(product.id) ?? 0;
  const activeImage = (product.variantImages && product.variantImages[selected]) || product.image;
  if (!activeImage) return;
  $('photo-title').textContent = product.name;
  $('photo-large').src = 'assets/' + activeImage;
  $('photo-large').alt = product.name;
  $('photo-view').showModal();
});

$('more').addEventListener('click', () => {
  expanded = true;
  renderMenu();
  grid.querySelectorAll('[data-add], [data-card-delta]')[8]?.focus({preventScroll:true});
});

grid.addEventListener('click', event => {
  const heart = event.target.closest('[data-favorite]');
  if (heart) {
    const id = heart.dataset.favorite;
    if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
    try { localStorage.setItem('khan-favorites',JSON.stringify([...favorites])); } catch {}
    renderMenu();
    (grid.querySelector('[data-favorite="'+id+'"]') || $('fav-only')).focus({preventScroll:true});
    return;
  }
  const variant = event.target.closest('[data-variant]');
  if (variant) {
    chosen.set(variant.dataset.product, Number(variant.dataset.variant));
    renderMenu();
    grid.querySelector(`[data-product="${variant.dataset.product}"][data-variant="${variant.dataset.variant}"]`)?.focus({preventScroll:true});
    return;
  }
  const stepper = event.target.closest('[data-card-delta]');
  if (stepper) {
    const id = stepper.dataset.product;
    const key = id + ':' + (chosen.get(id) ?? 0);
    const count = changeCart(key, Number(stepper.dataset.cardDelta));
    $('notice').textContent = itemDetails(key).title + '. Себеттегі саны: ' + count;
    return;
  }
  const add = event.target.closest('[data-add]');
  if (!add) return;
  const id = add.dataset.add;
  const key = id + ':' + (chosen.get(id) ?? 0);
  const count = changeCart(key, 1);
  const details = itemDetails(key);
  $('notice').textContent = details.title + '. Себеттегі саны: ' + count;
  showToast(`Себетке қосылды: ${details.title}`);
});

document.querySelectorAll('.cart-open').forEach(button => button.addEventListener('click', () => basket.showModal()));
$('close').addEventListener('click', () => basket.close());

$('clear-cart').addEventListener('click', () => {
  if (!cart.size) return;
  lastDraft = [...cart];
  try { localStorage.setItem('khan-last-draft', JSON.stringify(Object.fromEntries(cart))); } catch {}
  cart.clear();
  saveCart();
  renderCart();
  renderMenu();
  showToast('Себет тазартылды');
});

[basket, $('photo-view')].forEach(dialog => {
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
});

$('basket-items').addEventListener('click', event => {
  const button = event.target.closest('[data-key]');
  if (!button) return;
  const {key, delta} = button.dataset;
  const index = [...$('basket-items').querySelectorAll('button')].indexOf(button);
  changeCart(key, Number(delta), {key, delta, index});
});

orderForm.addEventListener('change', () => {
  $('early-mode').value = orderForm.elements.mode.value;
  const delivery = orderForm.elements.mode.value === 'delivery';
  $('address-wrap').hidden = !delivery;
  $('address').required = delivery;
  $('address').setCustomValidity('');
});

orderForm.addEventListener('submit', event => {
  event.preventDefault();
  if (!cart.size) return;
  const mode = orderForm.elements.mode.value;
  const address = $('address').value.trim();
  const customerName = $('customer-name').value.trim();
  $('address').setCustomValidity(mode === 'delivery' && !address ? 'Жеткізу мекенжайын жазыңыз.' : '');
  if (!orderForm.reportValidity()) return;
  const lines = ['Сәлеметсіз бе! Khan Foods-қа тапсырыс берейін деп едім:', ''];
  if (customerName) lines.push(`Есімім: ${customerName}`);
  lines.push(`Алу тәсілі: ${modes[mode]}`);
  if (mode === 'delivery') lines.push(`Мекенжай: ${address}`);
  const wantedTime = $('wanted-time').value;
  if (wantedTime) lines.push(`Уақыты: ${wantedTime}`);
  lines.push('', '*Тапсырыс:*');
  let subtotal = 0;
  let hasUnknown = false;
  for (const [key, qty] of cart) {
    const {title, price} = itemDetails(key);
    const label = title.includes(' · ') ? title.replace(' · ', ' (') + ')' : title;
    if (price === null) hasUnknown = true;
    else subtotal += qty * price;
    lines.push(`• ${label} × ${qty} — ${price === null ? 'бағасы нақтыланады' : money(qty * price)}`);
  }
  lines.push('');
  if (subtotal) {
    lines.push(hasUnknown
      ? `*Алдын ала сома:* ${money(subtotal)} (+ бағасы нақтыланатын тауар бар)`
      : `*Жалпы сомасы:* ${money(subtotal)}`);
  }
  const comment = $('comment').value.trim();
  if (comment) lines.push(`Ескертпе: ${comment}`);
  lines.push('', hasUnknown
    ? 'Тапсырысты қабылдап, нақты бағасы мен дайын болатын уақытын айтасыз ба? Рақмет!'
    : 'Тапсырысты қабылдап, дайын болатын уақытын растайсыз ба? Рақмет!');
  lastDraft = [...cart];
  try { localStorage.setItem('khan-last-draft',JSON.stringify(Object.fromEntries(cart))); } catch {}
  window.open('https://wa.me/77716616333?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
});

$('address').addEventListener('input', () => $('address').setCustomValidity(''));
$('early-mode').addEventListener('change', () => {
  orderForm.elements.mode.value = $('early-mode').value;
  orderForm.dispatchEvent(new Event('change'));
});

$('fav-only').addEventListener('click', () => {
  const next = !favoritesOnly;
  setCategory('all');
  favoritesOnly = next;
  $('fav-only').setAttribute('aria-pressed',String(next));
  renderMenu();
});

$('group-only').addEventListener('click', () => {
  const next = !groupsOnly;
  setCategory(next ? 'combo' : 'all');
  groupsOnly = next;
  $('group-only').setAttribute('aria-pressed',String(next));
  renderMenu();
});

$('extras').innerHTML = products.filter(p => p.category === 'sauces').map(p =>
  `<button type="button" class="variant" data-extra="${p.id}">${p.name} · ${money(p.variants[0][1])} +</button>`).join('');

$('extras').addEventListener('click', event => {
  const button = event.target.closest('[data-extra]');
  if (button) {
    const key = button.dataset.extra + ':0';
    changeCart(key, 1);
    showToast(`Қосылды: ${itemDetails(key).title}`);
  }
});

$('repeat').addEventListener('click', () => {
  if (cart.size) return;
  for (const [key,qty] of lastDraft) cart.set(key,qty);
  saveCart();
  renderCart();
  renderMenu();
  $('close').focus();
});

$('photo-close').addEventListener('click', () => $('photo-view').close());

renderMenu();
renderCart();
