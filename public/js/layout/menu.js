/* ============ Desktop nav + stacked mega menu ============ */
const LOOK={
 biz:{g:'linear-gradient(120deg,#FFD400 0%,#FFD83D 45%,#FFF1B0 100%)',t:'#000',a:'#E8130F',c:'rgba(255,255,255,.6)',btn:'#000',bt:'#fff',s:'Quote in 2 hrs',k:'Most booked'},
 one:{g:'linear-gradient(120deg,#000 0%,#262626 55%,#4D3E00 100%)',t:'#fff',a:'#FFD400',c:'rgba(255,255,255,.14)',btn:'#FFD400',bt:'#000',s:'Pickup in 30 min',k:'Popular'},
 golocal:{g:'linear-gradient(120deg,#B8030F 0%,#E8130F 40%,#FF6A2B 100%)',t:'#fff',a:'#FFD400',c:'rgba(255,255,255,.18)',btn:'#fff',bt:'#000',s:'From 15 min',k:'Trending'},
 now:{g:'linear-gradient(120deg,#000 0%,#1A1A1A 45%,#E8130F 100%)',t:'#fff',a:'#FFD400',c:'rgba(255,255,255,.16)',btn:'#FFD400',bt:'#000',s:'Bike in 5 min',k:'Fastest'},
 move:{g:'linear-gradient(120deg,#FFD400 0%,#FF8A1F 55%,#E8130F 100%)',t:'#000',a:'#fff',c:'rgba(255,255,255,.5)',btn:'#000',bt:'#fff',s:'Free survey',k:'Most booked'}
};
const nav=document.getElementById('mainNav'), mega=document.getElementById('mega'), scrim=document.getElementById('scrim');
nav.innerHTML=`<button class="nav-btn" data-b="all" aria-expanded="false" aria-controls="mega">All services ${ic('down','i c')}</button>`
 +BRANDS.map(b=>`<button class="nav-btn" data-b="${b.id}" aria-expanded="false" aria-controls="mega"><span class="wm">${wm(b)}</span></button>`).join('')
 +`<a class="nav-btn" href="#track">Track</a>`;

const GAP=18, TOP=16, N=BRANDS.length;
function vis(b,c,k){
 if(c.img) return `<div class="vis"><img src="${c.img}" alt=""></div>`;
 const L=LOOK[b.id];
 return `<div class="vis v${k%4}" aria-hidden="true">
  <svg class="route" viewBox="0 0 240 150" preserveAspectRatio="none"><path d="M16 136 C 70 96, 104 128, 146 78 S 206 34, 228 14"/></svg>
  <span class="tile t${k%3}">${ic(c.i)}</span>
  <span class="mini">${L.k}<b>${c.links[0]}</b><em>● ${L.s}</em></span>
  <span class="pill">${c.links.length} services</span></div>`;
}
function card(b,c,k){
 const base=`#${b.id}/${slug(c.t)}`;
 const cu=c.url?c.url+(c.hash?'#'+c.hash:''):base;
 if(b.id==='golocal'&&window.nowCard) return nowCard(c,cu,ic,slug);
 if(c.feat) return `<article class="card lc feat"><div class="lh2" style="background:${c.bg}"><span class="w1">DELIVEZ</span><span class="w2" style="color:${c.tc}">${c.w}</span><small>${c.s}</small><span class="art" aria-hidden="true">${c.art}</span></div><div class="fbody"><b class="fh">${c.h}</b><a class="cta3" href="${c.lu[c.links[0]]}">${c.links[0]} ${ic('arrow')}</a><a class="cta3 alt" href="${c.lu[c.links[1]]}">${c.links[1]} ${ic('arrow')}</a></div></article>`;
 if(b.layout==='list') return `<article class="card lc"><div class="lh2${c.img?' hasimg':''}" style="background:${c.bg}">${c.img?`<img src="${c.img}" alt="">`:''}<span class="w1">DELIVEZ</span><span class="w2" style="color:${c.tc};${c.w.length>9?'font-size:18px':''}">${c.w}</span><small>${c.s}</small>${c.img?'':`<span class="art" aria-hidden="true">${c.art}</span>`}</div><span class="bad2" style="background:${c.ac}">${ic(c.i)}</span><ul>${c.links.map((l,n)=>`<li><a href="${(c.lu&&c.lu[l])||(c.url?c.url+'#'+slug(l):base+'/'+slug(l))}"${(c.lu&&c.lu[l])||c.url?'':''}>${ic((c.li&&c.li[n])||'check')}<span>${l}</span>${ic('chev')}</a></li>`).join('')}</ul><a class="cta3" href="${cu}"${c.url?'':''}>${c.btn} ${ic('arrow')}</a></article>`;
 return `<article class="card">${vis(b,c,k)}
  <div class="c-body"><div class="c-top"><h4>${ic(c.i)}${c.t.replace('Delivez ','')}</h4><a class="go" href="${cu}"${c.url?'':''} aria-label="Open ${c.t}">${ic('arrow')}</a></div>
   <p class="desc">${c.s}</p>
   <div class="c-actions"><a href="${cu}"${c.url?'':''}>${/track/i.test(c.t)?'Track now':b.id==='biz'?'Explore':/^Book/.test(c.btn)?'Book now':c.btn} ${ic('arrow')}</a>
    <button type="button" data-list>All ${c.links.length}</button></div></div>
  <div class="list" role="dialog" aria-label="${c.t} services"><div class="lh">${c.t.replace('Delivez ','')}<button type="button" data-listclose aria-label="Close list">${ic('chev')}</button></div>
   <ul>${c.links.map(l=>`<li><a href="${(c.lu&&c.lu[l])||(c.url?c.url+'#'+slug(l):base+'/'+slug(l))}"${(c.lu&&c.lu[l])||c.url?'':''}>${l}${ic('chev')}</a></li>`).join('')}</ul></div></article>`;
}
function panel(b,i){
 const L=LOOK[b.id];
 return `<section class="panel" data-i="${i}" style="top:${TOP+i*GAP}px;z-index:${i+1};--pg:${L.g};--pt:${L.t};--pa:${L.a};--pc:${L.c};--pbtn:${L.btn};--pbt:${L.bt}" aria-label="Delivez ${b.name}">
  <div class="p-head"><div><span class="p-count">${i+1}/${N}</span>
   <div class="p-title"><span class="p-ic">${ic(BRAND_ICON[b.id])}</span><div><h3>${wm(b)}</h3><p>${b.tag}</p></div></div></div>
   <a class="btn p-cta" href="${b.url||'#quote'}"${b.url?'':` data-hero="${b.id}"`}>${b.cta} ${ic('arrow')}</a></div>
  <div class="cw"><button type="button" class="ca prev" aria-label="Previous services" disabled>${ic('chev')}</button><div class="cards">${b.cols.map((c,k)=>card(b,c,k)).join('')}</div><button type="button" class="ca next" aria-label="More services">${ic('chev')}</button></div></section>`;
}
mega.innerHTML=`<button class="mega-close" type="button" aria-label="Close menu">${ic('down').replace(P.down,'<path d="M6 6l12 12M18 6L6 18"/>')}</button>
 <div class="rail"><div class="rt">Delivez services</div><p class="rs">Five services, one network. Scroll or pick one.</p>
  <label class="msearch">${ic('search')}<input id="msq" type="search" placeholder="Search ${TOTAL} services" aria-label="Search services" autocomplete="off"></label>
  ${BRANDS.map((b,i)=>`<button class="rb" type="button" data-go="${i}"><span class="n">${i+1}/${N}</span><span class="wm">${wm(b)}</span><small>${b.kind.charAt(0)+b.kind.slice(1).toLowerCase()}</small><span class="bar2"><i></i></span></button>`).join('')}
  <div class="rfoot"><a class="btn btn-y" href="#track">Track a shipment</a><a class="btn btn-r" href="#quote">Get a quote</a></div></div>
 <div class="stack" id="stack">${BRANDS.map(panel).join('')}<div class="stack-end"></div></div><div class="mres" id="mres" hidden></div>`;
/* card row arrows */
mega.querySelectorAll('.cw').forEach(w=>{const row=w.querySelector('.cards'),pv=w.querySelector('.prev'),nx=w.querySelector('.next');
 const upd=()=>{pv.disabled=row.scrollLeft<8;nx.disabled=row.scrollLeft+row.clientWidth>=row.scrollWidth-8;};
 row.addEventListener('scroll',upd,{passive:true});new ResizeObserver(upd).observe(row);
 pv.addEventListener('click',()=>row.scrollBy({left:-row.clientWidth*.8,behavior:'smooth'}));
 nx.addEventListener('click',()=>row.scrollBy({left:row.clientWidth*.8,behavior:'smooth'}));});
/* service search */
const msq=document.getElementById('msq'),mres=document.getElementById('mres');
const esc=t=>t.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
msq.addEventListener('input',()=>{
 const q=msq.value.trim().toLowerCase(); if(!q){mres.hidden=true;return;}
 const rx=new RegExp('('+q.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig'); let total=0;
 const groups=BRANDS.map(b=>{const hits=[];b.cols.forEach(c=>c.links.forEach(l=>{if((l+' '+c.t).toLowerCase().includes(q))hits.push([c,l]);}));total+=hits.length;
  return hits.length?`<div class="grp"><h4>${wm(b)}</h4><ul>${hits.slice(0,24).map(([c,l])=>`<li><a href="${(c.lu&&c.lu[l])||`#${b.id}/${slug(c.t)}/${slug(l)}`}"${c.lu&&c.lu[l]?'':''}><span>${esc(l).replace(rx,'<mark>$1</mark>')}<small>${c.t}</small></span>${ic('chev')}</a></li>`).join('')}</ul></div>`:'';}).join('');
 mres.innerHTML=total?`<h3>${total} services match "${esc(msq.value.trim())}"</h3>${groups}`:`<h3>No services match "${esc(msq.value.trim())}"</h3><p>Try "truck", "luggage", "pharmacy" or "storage", or <a href="#quote" style="color:var(--red);font-weight:700">ask for a custom quote</a>.</p>`;
 mres.hidden=false;
});

const stack=document.getElementById('stack'), panels=[...stack.querySelectorAll('.panel')], rails=[...mega.querySelectorAll('.rb')];
let pos=[];
function measure(){let y=0;pos=panels.map(p=>{const v=y;y+=p.offsetHeight+28;return v;});}
function stickAt(i){return Math.max(0,pos[i]-i*GAP);}
function paint(){
 const st=stack.scrollTop;
 const cov=panels.map((p,j)=>{ if(!j) return 0;
  const prevH=panels[j-1].offsetHeight, nextTop=Math.max(TOP+j*GAP,TOP+pos[j]-st), dist=nextTop-(TOP+(j-1)*GAP);
  return Math.min(1,Math.max(0,1-dist/prevH)); });
 let active=0;
 panels.forEach((p,i)=>{
  let depth=0; for(let j=i+1;j<N;j++) depth+=cov[j];
  p.style.transform=`scale(${1-0.035*depth})`;
  p.style.filter=depth>0.01?`brightness(${1-0.28*Math.min(depth,1.4)})`:'';
  if(st>=stickAt(i)-stack.clientHeight*0.45) active=i;
 });
 rails.forEach((r,i)=>{r.classList.toggle('on',i===active);
  const nxt=i<N-1?stickAt(i+1):stickAt(i)+panels[i].offsetHeight;const pr=Math.min(1,Math.max(0,(st-stickAt(i)+60)/(nxt-stickAt(i)+1)));
  r.querySelector('.bar2 i').style.width=(i<active?100:i===active?pr*100:0)+'%';});
 nav.querySelectorAll('[data-b]').forEach(n=>n.setAttribute('aria-expanded',openId?String(n.dataset.b===(openId==='all'?'all':BRANDS[active].id)):'false'));
}
let raf; stack.addEventListener('scroll',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(paint)},{passive:true});
window.addEventListener('resize',()=>{measure();paint()});
function goTo(i,smooth){stack.scrollTo({top:stickAt(i),behavior:smooth&&!matchMedia('(prefers-reduced-motion:reduce)').matches?'smooth':'auto'});}

let openId=null, hoverT;
function openMega(id){
 const wasOpen=!!openId; openId=id;
 if(!wasOpen){mega.classList.add('open');scrim.classList.add('on');document.body.style.overflow='hidden';measure();}
 const i=id==='all'?0:BRANDS.findIndex(b=>b.id===id);
 goTo(i,wasOpen); paint();
}
function closeMega(){
 if(typeof msq!=='undefined'){msq.value='';mres.hidden=true;}
 mega.classList.remove('open');scrim.classList.remove('on');document.body.style.overflow='';openId=null;
 mega.querySelectorAll('.card.show').forEach(c=>c.classList.remove('show'));
 nav.querySelectorAll('[data-b]').forEach(n=>n.setAttribute('aria-expanded','false'));
}
nav.querySelectorAll('[data-b]').forEach(btn=>{
 btn.addEventListener('mouseenter',()=>{clearTimeout(hoverT);hoverT=setTimeout(()=>openMega(btn.dataset.b),openId?60:180)});
 btn.addEventListener('mouseleave',()=>clearTimeout(hoverT));
 btn.addEventListener('click',()=>{clearTimeout(hoverT);(openId&&btn.getAttribute('aria-expanded')==='true')?closeMega():openMega(btn.dataset.b)});
});
rails.forEach(r=>r.addEventListener('click',()=>goTo(+r.dataset.go,true)));
mega.querySelector('.mega-close').addEventListener('click',closeMega);
scrim.addEventListener('click',closeMega);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMega();closeDrawer();}});
document.addEventListener('click',e=>{
 const l=e.target.closest('[data-list]'); if(l){l.closest('.card').classList.add('show');return;}
 const lc=e.target.closest('[data-listclose]'); if(lc){lc.closest('.card').classList.remove('show');return;}
 const h=e.target.closest('[data-hero]'); if(h){setHero(h.dataset.hero);closeMega();closeDrawer();return;}
 const a=e.target.closest('.mega a[href^="#"]'); if(a) closeMega();
});

/* ============ Mobile drawer ============ */
const drawer=document.getElementById('drawer'), burger=document.getElementById('burger');
document.getElementById('drawerBody').innerHTML=BRANDS.map(b=>`
 <div class="acc"><button aria-expanded="false"><span><span class="wm">${wm(b)}</span><small>${b.tag}</small></span>${ic('chev')}</button>
 <div class="acc-panel">${b.cols.map(c=>`<details><summary><span class="col-ic ${c.red?'red':''}">${ic(c.i)}</span>${c.t}</summary>
   <ul>${c.links.map(l=>`<li><a href="${(c.lu&&c.lu[l])||`#${b.id}/${slug(c.t)}/${slug(l)}`}"${c.lu&&c.lu[l]?'':''}>${l}</a></li>`).join('')}</ul></details>`).join('')}
   <a class="btn btn-y" style="width:100%" href="#quote" data-hero="${b.id}">${b.cta}</a></div></div>`).join('');
document.querySelectorAll('.acc>button').forEach(btn=>btn.addEventListener('click',()=>{
 const on=btn.getAttribute('aria-expanded')!=='true';btn.setAttribute('aria-expanded',on);btn.nextElementSibling.classList.toggle('open',on);}));
function openDrawer(){drawer.classList.add('open');scrim.classList.add('on');burger.setAttribute('aria-expanded','true')}
function closeDrawer(){drawer.classList.remove('open');if(!openId)scrim.classList.remove('on');burger.setAttribute('aria-expanded','false')}
burger.addEventListener('click',openDrawer);
document.getElementById('drawerClose').addEventListener('click',closeDrawer);
scrim.addEventListener('click',()=>{if(!openId)closeDrawer()});
drawer.addEventListener('click',e=>{if(e.target.closest('.acc-panel a'))closeDrawer()});

/* ============ Brand cards, why, footer ============ */
function openBrand(id){
 if(window.matchMedia('(max-width:1023px)').matches){openDrawer();const i=BRANDS.findIndex(x=>x.id===id);const a=document.querySelectorAll('.acc>button')[i];if(a.getAttribute('aria-expanded')!=='true')a.click();}
 else{window.scrollTo({top:0,behavior:reduce?'auto':'smooth'});openMega(id);}
}
document.getElementById('fgrid').innerHTML=`<div><div class="logo dz-logo"><svg class="dz-logo-svg" xmlns="http://www.w3.org/2000/svg" viewBox="532 708 2983 801" role="img" aria-label="Delivez">
<title>Delivez</title>
<path d="M552.0,856.0 Q552.0,820.0 580.4,842.1 L899.6,1089.9 Q928.0,1112.0 899.7,1134.3 L580.3,1385.7 Q552.0,1408.0 552.0,1372.0 Z" fill="#E8130F"/><path d="M720.0,752.0 Q720.0,712.0 750.7,737.6 L1169.3,1086.4 Q1200.0,1112.0 1169.0,1137.3 L751.0,1478.7 Q720.0,1504.0 720.0,1464.0 Z" fill="#FFD400" fill-opacity="0.82"/><path d="M952.0,792.0 Q952.0,752.0 984.7,775.0 L1431.3,1089.0 Q1464.0,1112.0 1431.8,1135.7 L984.2,1464.3 Q952.0,1488.0 952.0,1448.0 Z" fill="#111111"/>
<g transform="translate(1592.0,1248.0)" fill="#111111"><path d="M28.1 0.0V-280.0H160.5Q206.8 -280.0 242.0 -262.8Q277.1 -245.6 296.9 -214.3Q316.6 -183.1 316.6 -140.0Q316.6 -97.1 296.9 -65.7Q277.1 -34.3 242.0 -17.1Q206.8 0.0 160.5 0.0ZM107.3 -63.0H157.0Q181.1 -63.0 198.9 -72.2Q216.8 -81.3 226.8 -98.7Q236.7 -116.0 236.7 -140.0Q236.7 -164.3 226.8 -181.4Q216.8 -198.6 198.9 -207.7Q181.1 -216.9 157.0 -216.9H107.3Z"/><path d="M372.5 0.0V-280.0H591.8V-218.6H450.6V-61.3H597.1V0.0ZM445.1 -112.5V-171.5H575.1V-112.5Z"/><path d="M655.3 0.0V-280.0H734.5V-62.7H868.0V0.0Z"/><path d="M913.3 0.0V-280.0H992.5V0.0Z"/><path d="M1148.9 0.0 1029.1 -280.0H1114.6L1215.6 -37.6H1165.1L1268.4 -280.0H1346.6L1226.9 0.0Z"/><path d="M1383.3 0.0V-280.0H1602.6V-218.6H1461.4V-61.3H1607.9V0.0ZM1455.9 -112.5V-171.5H1585.9V-112.5Z"/><path d="M1652.0 0.0V-49.6L1816.9 -245.3L1826.5 -217.2H1655.6V-280.0H1896.7V-230.3L1731.9 -34.6L1722.2 -62.7H1902.7V0.0Z"/></g></svg></div>
 <p style="max-width:34ch;margin-top:14px">Logistics and delivery for businesses and people across India.</p><div class="fz-soc"><a href="https://www.facebook.com/delivez" target="_blank" rel="noopener" aria-label="Delivez on Facebook" class="fz-s"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 8h2.5V4.5H14c-2.5 0-4 1.6-4 4V11H8v3.4h2V21h3.5v-6.6h2.6l.4-3.4h-3V8.8c0-.5.3-.8.5-.8z"/></svg></a><a href="https://x.com/delivez" target="_blank" rel="noopener" aria-label="Delivez on X" class="fz-s"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h4.2l4 5.6L16.8 4H20l-6.3 7.2L20.5 20h-4.2l-4.4-6.1L6.5 20H3.3l6.8-7.8z"/></svg></a><a href="https://www.instagram.com/delivez" target="_blank" rel="noopener" aria-label="Delivez on Instagram" class="fz-s"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17" cy="7" r="1.2"/></svg></a><a href="https://www.youtube.com/@delivez" target="_blank" rel="noopener" aria-label="Delivez on YouTube" class="fz-s"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 8.2c-.2-1.4-1.2-2.4-2.6-2.5C16.6 5.5 14.3 5.4 12 5.4s-4.6.1-6.4.3C4.2 5.8 3.2 6.8 3 8.2 2.8 9.4 2.8 10.7 2.8 12s0 2.6.2 3.8c.2 1.4 1.2 2.4 2.6 2.5 1.8.2 4.1.3 6.4.3s4.6-.1 6.4-.3c1.4-.1 2.4-1.1 2.6-2.5.2-1.2.2-2.5.2-3.8s0-2.6-.2-3.8zM10 15.2V8.8l5.4 3.2z"/></svg></a><a href="https://www.linkedin.com/company/delivez" target="_blank" rel="noopener" aria-label="Delivez on LinkedIn" class="fz-s"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9h3v11H5zM6.5 4a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM10 9h2.9v1.5c.4-.8 1.5-1.7 3.1-1.7 3.2 0 3.8 2.1 3.8 4.8V20h-3v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V20H10z"/></svg></a></div><h5 class="fz-h">Reach us at</h5><p class="fz-ad"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg><span><b>Registered Office</b>Delivez India Private Limited<br>615, 8th Main, HBR Layout<br>Bengaluru, Karnataka 560043</span></p><h5 class="fz-h">Download the app</h5><div class="fz-apps"><a href="/apps/" class="fz-app"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3.5v17l9.5-8.5zM14.6 13l2.6 2.4-10.8 6.2zM14.6 11 6.4 2.4l10.8 6.2zM18.4 9.4 21 11c.7.4.7 1.6 0 2l-2.6 1.6-3-2.6z"/></svg><span><small>GET IT ON</small>Google Play</span></a><a href="/apps/" class="fz-app"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.9-3-.9C6.9 7.3 5 8.6 5 11.4c0 3.6 2.6 8.6 4.6 8.6.9 0 1.6-.7 2.8-.7s1.7.7 2.8.7c2 0 3.6-4.4 3.7-4.5-.1 0-2.5-1-2.5-2.9zM14.2 5.6c.6-.8 1.1-1.8 1-2.9-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2-.5 2.7-1.3z"/></svg><span><small>Download on the</small>App Store</span></a></div></div>`
 +BRANDS.map(b=>`<div><h4>${wm(b)}</h4><ul>${b.cols.slice(0,6).map(c=>`<li><a href="#${b.id}/${slug(c.t)}">${c.t}</a></li>`).join('')}</ul></div>`).join('');
