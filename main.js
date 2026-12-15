/* ===== Menu Data ===== */
const menuItems = [
  {
    id: 1,
    category: 'soups',
    emoji: '🥣',
    price: 180,
    name: { uk: 'Борщ український', en: 'Ukrainian Borscht' },
    desc: { uk: 'З яловичиною, квашеною капустою, сметаною та пампушками з часником', en: 'With beef, sauerkraut, sour cream and garlic pampushky' }
  },
  {
    id: 2,
    category: 'soups',
    emoji: '🍜',
    price: 160,
    name: { uk: 'Солянка м’ясна', en: 'Meat Solyanka' },
    desc: { uk: 'Навариста з ковбасками, оливками та лимоном', en: 'Hearty with sausages, olives and lemon' }
  },
  {
    id: 3,
    category: 'soups',
    emoji: '🍄',
    price: 150,
    name: { uk: 'Грибна юшка', en: 'Mushroom Soup' },
    desc: { uk: 'З лісових грибів зі сметаною та зеленню', en: 'Wild mushrooms with sour cream and herbs' }
  },
  {
    id: 4,
    category: 'mains',
    emoji: '🥟',
    price: 170,
    name: { uk: 'Вареники з картоплею', en: 'Varenyky with Potato' },
    desc: { uk: 'Зі смаженою цибулькою та сметаною', en: 'With fried onions and sour cream' }
  },
  {
    id: 5,
    category: 'mains',
    emoji: '🥟',
    price: 195,
    name: { uk: 'Вареники з вишнями', en: 'Varenyky with Cherries' },
    desc: { uk: 'Солодкі, подаються зі сметаною', en: 'Sweet, served with sour cream' }
  },
  {
    id: 6,
    category: 'mains',
    emoji: '🥬',
    price: 210,
    name: { uk: 'Голубці', en: 'Holubtsi (Cabbage Rolls)' },
    desc: { uk: 'З м’ясом і рисом у томатному соусі', en: 'Stuffed with meat and rice in tomato sauce' }
  },
  {
    id: 7,
    category: 'mains',
    emoji: '🥩',
    price: 280,
    name: { uk: 'Стейк зі свинини', en: 'Pork Steak' },
    desc: { uk: 'З овочами-гриль та соусом', en: 'With grilled vegetables and sauce' }
  },
  {
    id: 8,
    category: 'mains',
    emoji: '🍗',
    price: 245,
    name: { uk: 'Курка по-київськи', en: 'Chicken Kyiv' },
    desc: { uk: 'Класична котлета з маслом і зеленню', en: 'Classic cutlet with herb butter' }
  },
  {
    id: 9,
    category: 'mains',
    emoji: '🐟',
    price: 265,
    name: { uk: 'Форель на грилі', en: 'Grilled Trout' },
    desc: { uk: 'З лимоном та овочами', en: 'With lemon and vegetables' }
  },
  {
    id: 10,
    category: 'salads',
    emoji: '🥗',
    price: 145,
    name: { uk: 'Салат «Шопський»', en: 'Shopska Salad' },
    desc: { uk: 'Помідори, огірки, сир, перець, олія', en: 'Tomatoes, cucumbers, cheese, peppers, oil' }
  },
  {
    id: 11,
    category: 'salads',
    emoji: '🥒',
    price: 130,
    name: { uk: 'Огірки з медом', en: 'Cucumbers with Honey' },
    desc: { uk: 'Свіжі огірки, мед, часник, кріп', en: 'Fresh cucumbers, honey, garlic, dill' }
  },
  {
    id: 12,
    category: 'salads',
    emoji: '🥕',
    price: 120,
    name: { uk: 'Вінегрет', en: 'Vinaigrette' },
    desc: { uk: 'Класичний з буряком та квашеною капустою', en: 'Classic with beetroot and sauerkraut' }
  },
  {
    id: 13,
    category: 'sides',
    emoji: '🥔',
    price: 95,
    name: { uk: 'Деруни', en: 'Deruny (Potato Pancakes)' },
    desc: { uk: 'Зі сметаною', en: 'With sour cream' }
  },
  {
    id: 14,
    category: 'sides',
    emoji: '🍞',
    price: 45,
    name: { uk: 'Пампушки з часником', en: 'Garlic Pampushky' },
    desc: { uk: 'Свіжоспечені, 4 шт.', en: 'Freshly baked, 4 pcs' }
  },
  {
    id: 15,
    category: 'sides',
    emoji: '🥓',
    price: 110,
    name: { uk: 'Сало з цибулею', en: 'Salo with Onion' },
    desc: { uk: 'Домашнє сало, чорний хліб, цибуля', en: 'Homemade salo, black bread, onion' }
  },
  {
    id: 16,
    category: 'desserts',
    emoji: '🍰',
    price: 140,
    name: { uk: 'Наполеон', en: 'Napoleon Cake' },
    desc: { uk: 'Домашній торт з заварним кремом', en: 'Homemade cake with custard cream' }
  },
  {
    id: 17,
    category: 'desserts',
    emoji: '🍯',
    price: 95,
    name: { uk: 'Сирники', en: 'Syrniki' },
    desc: { uk: 'Зі сметаною та варенням', en: 'With sour cream and jam' }
  },
  {
    id: 18,
    category: 'desserts',
    emoji: '🍎',
    price: 85,
    name: { uk: 'Яблучний штрудель', en: 'Apple Strudel' },
    desc: { uk: 'З корицею та морозивом', en: 'With cinnamon and ice cream' }
  },
  {
    id: 19,
    category: 'drinks',
    emoji: '🧃',
    price: 55,
    name: { uk: 'Узвар', en: 'Uzvar (Dried Fruit Compote)' },
    desc: { uk: 'Домашній, з сухофруктів', en: 'Homemade from dried fruits' }
  },
  {
    id: 20,
    category: 'drinks',
    emoji: '🥛',
    price: 50,
    name: { uk: 'Ряжанка', en: 'Ryazhenka' },
    desc: { uk: 'Домашня, 0.3 л', en: 'Homemade, 0.3 L' }
  },
  {
    id: 21,
    category: 'drinks',
    emoji: '☕',
    price: 65,
    name: { uk: 'Кава', en: 'Coffee' },
    desc: { uk: 'Еспресо / американо', en: 'Espresso / Americano' }
  },
  {
    id: 22,
    category: 'drinks',
    emoji: '🍵',
    price: 55,
    name: { uk: 'Чай трав’яний', en: 'Herbal Tea' },
    desc: { uk: 'М’ята, липа, ромашка', en: 'Mint, linden, chamomile' }
  }
];

/* ===== i18n ===== */
const i18n = {
  uk: {
    logo: 'Смачна Хата',
    tagline: 'українська кухня',
    nav_home: 'Головна',
    nav_menu: 'Меню',
    nav_about: 'Про нас',
    nav_reservation: 'Бронювання',
    nav_delivery: 'Доставка',
    nav_reviews: 'Відгуки',
    nav_contacts: 'Контакти',
    hero_eyebrow: 'З душею і традиціями',
    hero_title: 'Справжня українська кухня<br>у серці Києва',
    hero_subtitle: 'Домашні рецепти, свіжі продукти та атмосфера, в яку хочеться повертатися',
    hero_cta_menu: 'Дивитися меню',
    hero_cta_book: 'Забронювати стіл',
    feat1_title: 'Домашні рецепти',
    feat1_text: 'Страви за бабусиними рецептами з натуральних продуктів',
    feat2_title: 'Швидка доставка',
    feat2_text: 'Доставляємо гарячі страви по Києву за 45–60 хвилин',
    feat3_title: 'Свіжі продукти',
    feat3_text: 'Щодня завозимо овочі, м’ясо та молочку від перевірених фермерів',
    feat4_title: 'Затишна атмосфера',
    feat4_text: 'Дерев’яний інтер’єр, жива музика та тепло родинного вогнища',
    menu_eyebrow: 'Електронне меню',
    menu_title: 'Наші страви',
    menu_desc: 'Оберіть улюблені страви та додайте їх до кошика',
    filter_all: 'Усе',
    filter_soups: 'Перші',
    filter_mains: 'Другі',
    filter_salads: 'Салати',
    filter_sides: 'Гарніри',
    filter_desserts: 'Десерти',
    filter_drinks: 'Напої',
    about_eyebrow: 'Наша історія',
    about_title: 'Смачна Хата — місце, де смак має душу',
    about_p1: 'У 2018 році ми відкрили двері невеликої хатинки на Андріївському узвозі, щоб ділитися справжньою українською кухнею. Рецепти передавалися з покоління в покоління — від бабусі Галини, яка вчила нас варити борщ «як треба».',
    about_p2: 'Сьогодні «Смачна Хата» — це затишний ресторан на 60 місць, де готують з любов’ю, використовують лише свіжі продукти та зберігають традиції. Ми віримо, що найкраща їжа — та, що об’єднує родину за одним столом.',
    about_img_caption: 'Наша світлиця',
    stat1: 'років',
    stat2: 'страв',
    stat3: 'гостей на рік',
    res_eyebrow: 'Забронюйте столик',
    res_title: 'Бронювання',
    res_desc: 'Залиште заявку — ми підтвердимо бронювання протягом 15 хвилин',
    label_name: 'Ваше ім’я',
    label_phone: 'Телефон',
    label_date: 'Дата',
    label_time: 'Час',
    label_guests: 'Кількість гостей',
    label_comment: 'Коментар (необов’язково)',
    btn_reserve: 'Забронювати столик',
    del_eyebrow: 'Доставка та самовивіз',
    del_title: 'Замовляйте додому або заберіть самі',
    del1_title: 'Доставка по Києву',
    del1_text: '45–60 хв • від 300 ₴ безкоштовно від 800 ₴',
    del2_title: 'Самовивіз',
    del2_text: 'Знижка 10% • готове за 25–35 хвилин',
    del3_title: 'Години роботи доставки',
    del3_text: 'Щодня 11:00 – 22:00',
    del_cta: 'Замовити зараз',
    del_card_title: 'Як замовити',
    del_step1: 'Оберіть страви в меню',
    del_step2: 'Додайте їх у кошик',
    del_step3: 'Оформіть замовлення',
    del_step4: 'Очікуйте кур’єра або заберіть самі',
    rev_eyebrow: 'Що кажуть гості',
    rev_title: 'Відгуки',
    rev1_text: '«Найкращий борщ у Києві! Відчувається, що готують з душею. Атмосфера — як у бабусі в селі.»',
    rev2_text: '«Вареники просто неймовірні. Замовляємо доставку майже щотижня. Завжди гаряче і смачно.»',
    rev3_text: '«Святкували день народження. Все організували чудово, персонал дуже уважний. Рекомендую!»',
    con_eyebrow: 'Зв’яжіться з нами',
    con_title: 'Контакти',
    con_address_label: 'Адреса',
    con_address: 'м. Київ, вул. Андріївський узвіз, 15',
    con_phone_label: 'Телефон',
    con_email_label: 'Email',
    con_hours_label: 'Години роботи',
    con_hours: 'Щодня: 11:00 – 23:00',
    footer_note: 'Сайт розроблено Бабенко Анна',
    cart_title: 'Ваш кошик',
    cart_empty: 'Кошик порожній',
    cart_total: 'Разом:',
    cart_checkout: 'Оформити замовлення',
    order_title: 'Оформлення замовлення',
    label_type: 'Тип отримання',
    opt_delivery: 'Доставка',
    opt_pickup: 'Самовивіз',
    label_address: 'Адреса доставки',
    btn_submit_order: 'Надіслати замовлення',
    toast_added: 'Додано до кошика',
    toast_order: 'Замовлення надіслано! Ми зв’яжемося з вами найближчим часом.',
    toast_reserve: 'Заявку на бронювання надіслано! Очікуйте підтвердження.'
  },
  en: {
    logo: 'Smachna Hata',
    tagline: 'ukrainian cuisine',
    nav_home: 'Home',
    nav_menu: 'Menu',
    nav_about: 'About',
    nav_reservation: 'Reservation',
    nav_delivery: 'Delivery',
    nav_reviews: 'Reviews',
    nav_contacts: 'Contacts',
    hero_eyebrow: 'With soul and tradition',
    hero_title: 'Authentic Ukrainian cuisine<br>in the heart of Kyiv',
    hero_subtitle: 'Home recipes, fresh ingredients and an atmosphere you want to return to',
    hero_cta_menu: 'View menu',
    hero_cta_book: 'Book a table',
    feat1_title: 'Home recipes',
    feat1_text: 'Dishes based on grandmother’s recipes with natural ingredients',
    feat2_title: 'Fast delivery',
    feat2_text: 'We deliver hot meals across Kyiv in 45–60 minutes',
    feat3_title: 'Fresh products',
    feat3_text: 'Daily delivery of vegetables, meat and dairy from trusted farmers',
    feat4_title: 'Cozy atmosphere',
    feat4_text: 'Wooden interior, live music and the warmth of a family hearth',
    menu_eyebrow: 'Electronic menu',
    menu_title: 'Our dishes',
    menu_desc: 'Choose your favourites and add them to the cart',
    filter_all: 'All',
    filter_soups: 'Soups',
    filter_mains: 'Mains',
    filter_salads: 'Salads',
    filter_sides: 'Sides',
    filter_desserts: 'Desserts',
    filter_drinks: 'Drinks',
    about_eyebrow: 'Our story',
    about_title: 'Smachna Hata — where taste has a soul',
    about_p1: 'In 2018 we opened the doors of a small house on Andriyivskyi Descent to share authentic Ukrainian cuisine. The recipes were passed down through generations — from grandmother Halyna, who taught us how to cook borscht “the right way”.',
    about_p2: 'Today Smachna Hata is a cozy restaurant for 60 guests, where food is cooked with love, only fresh products are used, and traditions are preserved. We believe the best food is the one that brings a family together at one table.',
    about_img_caption: 'Our living room',
    stat1: 'years',
    stat2: 'dishes',
    stat3: 'guests per year',
    res_eyebrow: 'Book a table',
    res_title: 'Reservation',
    res_desc: 'Leave a request — we will confirm within 15 minutes',
    label_name: 'Your name',
    label_phone: 'Phone',
    label_date: 'Date',
    label_time: 'Time',
    label_guests: 'Number of guests',
    label_comment: 'Comment (optional)',
    btn_reserve: 'Book a table',
    del_eyebrow: 'Delivery & pickup',
    del_title: 'Order for home or pick up yourself',
    del1_title: 'Delivery in Kyiv',
    del1_text: '45–60 min • from 300 ₴ free from 800 ₴',
    del2_title: 'Pickup',
    del2_text: '10% discount • ready in 25–35 minutes',
    del3_title: 'Delivery hours',
    del3_text: 'Daily 11:00 – 22:00',
    del_cta: 'Order now',
    del_card_title: 'How to order',
    del_step1: 'Choose dishes from the menu',
    del_step2: 'Add them to the cart',
    del_step3: 'Place the order',
    del_step4: 'Wait for the courier or pick up yourself',
    rev_eyebrow: 'What guests say',
    rev_title: 'Reviews',
    rev1_text: '“The best borscht in Kyiv! You can feel it’s cooked with soul. The atmosphere is like at grandma’s in the village.”',
    rev2_text: '“The varenyky are simply incredible. We order delivery almost every week. Always hot and delicious.”',
    rev3_text: '“We celebrated a birthday. Everything was organised perfectly, the staff was very attentive. Highly recommend!”',
    con_eyebrow: 'Get in touch',
    con_title: 'Contacts',
    con_address_label: 'Address',
    con_address: 'Kyiv, Andriyivskyi Descent, 15',
    con_phone_label: 'Phone',
    con_email_label: 'Email',
    con_hours_label: 'Opening hours',
    con_hours: 'Daily: 11:00 – 23:00',
    footer_note: 'Website developed by Anna Babenko',
    cart_title: 'Your cart',
    cart_empty: 'Cart is empty',
    cart_total: 'Total:',
    cart_checkout: 'Checkout',
    order_title: 'Place order',
    label_type: 'Order type',
    opt_delivery: 'Delivery',
    opt_pickup: 'Pickup',
    label_address: 'Delivery address',
    btn_submit_order: 'Submit order',
    toast_added: 'Added to cart',
    toast_order: 'Order sent! We will contact you shortly.',
    toast_reserve: 'Reservation request sent! Please wait for confirmation.'
  }
};

/* ===== State ===== */
let currentLang = 'uk';
let cart = JSON.parse(localStorage.getItem('smachna_cart') || '[]');
let currentFilter = 'all';

/* ===== DOM ===== */
const menuGrid = document.getElementById('menuGrid');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartEl = document.getElementById('cart');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const cartClose = document.getElementById('cartClose');
const checkoutBtn = document.getElementById('checkoutBtn');
const orderModal = document.getElementById('orderModal');
const orderClose = document.getElementById('orderClose');
const orderForm = document.getElementById('orderForm');
const orderSummary = document.getElementById('orderSummary');
const addressGroup = document.getElementById('addressGroup');
const orderType = document.getElementById('order-type');
const toast = document.getElementById('toast');
const langSwitch = document.getElementById('langSwitch');
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
const header = document.getElementById('header');

/* ===== Helpers ===== */
function t(key) {
  return i18n[currentLang][key] || key;
}

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

function saveCart() {
  localStorage.setItem('smachna_cart', JSON.stringify(cart));
  updateCartUI();
}

function formatPrice(n) {
  return n + ' ₴';
}

/* ===== Language ===== */
function applyLanguage() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (val.includes('<br>')) {
      el.innerHTML = val;
    } else {
      el.textContent = val;
    }
  });

  // Update select options that have data-i18n
  document.querySelectorAll('option[data-i18n]').forEach(opt => {
    opt.textContent = t(opt.getAttribute('data-i18n'));
  });

  langSwitch.querySelector('.lang-switch__current').textContent = currentLang.toUpperCase();
  document.documentElement.lang = currentLang === 'uk' ? 'uk' : 'en';
  renderMenu();
  updateCartUI();
}

langSwitch.addEventListener('click', () => {
  currentLang = currentLang === 'uk' ? 'en' : 'uk';
  applyLanguage();
});

/* ===== Menu ===== */
function renderMenu() {
  const items = currentFilter === 'all'
    ? menuItems
    : menuItems.filter(i => i.category === currentFilter);

  menuGrid.innerHTML = items.map(item => `
    <article class="menu-card" data-id="${item.id}">
      <div class="menu-card__img">${item.emoji}</div>
      <div class="menu-card__body">
        <span class="menu-card__cat">${t('filter_' + item.category)}</span>
        <h3 class="menu-card__title">${item.name[currentLang]}</h3>
        <p class="menu-card__desc">${item.desc[currentLang]}</p>
        <div class="menu-card__footer">
          <span class="menu-card__price">${formatPrice(item.price)}</span>
          <button class="menu-card__add" data-add="${item.id}" aria-label="Add">+</button>
        </div>
      </div>
    </article>
  `).join('');
}

document.getElementById('menuFilters').addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = btn.dataset.filter;
  renderMenu();
});

menuGrid.addEventListener('click', e => {
  const btn = e.target.closest('[data-add]');
  if (!btn) return;
  const id = Number(btn.dataset.add);
  addToCart(id);
});

/* ===== Cart ===== */
function addToCart(id) {
  const existing = cart.find(i => i.id === id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id, qty: 1 });
  }
  saveCart();
  showToast(t('toast_added'));
}

function changeQty(id, delta) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== id);
  }
  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart();
}

function updateCartUI() {
  const totalCount = cart.reduce((s, i) => s + i.qty, 0);
  cartCount.textContent = totalCount;
  cartCount.style.display = totalCount > 0 ? 'grid' : 'none';

  if (cart.length === 0) {
    cartItems.innerHTML = `<p class="cart__empty">${t('cart_empty')}</p>`;
    cartTotal.textContent = formatPrice(0);
    checkoutBtn.disabled = true;
    return;
  }

  checkoutBtn.disabled = false;
  let total = 0;
  cartItems.innerHTML = cart.map(c => {
    const item = menuItems.find(m => m.id === c.id);
    if (!item) return '';
    const line = item.price * c.qty;
    total += line;
    return `
      <div class="cart-item">
        <div class="cart-item__emoji">${item.emoji}</div>
        <div class="cart-item__info">
          <div class="cart-item__name">${item.name[currentLang]}</div>
          <div class="cart-item__price">${formatPrice(item.price)}</div>
          <div class="cart-item__qty">
            <button data-qty="${item.id}" data-delta="-1">−</button>
            <span>${c.qty}</span>
            <button data-qty="${item.id}" data-delta="1">+</button>
          </div>
          <button class="cart-item__remove" data-remove="${item.id}">✕</button>
        </div>
      </div>
    `;
  }).join('');
  cartTotal.textContent = formatPrice(total);
}

cartItems.addEventListener('click', e => {
  const qtyBtn = e.target.closest('[data-qty]');
  if (qtyBtn) {
    changeQty(Number(qtyBtn.dataset.qty), Number(qtyBtn.dataset.delta));
    return;
  }
  const remBtn = e.target.closest('[data-remove]');
  if (remBtn) {
    removeFromCart(Number(remBtn.dataset.remove));
  }
});

function openCart() {
  cartEl.classList.add('open');
  cartOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeCart() {
  cartEl.classList.remove('open');
  cartOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

cartBtn.addEventListener('click', openCart);
cartClose.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

/* ===== Order Modal ===== */
function openOrderModal() {
  closeCart();
  // Build summary
  let total = 0;
  const lines = cart.map(c => {
    const item = menuItems.find(m => m.id === c.id);
    const line = item.price * c.qty;
    total += line;
    return `<div class="order-summary__line"><span>${item.name[currentLang]} × ${c.qty}</span><span>${formatPrice(line)}</span></div>`;
  }).join('');
  orderSummary.innerHTML = lines + `<div class="order-summary__line order-summary__total"><span>${t('cart_total')}</span><span>${formatPrice(total)}</span></div>`;
  orderModal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeOrderModal() {
  orderModal.classList.remove('open');
  document.body.style.overflow = '';
}

checkoutBtn.addEventListener('click', openOrderModal);
orderClose.addEventListener('click', closeOrderModal);
orderModal.addEventListener('click', e => {
  if (e.target === orderModal) closeOrderModal();
});

orderType.addEventListener('change', () => {
  addressGroup.style.display = orderType.value === 'delivery' ? 'block' : 'none';
  document.getElementById('order-address').required = orderType.value === 'delivery';
});

orderForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('order-name').value.trim();
  const phone = document.getElementById('order-phone').value.trim();
  const type = orderType.value;
  const address = document.getElementById('order-address').value.trim();
  const comment = document.getElementById('order-comment').value.trim();

  // Build order text for email/Telegram
  let total = 0;
  const itemsText = cart.map(c => {
    const item = menuItems.find(m => m.id === c.id);
    const line = item.price * c.qty;
    total += line;
    return `• ${item.name.uk} × ${c.qty} = ${line} ₴`;
  }).join('\n');

  const orderText = `
НОВОВЕ ЗАМОВЛЕННЯ — Смачна Хата
────────────────────
Ім’я: ${name}
Телефон: ${phone}
Тип: ${type === 'delivery' ? 'Доставка' : 'Самовивіз'}
${type === 'delivery' ? 'Адреса: ' + address : ''}
Коментар: ${comment || '—'}

Страви:
${itemsText}

РАЗОМ: ${total} ₴
────────────────────
  `.trim();

  // For demo: open mailto (user can replace with Formspree / Telegram bot later)
  const mailto = `mailto:hello@smachnahata.ua?subject=${encodeURIComponent('Нове замовлення — Смачна Хата')}&body=${encodeURIComponent(orderText)}`;
  window.open(mailto, '_blank');

  // Clear cart
  cart = [];
  saveCart();
  closeOrderModal();
  orderForm.reset();
  addressGroup.style.display = 'block';
  showToast(t('toast_order'));
});

/* ===== Reservation Form ===== */
document.getElementById('reservationForm').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  const data = {
    name: form.name.value,
    phone: form.phone.value,
    date: form.date.value,
    time: form.time.value,
    guests: form.guests.value,
    comment: form.comment.value
  };

  const text = `
БРОНЮВАННЯ СТОЛИКА — Смачна Хата
────────────────────
Ім’я: ${data.name}
Телефон: ${data.phone}
Дата: ${data.date}
Час: ${data.time}
Гостей: ${data.guests}
Коментар: ${data.comment || '—'}
  `.trim();

  const mailto = `mailto:hello@smachnahata.ua?subject=${encodeURIComponent('Бронювання столика')}&body=${encodeURIComponent(text)}`;
  window.open(mailto, '_blank');

  form.reset();
  showToast(t('toast_reserve'));
});

/* ===== Navigation ===== */
burger.addEventListener('click', () => {
  nav.classList.toggle('open');
});

nav.addEventListener('click', e => {
  if (e.target.classList.contains('nav__link')) {
    nav.classList.remove('open');
  }
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 100;
    if (window.scrollY >= top) current = sec.id;
  });
  document.querySelectorAll('.nav__link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

/* ===== Init ===== */
applyLanguage();
updateCartUI();
renderMenu();

// Set min date for reservation
const dateInput = document.getElementById('res-date');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
}
