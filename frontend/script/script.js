/* ============ EDIT YOUR CAFÉ'S DETAILS HERE ============ */
const SHOP = {
  address: '24 Garden Street, Your City',
  phone: '(555) 010-0142',
  email: 'hello@caferia.example',
  currency: '$',
  // days: 0 = Sunday ... 6 = Saturday
  hours: [
    { label: 'Mon to Fri', days: [1, 2, 3, 4, 5], time: '7:30 am – 8 pm' },
    { label: 'Saturday', days: [6], time: '8 am – 10 pm' },
    { label: 'Sunday', days: [0], time: '8 am – 6 pm' },
  ],
};

// Each dish: [name, price, description, photo name in /images]
const MENU = {
  Coffee: [
    ['Espresso', 3, 'A short, syrupy double shot.', 'espresso'],
    ['Black coffee', 3.5, 'Filter coffee, brewed fresh through the day.', 'black-coffee'],
    ['Cappuccino', 4.25, 'Equal parts espresso, milk and thick foam.', 'cappuccino'],
    ['Flat white', 4.5, 'Double espresso under silky, thin-foamed milk.', 'flat-white'],
    ['Caffè latte', 4.5, 'Espresso with plenty of steamed milk.', 'milk-pour'],
  ],
  'Tea & chocolate': [
    ['Matcha latte', 5, 'Whisked green tea with steamed milk.', 'matcha'],
    ['Hot chocolate', 4.75, 'Dark chocolate melted into hot milk.', 'hot-chocolate'],
    ['Milk tea & cookies', 5.5, 'A mug of strong tea and two oat cookies.', 'tea'],
  ],
  'Iced drinks': [
    ['Iced latte', 5, 'Double espresso poured over cold milk and ice.', 'iced-latte'],
    ['Iced coffee & cream', 5, 'Chilled coffee with a swirl of cream.', 'iced-coffee'],
    ['Cold brew float', 5.5, 'Slow-steeped cold brew, cream poured on top.', 'cold-brew'],
    ['Lime iced tea', 4.5, 'Black tea, fresh lime and mint.', 'iced-tea'],
  ],
  'Breakfast & lunch': [
    ['Fried egg toast', 9, 'Avocado, a runny egg and chilli flakes.', 'egg-toast'],
    ['Avocado on rye', 10, 'Dark seeded bread with a soft-boiled egg.', 'avocado-rye'],
    ['Banana pancakes', 11, 'A tall stack with banana, mint and syrup.', 'pancakes'],
    ['Toasted sandwich', 9.5, 'Pressed until crisp, with three dips.', 'sandwich'],
    ['Garden bowl', 12, 'Avocado, chickpeas, roast sweet potato and leaves.', 'garden-bowl'],
  ],
  Sweets: [
    ['Butter croissant', 3.75, 'Flaky, golden and dusted with sugar.', 'croissant'],
    ['Blueberry cheesecake', 6.5, 'Biscuit crust and a glossy berry top.', 'cheesecake'],
    ['Tiramisu', 6.5, 'Coffee-soaked sponge, mascarpone and cocoa.', 'tiramisu'],
    ['Chocolate drip cake', 7, 'Dark sponge under chocolate ganache.', 'chocolate-cake'],
    ['Caramel sundae', 6.75, 'Vanilla ice cream, wafers and hot caramel.', 'sundae'],
    ['Blueberry muffin', 4, 'Soft inside with a crackly top.', 'muffins'],
  ],
};
/* ======================================================= */

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const price = n => SHOP.currency + n.toFixed(2);

/* Shared details */
$$('[data-shop]').forEach(el => {
  const key = el.dataset.shop;
  el.textContent = SHOP[key];
  if (key === 'phone') el.href = 'tel:' + SHOP.phone.replace(/[^\d+]/g, '');
  if (key === 'email') el.href = 'mailto:' + SHOP.email;
});
$$('.hours').forEach(el => {
  const today = new Date().getDay();
  el.innerHTML = SHOP.hours.map(h =>
    `<div class="${h.days.includes(today) ? 'today' : ''}"><dt>${h.label}</dt><dd>${h.time}</dd></div>`).join('');
});
$$('[data-price]').forEach(el => {
  const dish = Object.values(MENU).flat().find(d => d[0] === el.dataset.price);
  if (dish) el.textContent = price(dish[1]);
});

/* Phone navigation */
const burger = $('.burger'), nav = $('nav');
const setNav = open => {
  nav.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', open);
  burger.textContent = open ? 'Close' : 'Menu';
};
burger.onclick = () => setNav(!nav.classList.contains('open'));
addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setNav(false); burger.focus(); }
});
document.addEventListener('click', e => { if (!e.target.closest('header')) setNav(false); });

/* Home: what's inside each drink (percent of the glass) */
const DRINKS = {
  Cappuccino: { mix: { espresso: 28, milk: 29, foam: 29 }, text: 'Equal parts espresso, steamed milk and foam. Strong at the first sip, soft at the last.' },
  'Flat white': { mix: { espresso: 32, milk: 44, foam: 8 }, text: 'More coffee, less foam. A double shot under a thin, silky layer of milk.' },
  Latte: { mix: { espresso: 20, milk: 58, foam: 11 }, text: 'Mostly steamed milk, so it is the gentlest way into espresso.' },
  Mocha: { mix: { chocolate: 13, espresso: 22, milk: 41, foam: 12 }, text: 'Dark chocolate goes in first, then espresso melts it before the milk is poured.' },
  Americano: { mix: { espresso: 26, water: 58 }, text: 'Espresso lengthened with hot water. As strong as a shot, but slower to drink.' },
};
const picks = $('.picks');
if (picks) {
  const TOP = 110, HEIGHT = 330;
  const show = name => {
    let filled = 0;
    for (const part of ['chocolate', 'espresso', 'water', 'milk', 'foam']) {
      const size = DRINKS[name].mix[part] || 0;
      const y = p => TOP + HEIGHT * (1 - p / 100);
      const middle = y(filled + size / 2);
      filled += size;
      $('#' + part).style.transform = `translateY(${y(filled)}px)`;
      const tag = $('#tag-' + part);
      tag.style.transform = `translateY(${middle}px)`;
      tag.style.opacity = size ? 1 : 0;
      tag.setAttribute('aria-hidden', !size);
    }
    $('.about-drink').textContent = DRINKS[name].text;
    $$('.pick').forEach(b => b.setAttribute('aria-pressed', b.textContent === name));
  };
  picks.innerHTML = Object.keys(DRINKS).map(n => `<button class="pick">${n}</button>`).join('');
  picks.onclick = e => { if (e.target.matches('.pick')) show(e.target.textContent); };
  show('Cappuccino');
}

/* Menu page */
const menu = $('#menu');
if (menu) {
  menu.innerHTML = Object.entries(MENU).map(([course, dishes]) => `
    <section class="course" data-course="${course}"><h2>${course}</h2><div class="dishes">${dishes.map(([name, cost, text, photo]) => `
      <article class="dish"><div class="pic"><img src="images/${photo}.jpg" alt="${name}" loading="lazy"></div>
      <div><h3>${name}</h3><span class="price">${price(cost)}</span></div><p>${text}</p></article>`).join('')}
    </div></section>`).join('');
  const filters = $('.filters');
  filters.innerHTML = ['Everything', ...Object.keys(MENU)].map((c, i) => `<button aria-pressed="${!i}">${c}</button>`).join('');
  filters.onclick = e => {
    const chosen = e.target.closest('button');
    if (!chosen) return;
    const apply = () => {
      $$('button', filters).forEach(b => b.setAttribute('aria-pressed', b === chosen));
      $$('.course').forEach(c => { c.hidden = chosen.textContent !== 'Everything' && c.dataset.course !== chosen.textContent; });
      $('#list').scrollIntoView({ behavior: 'instant' });
    };
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.startViewTransition && !calm ? document.startViewTransition(apply) : apply();
    chosen.scrollIntoView({ block: 'nearest', inline: 'center' });
  };
}

/* Gallery viewer */
const viewer = $('dialog');
if (viewer) {
  const shots = $$('.shots img');
  let at = 0;
  const show = i => {
    at = (i + shots.length) % shots.length;
    $('img', viewer).src = shots[at].src;
    $('img', viewer).alt = shots[at].alt;
    $('.ctrl p', viewer).textContent = shots[at].alt;
  };
  shots.forEach((img, i) => { img.parentElement.onclick = () => { show(i); viewer.showModal(); }; });
  $('#prev').onclick = () => show(at - 1);
  $('#next').onclick = () => show(at + 1);
  $('.close').onclick = () => viewer.close();
  viewer.addEventListener('click', e => { if (e.target.matches('figure')) viewer.close(); });
  viewer.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
}

/* Table request: opens the visitor's email app with the details filled in.
   Replace this with a fetch() call once you have a backend. */
const form = $('form');
if (form) {
  const d = new Date();
  form.date.min = [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  form.onsubmit = e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const body = `Name: ${f.name}\nPhone: ${f.phone}\nGuests: ${f.guests}\nDate: ${f.date}\nTime: ${f.time}\n\n${f.message}`;
    location.href = `mailto:${SHOP.email}?subject=${encodeURIComponent('Table request for ' + f.name)}&body=${encodeURIComponent(body)}`;
    $('#sent').textContent = `Your email app should now be open. Press send there to finish. If nothing opened, call us on ${SHOP.phone}.`;
  };
}
