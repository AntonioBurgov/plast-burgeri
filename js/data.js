// Всичко за марката на едно място: ползват го и страниците (build.mjs), и магазинът. Цените са в центове.
export const BRAND={name:'Пласт',code:'ПЛ',credit:'Примерен проект на Elunex',url:'https://antonioburgov.github.io/plast-burgeri/',key:'plast-cart'};
export const MAX=20,FREE=2500,SHIP=250,BUN=220,TOP=9;
// Пластовете: w е ширина, a е колко вдига следващия, d е колко провисва, h е височина (100 = 1em)
export const LAY={
 b:{f:'dolu',n:'Долна питка',w:1080,a:130,d:0,h:238,iw:1103,ih:243,t:'Препечена, за да не подгизне.'},
 s:{f:'salata',n:'Салата',w:1180,a:70,d:0,h:234,iw:1088,ih:216,p:50,t:'Къса се на ръка. Хруска до последно.'},
 d:{f:'domat',n:'Домат',w:1000,a:72,d:0,h:202,iw:1084,ih:219,p:60,t:'Два резена, посолени отделно.'},
 t:{f:'kisel',n:'Кисели и лук',w:960,a:70,d:0,h:187,iw:1103,ih:215,p:60,t:'Киселото реже мазното.'},
 k:{f:'kufte',n:'Телешко кюфте',w:1070,a:120,d:0,h:280,iw:1087,ih:285,p:240,t:'150 грама. Само месо и сол.'},
 c:{f:'chedar',n:'Чедър',w:1090,a:62,d:-40,h:232,iw:1074,ih:229,p:90,t:'Върху горещото, да се разтече.'},
 g:{f:'gore',n:'Горна питка',w:1090,a:415,d:0,h:414,iw:1105,ih:420,t:'Сусам отгоре, масло отвътре.'}};
export const ADD=['k','c','d','s','t'];
export const FL=[
 {id:'edin',n:'Един',ks:'sdtkc',p:690,q:['Всичко','в една','хапка.'],l:'Едно кюфте',t:'Чедър, домат, салата, кисели краставички и лук. Без нищо излишно.'},
 {id:'dva',n:'Два',ks:'sdkckct',p:940,q:['Две кюфтета','не са','много.'],l:'Две кюфтета',t:'Два пъти чедър, домат, салата, кисели и лук. За хора, които не делят.'},
 {id:'tri',n:'Три',ks:'kckckct',p:1190,q:['Три кюфтета.','Вземи','салфетки.'],l:'Три кюфтета',t:'Три пъти чедър, кисели и лук. За салатата не остана място.'}];
export const PACK={solo:0,menu:390},PN={solo:'Само той',menu:'С картофи и айрян'};
export const fl=id=>FL.find(f=>f.id===id);
// един-solo, един-menu или sam-<пластове отдолу нагоре>
export const parse=id=>{const [k,v,...r]=String(id).split('-');if(r.length||!v)return null;if(k==='sam')return v.length<=TOP&&[...v].every(x=>ADD.includes(x))?{ks:v}:null;return fl(k)&&Object.hasOwn(PACK,v)?{f:fl(k),ks:fl(k).ks,v}:null};
export const price=id=>{const p=parse(id);return p.f?p.f.p+PACK[p.v]:[...p.ks].reduce((a,k)=>a+LAY[k].p,BUN)};
export const eur=c=>(c/100).toFixed(2).replace('.',',')+' €';
export const title=id=>{const p=parse(id);return p.f?p.f.n:'Твоят'};
export const describe=id=>{const p=parse(id);if(p.f)return PN[p.v];return ADD.map(k=>{const q=[...p.ks].filter(x=>x===k).length;return q?(q>1?q+' × ':'')+LAY[k].n.toLowerCase():''}).filter(Boolean).join(', ')};
export const high=ks=>['b',...ks].reduce((a,k)=>a+LAY[k].a,LAY.g.h)/100;
export const layer=(k,i,y)=>{const L=LAY[k];return `<span data-k="${k}" style="--i:${i};--w:${L.w/100}em;--y:${(y+L.d)/100}em"><img src="assets/img/${L.f}.webp" alt="" width="${L.iw}" height="${L.ih}" draggable="false"></span>`};
export const stack=ks=>{let y=0;return `<div class="st" style="--h:${high(ks)}" aria-hidden="true">${['b',...ks,'g'].map((k,i)=>{const s=layer(k,i,y);y+=LAY[k].a;return s}).join('')}</div>`};
export const thumb=id=>`<span class="th">${stack(parse(id).ks)}</span>`;
