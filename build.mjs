// Сглобява страниците от js/data.js: node build.mjs
import {writeFileSync} from 'node:fs';
import {BRAND as B,FL,LAY,ADD,FREE,SHIP,BUN,eur,price,stack,layer} from './js/data.js';
import {shell,foot,buy,order,terms,ico,I} from './tools/base.mjs';
const page=shell({color:'#240402',logo:'Пласт',preload:['bitter-cyrillic-wght-normal'],links:[['vatre','Отвътре'],['burgeri','Бургери'],['sam','Нареди си'],['vaprosi','Въпроси']]});
writeFileSync('assets/icon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path d="M6 28C6 14 18 8 32 8s26 6 26 20z" fill="#e58a2c"/><path d="M4 31h56v6H4z" fill="#ffc94a"/><path d="M6 38h52v8H6z" fill="#5a1d0e"/><path d="M6 48h52c0 6-4 9-9 9H15c-5 0-9-3-9-9z" fill="#e58a2c"/></svg>\n');
const FAQ=[['Колко време пътува?','Около 40 минути в града. Питките и пълнежът пътуват в една кутия, но салатата я слагаме последна.'],['Мога ли да махна нещо?','Да. Отвори „Нареди си“ и сложи само каквото ядеш.'],['Има ли без месо?','Готов няма. Нареди си сам без кюфте: чедърът и доматът стоят добре и без него.'],['Какви алергени има?','Глутен, мляко, яйца и сусам в питките. Мляко в чедъра и айряна.'],['Колко струва доставката?',`${eur(SHIP)}. Над ${eur(FREE)} е безплатна, а ако минеш да го вземеш, не плащаш нищо.`]];
// разглобеният бургер: къде стои всеки пласт накрая (em)
const X=['b',...FL[0].ks,'g'];
writeFileSync('index.html',page({title:'Пласт: бургери, пласт по пласт',desc:'Бургери с едно, две или три телешки кюфтета. Поръчай готов или си нареди свой.',js:'home',cls:'home',body:`<main id="main"><h1 class="sr">Пласт: бургери, пласт по пласт</h1>
<section class="hero" aria-label="Бургерите"><canvas class="sparks" aria-hidden="true"></canvas>
<div class="stage">${FL.map((f,i)=>`<div class="bg${i?'':' on'}">${stack(f.ks)}</div>`).join('')}</div>
<div class="says" aria-live="polite">${FL.map((f,i)=>`<div class="say${i?'':' on'}"><h2>${f.q[0]}<br> <em>${f.q[1]}</em><br> ${f.q[2]}</h2><p>${f.l}. ${f.t}</p></div>`).join('')}</div>
<div class="act"><button class="btn stamp" type="button" data-add="${FL[0].id}-solo">Добави за ${eur(FL[0].p)}</button></div>
<div class="cards" role="group" aria-label="Избери бургер">${FL.map((f,i)=>`<button type="button" data-f="${i}" aria-pressed="${!i}">${stack(f.ks)}<span>${f.n}</span></button>`).join('')}</div></section>
<section class="open" id="vatre" aria-labelledby="o-t"><div class="pin"><h2 id="o-t">Виж го<br> отвътре</h2><div class="ex">${stack(FL[0].ks)}<ol>${X.map((k,i)=>`<li style="--i:${i};--o:${(LAY[k].h/200-(k==='g'?.6:0)).toFixed(2)}" class="${i%2?'l':'r'}"><b>${LAY[k].n}</b><span>${LAY[k].t}</span></li>`).join('')}</ol></div></div></section>
<section class="shelf" id="burgeri" aria-labelledby="v-t"><h2 id="v-t">Един, два или три</h2><div>${FL.map(f=>`<article><a class="pic" href="${f.id}.html" tabindex="-1" aria-hidden="true">${stack(f.ks)}</a><h3><a href="${f.id}.html">${f.n}</a></h3><p>${f.l}. ${f.t}</p>${buy(f)}</article>`).join('')}</div></section>
<section class="own" id="sam" aria-labelledby="x-t"><div class="tx"><h2 id="x-t">Нареди си го</h2><p>Питката е ${eur(BUN)}. Отгоре слагаш каквото ядеш. Докосни пласт в бургера, за да го махнеш.</p><div class="pick">${ADD.map(k=>`<button type="button" data-k="${k}"><img src="assets/img/${LAY[k].f}.webp" alt="" width="${LAY[k].iw}" height="${LAY[k].ih}" loading="lazy" draggable="false"><span>${LAY[k].n}</span><b>+ ${eur(LAY[k].p)}</b></button>`).join('')}</div><div class="go"><button class="btn" type="button" data-mix data-add="" aria-disabled="true">Сложи поне един пласт</button><button class="fill" type="button">Нареди вместо мен</button></div></div><div class="board"><div class="st" role="group" aria-label="Твоят бургер"></div></div></section>
<section class="ask" id="vaprosi" aria-labelledby="q-t"><h2 id="q-t">Питат ни с пълна уста</h2><div>${FAQ.map(([q,a])=>`<details name="q"><summary>${q}<i>${ico(I.p,22)}</i></summary><p>${a}</p></details>`).join('')}</div></section></main>${foot}`}));
const many=ks=>['g',...[...ks].reverse(),'b'];
for(const f of FL)writeFileSync(f.id+'.html',page({title:`${f.n}: ${B.name}`,desc:`${f.l}. ${f.t}`,cls:'prod',body:`<main id="main"><section class="pd"><div class="ph">${stack(f.ks)}</div><div class="tx"><h1>${f.n}</h1><p class="lead">${f.l}. ${f.t}</p>${buy(f)}<p>С ДДС. Доставката над ${eur(FREE)} е безплатна.</p></div></section>
<section class="sp"><h2>Отгоре надолу</h2><ol class="list">${many(f.ks).map(k=>`<li><img src="assets/img/${LAY[k].f}.webp" alt="" width="${LAY[k].iw}" height="${LAY[k].ih}" loading="lazy"><b>${LAY[k].n}</b><span>${LAY[k].t}</span></li>`).join('')}</ol></section>
<section class="oth" aria-labelledby="ot"><h2 id="ot">Другите два</h2><div>${FL.filter(x=>x!==f).map(x=>`<a href="${x.id}.html"><b>${x.n}</b><span>${x.l}, ${eur(x.p)}</span>${stack(x.ks)}</a>`).join('')}</div></section></main>${foot}`}));
writeFileSync('porachka.html',page({title:`Поръчка: ${B.name}`,desc:'Завърши поръчката си.',js:'checkout',cls:'sub',noindex:true,body:order('Скарата е включена.')}));
writeFileSync('dostavka.html',page({title:`Доставка: ${B.name}`,desc:'Цени и срокове за доставка.',cls:'sub',body:terms}));
console.log('готово');
