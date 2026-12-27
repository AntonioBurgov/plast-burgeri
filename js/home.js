import {steps} from './steps.js';
import {$,$$,calm} from './shop.js';import './page.js';import {FL,LAY,BUN,TOP,price,high,layer,eur} from './data.js';
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),N=FL.length,hero=$('.hero'),bg=$$('.bg'),cards=$$('.cards button');let cur=0,lock=0;
// бургерът пада пласт по пласт в средата, после прави място на текста
if(!calm){hero.classList.add('intro');bg[0].classList.remove('on');requestAnimationFrame(()=>requestAnimationFrame(()=>bg[0].classList.add('on')));setTimeout(()=>hero.classList.remove('intro'),1350)}
function show(i){if(i===cur||Date.now()<lock)return;lock=Date.now()+650;bg.forEach(e=>e.classList.remove('out'));bg[cur].classList.remove('on');bg[cur].classList.add('out');cur=i;bg[i].classList.add('on');const f=FL[i];$$('.say').forEach((e,j)=>e.classList.toggle('on',j===i));cards.forEach((e,j)=>e.setAttribute('aria-pressed',j===i));const b=$('.stamp');b.dataset.add=f.id+'-solo';b.textContent='Добави за '+eur(f.p)}
cards.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
let sx=null,sy;hero.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY});addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;if(Math.abs(d)>50&&Math.abs(d)>Math.abs(e.clientY-sy))show((cur+(d<0?1:-1)+N)%N);sx=null});
// искри от скарата, само докато се виждат
const cv=$('.sparks'),x=cv.getContext('2d');if(!calm){let W,H,D,P=[],on=true,raf=0,last=0;const size=()=>{D=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D};size();addEventListener('resize',size);
  const born=y=>({x:W*(.4+Math.random()*.6),y:y??H+10,v:30+Math.random()*90,r:.7+Math.random()**3*2.6,q:Math.random()*6,l:.35+Math.random()*.65});P=Array.from({length:innerWidth<800?22:46},()=>born(Math.random()*H));
  const f=n=>{const d=Math.min(.05,(n-last)/1000);last=n;x.setTransform(D,0,0,D,0,0);x.clearRect(0,0,W,H);P=P.map(p=>{p.y-=p.v*d;p.q+=d*1.6;const a=p.l*clamp(p.y/H*1.5);if(p.y<-10||a<=0)return born();x.globalAlpha=a;x.fillStyle='#ffd873';x.beginPath();x.ellipse(p.x+Math.sin(p.q)*16,p.y,p.r,p.r*1.7,0,0,7);x.fill();return p});raf=on?requestAnimationFrame(f):0};
  new IntersectionObserver(e=>{on=e[0].isIntersecting;if(on&&!raf){last=performance.now();raf=requestAnimationFrame(f)}}).observe(hero)}
// разглобяване със скрола
const op=$('.open'),ex=$('.ex'),es=$('.ex .st'),sp=$$('span',es),li=$$('.ex li'),ks=['b',...FL[0].ks,'g'];let y=0;const base=ks.map(k=>{const b=(y+LAY[k].d)/100;y+=LAY[k].a;return b}),shut=high(FL[0].ks);
let q=false;function scroll(){q=false;const r=op.getBoundingClientRect();if(r.bottom<-50||r.top>innerHeight+50)return;const p=calm?1:clamp(-r.top/(r.height-innerHeight)),e=p;
  const GAP=parseFloat(getComputedStyle(ex).getPropertyValue('--g')),full=(ks.length-1)*GAP+LAY.g.h/100;ex.style.setProperty('--e',e.toFixed(4));ex.style.setProperty('--lift',((1-e)*(full-shut)/2).toFixed(3)+'em');ex.style.setProperty('--s',(1+(1-e)*.42).toFixed(3));sp.forEach((s,i)=>s.style.transform=`translateY(${-((i*GAP-base[i])*e).toFixed(3)}em)`);li.forEach((l,i)=>l.classList.toggle('on',p>.74+i*.036))}
addEventListener('scroll',()=>{if(!q){q=true;requestAnimationFrame(scroll)}},{passive:true});addEventListener('resize',scroll);scroll();
// твоят бургер
let my=[];const bd=$('.board'),bs=$('.board .st'),btn=$('[data-mix]');
function fit(){const h=high(my)+1.3;bs.style.fontSize=Math.min(bd.clientWidth/12.2,(bd.clientHeight-40)/h)+'px'}
function draw(fresh=-1){let y=0;bd.classList.remove('shut');bs.innerHTML=['b',...my].map((k,i)=>{const s=layer(k,i,y);y+=LAY[k].a;return i?s.replace('<span',`<span role="button" tabindex="0" data-i="${i-1}" aria-label="Махни ${LAY[k].n.toLowerCase()}"${i-1===fresh?' class="in"':''}`):s}).join('')+layer('g',my.length+1,y).replace('<span','<span class="lid"');bs.style.setProperty('--h',high(my));fit();
  const id='sam-'+my.join(''),n=my.length;btn.setAttribute('aria-disabled',!n);btn.dataset.add=n?id:'';btn.textContent=n?'Затвори го за '+eur(price(id)):'Сложи поне един пласт';$$('.pick button').forEach(b=>b.setAttribute('aria-disabled',n>=TOP))}
$('.pick').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(my.length>=TOP){$('#live').textContent=`Повече от ${TOP} пласта не се хапят.`;return}my.push(b.dataset.k);draw(my.length-1);$('#live').textContent=LAY[b.dataset.k].n+': сложено.'});
const rm=e=>{const s=e.target.closest('[data-i]');if(!s)return;const i=+s.dataset.i;my.splice(i,1);draw();($(`[data-i="${Math.min(i,my.length-1)}"]`,bs)||$('.pick button')).focus({preventScroll:true})};
bs.addEventListener('click',rm);bs.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();rm(e)}});
const SETS=['sdkct','dkcktc','skckctd'];let si=0;$('.fill').addEventListener('click',()=>{my=[...SETS[si++%SETS.length]];draw()});
btn.addEventListener('click',()=>{if(btn.dataset.add)bd.classList.add('shut')});$('#cart').addEventListener('close',()=>bd.classList.remove('shut'));
new ResizeObserver(fit).observe(bd);draw();
// един скрол, цялата анимация
steps(op,{ms:1900});
