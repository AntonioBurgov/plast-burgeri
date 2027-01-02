/* Английска версия. Речникът е D (български: английски, {} пази място за число или име).
   Българският сайт не се променя: преводът се пуска само при избран английски.
   Адрес с ?lang=en отваря направо английската версия, ?lang=bg българската. */
(() => {
const KEY = 'lang:plast-burgeri', ANCHORS = [["header.hd > .bag", "before"]], NAME = 'пласт', AT = [];
const D = {
"Основно меню":"Main menu",
"Меню":"Menu",
"Затвори количката":"Close the cart",
"Затвори менюто":"Close the menu",
"Към съдържанието":"Skip to content",
"Въпроси":"Questions",
"Количка":"Cart",
"Добави":"Add",
"Колко струва доставката?":"How much is delivery?",
"Доставка и връщане":"Delivery and returns",
"Примерен проект на Elunex. Марката, съставът и цените са измислени.":"A sample project by Elunex. The brand, the ingredients and the prices are made up.",
"Общо":"Total",
"Към поръчката":"Go to checkout",
"Доставка":"Delivery",
"Примерен проект на Elunex. Условията са примерни.":"A sample project by Elunex. The terms are examples.",
"Плащане":"Payment",
"Плащаш на куриера при получаване, в брой или с карта. Онлайн плащане няма.":"You pay the courier on delivery, in cash or by card. There is no online payment.",
"Връщане":"Returns",
"Завърши поръчката си.":"Complete your order.",
"Поръчка":"Order",
"Това е демонстрация. Нищо не се изпраща и не се плаща, а данните остават само в тази страница.":"This is a demo. Nothing is sent and nothing is paid, and your details stay on this page only.",
"За кого е":"Who is it for",
"Име и фамилия":"Full name",
"Телефон":"Phone",
"Куриерът звъни на него.":"The courier will call this number.",
"До адрес":"To an address",
"Бележка към поръчката (по желание)":"Note for the order (optional)",
"Твоята поръчка":"Your order",
"Поръчай":"Place order",
"С ДДС. Плащаш на куриера, в брой или с карта.":"VAT included. You pay the courier, in cash or by card.",
"Количката е празна.":"Your cart is empty.",
"· {} бр.":"· {} pcs",
"безплатна":"free",
"Напиши име и фамилия.":"Enter your full name.",
"Провери номера: 0888 123 456 или +359…":"Check the number: 0888 123 456 or +359…",
"Напиши телефон за куриера.":"Enter a phone number for the courier.",
"Напиши град или село.":"Enter a town or village.",
"Напиши улица и номер.":"Enter a street and number.",
"Улица, номер, вход, етаж":"Street, number, entrance, floor",
"Записваме…":"Saving…",
"Номер":"Number",
"Плащаш на куриера":"You pay the courier",
"Демонстрация: истинска поръчка няма и никой няма да ти звънне.":"This is a demo: there is no real order and nobody will call you.",
"Към началото":"Back to the start",
"{}, поръчката ти е записана.":"{}, your order is in.",
"Примерен проект на Elunex":"A sample project by Elunex",
"Количка, {} {}":"Cart, {} {}",
"По-малко: {}":"Fewer: {}",
"Повече: {}":"More: {}",
"Махни":"Remove",
"Най-много {} в една поръчка":"{} at most in one order",
"Още е празна.":"Still empty.",
"Още {} и доставката е безплатна.":"{} more for free delivery.",
"Доставката е безплатна.":"Delivery is free.",
"{}, {}: добавено в количката.":"{}, {}: added to the cart.",
"Три":"Three",
"Другите два":"The other two",
"Град":"Town",
"Цени и срокове за доставка.":"Delivery prices and times.",
"Отвътре":"Inside",
"Махни {}":"Remove {}",
"Бургери с едно, две или три телешки кюфтета. Поръчай готов или си нареди свой.":"Burgers with one, two or three beef patties. Order one ready or build your own.",
"Пласт: бургери, пласт по пласт":"Plast: burgers, layer by layer",
"Пласт, начало":"Plast, home",
"Бургерите":"The burgers",
"Избери бургер":"Choose a burger",
"Как го искаш: Един":"How do you want it: One",
"Добави Един в количката":"Add One to the cart",
"Как го искаш: Два":"How do you want it: Two",
"Добави Два в количката":"Add Two to the cart",
"Как го искаш: Три":"How do you want it: Three",
"Добави Три в количката":"Add Three to the cart",
"Твоят бургер":"Your burger",
"Пласт":"Plast",
"Бургери":"Burgers",
"Нареди си":"Build your own",
"Всичко":"Everything",
"в една":"in one",
"хапка.":"bite.",
"Едно кюфте. Чедър, домат, салата, кисели краставички и лук. Без нищо излишно.":"One patty. Cheddar, tomato, lettuce, pickles and onion. Nothing extra.",
"Две кюфтета":"Two patties",
"не са":"aren’t",
"много.":"too many.",
"Две кюфтета. Два пъти чедър, домат, салата, кисели и лук. За хора, които не делят.":"Two patties. Double cheddar, tomato, lettuce, pickles and onion. For people who don’t share.",
"Три кюфтета.":"Three patties.",
"Вземи":"Get",
"салфетки.":"napkins.",
"Три кюфтета. Три пъти чедър, кисели и лук. За салатата не остана място.":"Three patties. Triple cheddar, pickles and onion. There was no room left for the lettuce.",
"Добави за 6,90 €":"Add for €6.90",
"Един":"One",
"Два":"Two",
"Виж го":"See it",
"отвътре":"from inside",
"Долна питка":"Bottom bun",
"Препечена, за да не подгизне.":"Toasted, so it doesn’t go soggy.",
"Салата":"Lettuce",
"Къса се на ръка. Хруска до последно.":"Torn by hand. Crunchy to the end.",
"Домат":"Tomato",
"Два резена, посолени отделно.":"Two slices, salted separately.",
"Кисели и лук":"Pickles and onion",
"Киселото реже мазното.":"The sour cuts through the fat.",
"Телешко кюфте":"Beef patty",
"150 грама. Само месо и сол.":"150 grams. Just meat and salt.",
"Чедър":"Cheddar",
"Върху горещото, да се разтече.":"On the hot patty, so it melts.",
"Горна питка":"Top bun",
"Сусам отгоре, масло отвътре.":"Sesame on top, butter inside.",
"Един, два или три":"One, two or three",
"Само той":"On its own",
"С картофи и айрян":"With fries and ayran",
"Нареди си го":"Build it your way",
"Питката е 2,20 €. Отгоре слагаш каквото ядеш. Докосни пласт в бургера, за да го махнеш.":"The bun is €2.20. Put whatever you like on it. Tap a layer in the burger to remove it.",
"Сложи поне един пласт":"Add at least one layer",
"Нареди вместо мен":"Build it for me",
"Питат ни с пълна уста":"They ask us with their mouths full",
"Колко време пътува?":"How long does it travel?",
"Около 40 минути в града. Питките и пълнежът пътуват в една кутия, но салатата я слагаме последна.":"About 40 minutes in the city. Buns and filling travel in one box, but the lettuce goes in last.",
"Мога ли да махна нещо?":"Can I leave something out?",
"Да. Отвори „Нареди си“ и сложи само каквото ядеш.":"Yes. Open “Build your own” and add only what you eat.",
"Има ли без месо?":"Is there one without meat?",
"Готов няма. Нареди си сам без кюфте: чедърът и доматът стоят добре и без него.":"Not a ready one. Build your own without a patty: cheddar and tomato do fine without it.",
"Какви алергени има?":"What allergens are there?",
"Глутен, мляко, яйца и сусам в питките. Мляко в чедъра и айряна.":"Gluten, milk, eggs and sesame in the buns. Milk in the cheddar and the ayran.",
"2,50 €. Над 25,00 € е безплатна, а ако минеш да го вземеш, не плащаш нищо.":"€2.50. Free over €25.00, and if you pick it up you pay nothing.",
"© 2026 Пласт":"© 2026 Plast",
"Доставка: Пласт":"Delivery: Plast",
"До адрес струва 2,50 €. Над 25,00 € е безплатна. Караме само в града и стигаме за около 40 минути. Ако минеш да го вземеш, не плащаш доставка.":"Delivery to an address costs €2.50. Free over €25.00. We deliver only in the city and arrive in about 40 minutes. If you pick it up, there is no delivery charge.",
"Топла храна не се връща. Ако бургерът пристигне студен или сбъркан, обади се до час и правим нов.":"Hot food can’t be returned. If the burger arrives cold or wrong, call within an hour and we’ll make a new one.",
"Два: Пласт":"Two: Plast",
"С ДДС. Доставката над 25,00 € е безплатна.":"VAT included. Delivery is free over €25.00.",
"Отгоре надолу":"From top to bottom",
"Едно кюфте, 6,90 €":"One patty, €6.90",
"Три кюфтета, 11,90 €":"Three patties, €11.90",
"Един: Пласт":"One: Plast",
"Две кюфтета, 9,40 €":"Two patties, €9.40",
"Поръчка: Пласт":"Order: Plast",
"Скарата е включена.":"The grill is on.",
"Къде да го донесем":"Where should we bring it",
"Ще мина да го взема":"I’ll pick it up",
"Три: Пласт":"Three: Plast",
"Избери готов или си нареди свой.":"Choose a ready one or build your own.",
"Виж бургерите":"See the burgers",
"взимаш го сам":"you pick it up",
"Взимаш го от нас":"You pick it up from us",
"ПЛ":"PL",
"Едно кюфте":"One patty",
"Чедър, домат, салата, кисели краставички и лук. Без нищо излишно.":"Cheddar, tomato, lettuce, pickles and onion. Nothing extra.",
"Два пъти чедър, домат, салата, кисели и лук. За хора, които не делят.":"Double cheddar, tomato, lettuce, pickles and onion. For people who don’t share.",
"Три кюфтета":"Three patties",
"Три пъти чедър, кисели и лук. За салатата не остана място.":"Triple cheddar, pickles and onion. There was no room left for the lettuce.",
"Твоят":"Yours",
"Добави за {}":"Add for {}",
"Затвори го за {}":"Close it for {}",
"Повече от {} пласта не се хапят.":"More than {} layers won’t fit in a bite.",
"{}: сложено.":"{}: added.",
"бургер":"burger",
"бургера":"burgers",
"Нареди си бургер":"Build a burger",
"януари":"January",
"февруари":"February",
"март":"March",
"април":"April",
"май":"May",
"юни":"Jun",
"юли":"Jul",
"август":"August",
"септември":"September",
"октомври":"October",
"ноември":"November",
"декември":"December",
"яну":"Jan",
"фев":"Feb",
"мар":"Mar",
"апр":"Apr",
"авг":"Aug",
"сеп":"Sep",
"окт":"Oct",
"ное":"Nov",
"дек":"Dec",
"понеделник":"Monday",
"вторник":"Tuesday",
"сряда":"Wednesday",
"четвъртък":"Thursday",
"петък":"Friday",
"събота":"Saturday",
"неделя":"Sunday",
"пн":"Mon",
"вт":"Tue",
"ср":"Wed",
"чт":"Thu",
"пт":"Fri",
"сб":"Sat",
"нд":"Sun",
"пон":"Mon",
"вто":"Tue",
"сря":"Wed",
"чет":"Thu",
"пет":"Fri",
"съб":"Sat",
"нед":"Sun",
"{} януари":"{} January",
"{} февруари":"{} February",
"{} март":"{} March",
"{} април":"{} April",
"{} май":"{} May",
"{} юни":"{} June",
"{} юли":"{} July",
"{} август":"{} August",
"{} септември":"{} September",
"{} октомври":"{} October",
"{} ноември":"{} November",
"{} декември":"{} December",
"изчерпан":"sold out",
"{} часа и {} мин":"{} hours and {} min",
"1 час и {} мин":"1 hour and {} min",
"няма часове":"no free times",
"Гръб, врат и рамене, {} мин":"Back, neck and shoulders, {} min",
"Демо":"Demo",
", поръчката ти е записана.":", your order is in.",
"По-малко:":"Fewer:",
"Повече:":"More:",
"Добави за":"Add for",
"Затвори го за":"Close it for",
": сложено.":": added."
};
const html = document.documentElement, q = new URLSearchParams(location.search), want = q.get('lang');
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); return true; } catch { return false; } };
if (want === 'en' || want === 'bg') write(want);
const lang = (want === 'en' || want === 'bg' ? want : read()) === 'en' ? 'en' : 'bg', en = lang === 'en';

function go() {
  const next = en ? 'bg' : 'en', u = new URL(location.href);
  if (write(next)) u.searchParams.delete('lang'); else u.searchParams.set('lang', next);
  if (u.href === location.href || (u.hash && u.pathname + u.search === location.pathname + location.search)) location.reload();
  else location.replace(u.href);
}
// върнат от паметта на браузъра изглед може да е на стария език
addEventListener('pageshow', (e) => { if (e.persisted && read() && read() !== lang) location.reload(); });

/* превод */
const CYR = /[А-Яа-яЁё]/, flat = (s) => s.replace(/[\s\u00a0\u202f]+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let pats = null;
const memo = new Map();
const low = new Map(Object.keys(D).map((k) => [k.toLowerCase(), D[k]]));
const euro = (s) => s.replace(/(\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+(?:,\d{3}(?!\d))?)(?:[.,](\d{1,2}))?[ \u00a0\u202f]*€/g, (_, a, b) => '€' + a.replace(/[ \u00a0\u202f]/g, ',') + (b ? '.' + b : '')).replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');
function look(s, deep) {
  if (Object.hasOwn(D, s)) return D[s];
  if (!CYR.test(s)) return euro(s);
  const l = low.get(s.toLowerCase());
  if (l) return s === s.toLowerCase() && !/^(January|February|March|April|May|June|July|August|September|October|November|December|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|BIAB|French)\b/.test(l) && !/^[A-Z][A-Z]/.test(l) ? l[0].toLowerCase() + l.slice(1) : l[0].toUpperCase() + l.slice(1);
  pats ||= Object.keys(D).filter((k) => k.includes('{}')).sort((a, b) => b.length - a.length)
    .map((k) => [new RegExp('^' + k.split('{}').map(esc).join('(.*?)') + '$'), D[k]]);
  if (deep < 4) for (const [re, out] of pats) {
    const m = s.match(re); if (!m) continue;
    const got = m.slice(1).map((c) => (c.trim() ? c.replace(c.trim(), () => look(c.trim(), deep + 1) ?? c.trim()) : c));
    if (got.some((g) => CYR.test(g))) continue;
    let i = 0; return euro(out.replace(/\{\}/g, () => got[i++]));
  }
  // съставен текст: превежда частите между запетаи, точки и тирета
  for (const sep of [/(\. )/, /( · )/, /(: )/, /(, )/, /( [–+×/] )/, /( \()/]) {
    const p = s.split(sep); if (p.length < 3) continue;
    const got = p.map((x, i) => (i % 2 || !x ? x : look(x, deep + 1)));
    if (!got.includes(null)) return got.join('');
  }
  let m = s.match(/^(.*?)([.,:;!?)…]+)$/); if (m && m[1]) { const g = look(m[1], deep + 1); if (g !== null) return g + m[2]; }
  m = s.match(/^([\d.,:–+×%#№ €-]+)(\D.*)$/); if (m && m[2] !== s) { const g = look(m[2].trim(), deep + 1); if (g !== null) return euro(m[1]).trimEnd() + ' ' + g; }
  return null;
}
function tr(s) {
  if (!s || (!CYR.test(s) && !/€|\d,\d{1,2}(?!\d)/.test(s))) return s;
  if (memo.has(s)) return memo.get(s);
  const k = flat(s), r = look(k, 0), lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
  const out = r === null ? s : (lead && ' ') + r + (tail && ' ');
  if (memo.size > 4000) memo.clear();
  memo.set(s, out); return out;
}
const ATTR = ['alt', 'aria-label', 'placeholder', 'title', 'aria-valuetext', 'aria-roledescription', 'content', 'label', 'data-label', 'data-n'];
const SKIP = /^(SCRIPT|STYLE|NOSCRIPT)$/;
const wait = new Set();
const unfinished = (n) => { if (document.readyState !== 'loading') return false; for (let x = n; x && x !== html; x = x.parentNode) if (x.nextSibling) return false; return true; };
// останалият български текст (логото) пази българската форма на буквите
function keep(p, v) { if (CYR.test(v) && !p.closest('[lang=bg]')) { p.setAttribute('lang', 'bg'); p.dataset.bgText = 1; } }
function text(n) {
  const p = n.parentNode; if (!p || SKIP.test(p.nodeName) || p.className === 'lang-sw') return;
  if (unfinished(n)) return void wait.add(n);   // текстът още се чете от файла
  const v = n.data, at = AT.find(([s, w]) => w === flat(v) && p.matches(s)), t = at ? at[2] : tr(v); if (t === v) return keep(p, v);
  if (flat(v).toLowerCase() === NAME && p.closest('.logo,.brand,.home,.lg,.tab,.foot-logo,.wordmark')) return keep(p, v);   // логото остава същото
  if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', flat(v));
  if (p.dataset?.bgText) { delete p.dataset.bgText; p.removeAttribute('lang'); }
  n.data = t;
}
function attrs(e) { for (const a of ATTR) { const v = e.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } } }
function walk(n) {
  if (n.nodeType === 3) return text(n);
  if (n.nodeType !== 1 && n.nodeType !== 11) return;
  if (SKIP.test(n.nodeName)) return n.nodeType === 1 && attrs(n);
  attrs(n); if (n.nodeName === 'TEMPLATE') walk(n.content);
  for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
}
if (en) {
  html.lang = 'en';
  const box = HTMLTextAreaElement.prototype, val = Object.getOwnPropertyDescriptor(box, 'value');
  Object.defineProperty(box, 'value', { ...val, set(v) { val.set.call(this, tr(String(v))); } });
  const swap = (l) => (l === undefined || /^bg/i.test(String(l)) ? 'en-GB' : l);
  for (const [C, names] of [[Date, ['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString']], [Number, ['toLocaleString']]])
    for (const k of names) { const f = C.prototype[k]; C.prototype[k] = function (l, o) { return f.call(this, swap(l), o); }; }
  for (const k of ['DateTimeFormat', 'NumberFormat', 'PluralRules']) Intl[k] = new Proxy(Intl[k], { construct: (T, [l, o]) => new T(swap(l), o), apply: (T, _, [l, o]) => T(swap(l), o) });
  // изтеглените файлове (календар, таблица) също са на английски
  const B = window.Blob, cell = (s) => s.split(';').map((c) => tr(c)).join(';');
  const file = (s) => s.replace(/\r?\n[ \t]/g, '').split(/(\r?\n)/).map((l) => { if (!CYR.test(l)) return l; const w = tr(l); if (w !== l) return w; const m = l.match(/^([A-Z-]+(?:;[^:]*)?:)(.*)$/); return m ? m[1] + tr(m[2].replace(/\\([,;])/g, '$1')).replace(/([,;])/g, '\\$1') : cell(l); }).map((l) => (/^[A-Z-]+[:;]/.test(l) ? l.replace(/(.{70})(?=.)/g, '$1\r\n ') : l)).join('');
  window.Blob = new Proxy(B, { construct: (T, [parts, o]) => new T(/calendar|csv/.test(o?.type || '') ? parts.map((x) => (typeof x === 'string' ? file(x) : x)) : parts, o) });
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName); if (v) { const t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
      else for (const n of m.addedNodes) walk(n);
    }
    if (wait.size) { const w = [...wait]; wait.clear(); w.forEach(text); }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  document.addEventListener('DOMContentLoaded', () => { wait.clear(); walk(html); });
}

/* бутонът в горната лента */
const css = document.createElement('style');
css.textContent = `:root button.lang-sw.lang-sw{all:unset;box-sizing:border-box;position:relative;flex:none;display:inline-grid;place-items:center;min-width:44px;min-height:44px;padding:0 4px;color:inherit;font:inherit;font-size:14px;font-weight:600;line-height:1;letter-spacing:.02em;text-transform:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
button.lang-sw.lang-sw::before{content:"";position:absolute;inset:5px 1px;border:1px solid currentColor;border-radius:99px;opacity:.38;transition:opacity .2s}
button.lang-sw.lang-sw:active{transform:scale(.96)}
button.lang-sw.lang-sw:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:99px}
@media (hover:hover) and (pointer:fine){button.lang-sw.lang-sw:hover::before{opacity:1}}
@media (max-width:374px){:root button.lang-sw.lang-sw{min-width:36px;padding:0}button.lang-sw.lang-sw::before{inset:6px 0}button.lang-sw.lang-sw::after{content:"";position:absolute;inset:0 -4px}}
@media (max-width:374px){header.hd{gap:10px}:root button.lang-sw.lang-sw{margin-inline:-4px}}`;
document.head.append(css);
function put() {
  for (const [sel, where] of ANCHORS) for (const a of document.querySelectorAll(sel)) {
    if (a.closest('header,nav')?.querySelector('.lang-sw') || (where === 'prepend' || where === 'append' ? a : a.parentNode).querySelector(':scope > .lang-sw')) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-sw'; b.textContent = en ? 'БГ' : 'EN'; b.lang = en ? 'bg' : 'en';
    b.setAttribute('aria-label', en ? 'Български' : 'English'); b.onclick = go;
    a[where](b);
  }
}
new MutationObserver(put).observe(document, { subtree: true, childList: true });
document.addEventListener('DOMContentLoaded', put);
})();
