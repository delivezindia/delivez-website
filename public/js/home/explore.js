(function(){
if(typeof BRANDS==='undefined')return;
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=id=>document.getElementById(id);
let cur='all';
const total=BRANDS.reduce((a,b)=>a+b.cols.reduce((x,c)=>x+c.links.length,0),0);
const url=(b,c,l)=>(c.lu&&c.lu[l])||c.url||b.url||'#explore';
const brandName=b=>`DELIVEZ <span>${esc(b.name)}</span>`;
function tabs(){$('smxTabs').innerHTML=`<button type="button" role="tab" data-b="all" aria-selected="${cur==='all'}">ALL <em>${total}</em></button>`+BRANDS.map(b=>`<button type="button" role="tab" data-b="${b.id}" aria-selected="${cur===b.id}">DELIVEZ ${esc(b.name)} <em>${b.cols.reduce((x,c)=>x+c.links.length,0)}</em></button>`).join('');}
const SXL={biz:['linear-gradient(135deg,#FFE680 0%,#FFD400 45%,#F2B100 100%)','lt'],one:['linear-gradient(135deg,#0E0E0E 0%,#232323 55%,#4A3B00 100%)','dk2'],golocal:['linear-gradient(135deg,#B8030F 0%,#E8130F 55%,#FF6A2B 100%)','dk2'],now:['linear-gradient(135deg,#1A1A1A 0%,#3A0A0A 50%,#E8130F 120%)','dk2'],move:['linear-gradient(135deg,#FFF6CC 0%,#FFE680 50%,#FFB36B 100%)','lt']};
const SXI={"biz": "img/logo/L19.svg", "one": "img/logo/L09.svg", "golocal": "img/logo/L20.svg", "now": "img/logo/L18.svg", "move": "img/logo/L19.svg"};const SHOWN=7;
function draw(){const q=$('smxQ').value.trim().toLowerCase();const hl=t=>q?esc(t).replace(new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'),'<mark>$1</mark>'):esc(t);let shown=0,out='',bi=0;
 const list=BRANDS.filter(b=>cur==='all'||b.id===cur);
 list.forEach((b,ix)=>{const cols=b.cols.map(c=>{const L=c.links.filter(l=>!q||l.toLowerCase().includes(q)||c.t.toLowerCase().includes(q));if(!L.length)return '';shown+=L.length;const cu=c.url||b.url||'';const more=!q&&L.length>SHOWN;
   return `<article class="sx-c${more?'':' open'}"><div class="sx-ch"><span class="sx-ic">${typeof ic==='function'?ic(c.i||'box'):''}</span><h3>${hl(c.t.replace('Delivez ',''))}</h3><em>${L.length}</em></div><ul>${L.map((l,n)=>{const u=url(b,c,l);const ext=u.startsWith('http');return `<li${n>=SHOWN&&more?' class="x"':''}><a href="${esc(u)}" ${ext?'target="_blank"':''}>${hl(l)}</a></li>`;}).join('')}</ul><div class="sx-f">${more?`<button type="button" class="sx-more" data-n="${L.length-SHOWN}">+${L.length-SHOWN} more</button>`:'<span></span>'}${cu?`<a class="sx-open" href="${esc(cu)}">Open →</a>`:''}</div></article>`;}).join('');if(!cols)return;bi++;
  const L=SXL[b.id]||SXL.biz;const n=b.cols.reduce((x,c)=>x+c.links.length,0);
  out+=`<div class="sx-p ${L[1]}" style="background:${L[0]};top:calc(118px + ${ix*16}px);z-index:${ix+1}"><div class="sx-hd"><div class="sx-hl"><span class="sx-n">${ix+1}/${list.length}</span><span class="sx-bi"><img src="${SXI[b.id]}" alt="Delivez ${esc(b.name)} logo"></span><div><div class="sx-wm">DELIVEZ <span>${esc(b.name)}</span></div><p>${esc(b.tag||'')} · ${n} services</p></div></div><div class="sx-act"><button type="button" class="sx-ar" data-d="-1" aria-label="Scroll left">←</button><button type="button" class="sx-ar" data-d="1" aria-label="Scroll right">→</button>${b.url?`<a class="sx-cta" href="${esc(b.url)}">Open Delivez ${esc(b.name)} →</a>`:''}</div></div><div class="sx-g">${cols}</div></div>`;});
 $('smxBody').innerHTML=out?`<div class="sx">${out}</div>`:`<div class="smx-none">No pages match “${esc(q)}”. Try another word, or <a href="#quote">talk to us</a>.</div>`;
 $('smxBody').classList.toggle('sx-q',!!q);
 $('smxCt').textContent=q?`${shown} matching links`:`${shown} links across ${cur==='all'?BRANDS.length+' brands':'Delivez '+(BRANDS.find(b=>b.id===cur)||{}).name}`;}
$('smxBody').addEventListener('click',e=>{const m=e.target.closest('.sx-more');if(m){const c=m.closest('.sx-c');c.classList.toggle('open');m.textContent=c.classList.contains('open')?'Show less':'+'+m.dataset.n+' more';return;}const a=e.target.closest('.sx-ar');if(a){const g=a.closest('.sx-p').querySelector('.sx-g');g.scrollBy({left:+a.dataset.d*(g.querySelector('.sx-c').getBoundingClientRect().width+16),behavior:'smooth'});}});
$('smxTabs').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(!b)return;cur=b.dataset.b;tabs();draw();});
$('smxTabs').addEventListener('keydown',e=>{if(!['ArrowRight','ArrowLeft'].includes(e.key))return;const bs=[...$('smxTabs').querySelectorAll('button')];let k=bs.findIndex(x=>x.dataset.b===cur);k=(k+(e.key==='ArrowRight'?1:-1)+bs.length)%bs.length;cur=bs[k].dataset.b;tabs();draw();$('smxTabs').querySelector(`[data-b="${cur}"]`).focus();});
$('smxQ').addEventListener('input',draw);
(function(){var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;var hov=new WeakSet();$('smxBody').addEventListener('mouseover',function(e){var g=e.target.closest('.sx-g');if(g)hov.add(g);});$('smxBody').addEventListener('mouseout',function(e){var g=e.target.closest('.sx-g');if(g&&!g.contains(e.relatedTarget))hov.delete(g);});setInterval(function(){if(RM||document.hidden||$('smxQ').value)return;document.querySelectorAll('#smxBody .sx-g').forEach(function(g){if(hov.has(g))return;var r=g.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;var c=g.firstElementChild;if(!c)return;var w=c.getBoundingClientRect().width+16;if(g.scrollLeft+g.clientWidth>=g.scrollWidth-8)g.scrollTo({left:0,behavior:'smooth'});else g.scrollBy({left:w,behavior:'smooth'});});},3600);})();
tabs();draw();
})();
