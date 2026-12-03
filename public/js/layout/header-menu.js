(function(){
/* Dynamic header menu (home page trial): brand rail, live search, hover preview, animated transitions. */
const nav=document.getElementById('mainNav'),header=document.querySelector('header');if(!nav||!header||typeof BRANDS==='undefined')return;
const E=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const cu=(b,c)=>c.url?c.url+(c.hash?'#'+c.hash:''):'#'+b.id+'/'+slug(c.t);
const tgt=u=>/^https?:/.test(u)?' target="_blank" rel="noopener"':'';
const cols=b=>b.cols.filter(c=>!c.feat&&!(b.id==='golocal'&&/^Delivez Now$/i.test(c.t)));
const linkOf=(b,c,l)=>(c.lu&&c.lu[l])||(c.url?c.url+'#'+slug(l):'#'+b.id+'/'+slug(c.t)+'/'+slug(l));
const count=b=>b.cols.reduce((a,c)=>a+c.links.length,0);
const TOTAL=BRANDS.reduce((a,b)=>a+count(b),0);
const BI={biz:'truck',one:'box',golocal:'store',now:'bolt',move:'home'};
const KIND={biz:'Business logistics',one:'Personal delivery',golocal:'Food, grocery, pharmacy',now:'Bikes & trucks',move:'Moving'};
/* ---------- build shell ---------- */
const menu=document.createElement('div');menu.className='smenu';menu.id='smenu';menu.setAttribute('role','region');menu.setAttribute('aria-label','Services menu');
menu.innerHTML=`<div class="sm-in"><div class="sm-rail" role="tablist" aria-orientation="vertical" aria-label="Brands"><span class="sm-ri" aria-hidden="true"></span>
 <button class="sm-rb" role="tab" data-id="all" aria-selected="true"><span class="n">${ic('search')}</span><span class="wm">All services</span><small>${TOTAL} services · 5 brands</small></button>
 ${BRANDS.map(b=>`<button class="sm-rb" role="tab" data-id="${b.id}" aria-selected="false"><span class="n">${ic(BI[b.id]||'box')}</span><span class="wm">${wm(b)}</span><small>${E(KIND[b.id]||b.kind||'')}</small></button>`).join('')}
 <div class="sm-rfoot"><a class="y" href="#track">Track a shipment</a><a class="r" href="#quote">Get a quote</a></div></div>
 <div class="sm-main"><div class="sm-top"><label class="sm-q">${ic('search')}<input type="search" id="smq" placeholder="Search ${TOTAL} services: truck, pharmacy, luggage…" autocomplete="off" aria-label="Search services"><kbd>/</kbd></label><span class="sm-crumb" id="smCrumb">All services</span></div><div class="sm-view" id="smView" aria-live="polite"></div>
 <div class="sm-tick"><span class="sm-live">Live network</span><span><b>${TOTAL}</b> services</span><span><b>5</b> brands</span><span><b>25,000+</b> PIN codes</span><span>Same-day cut-off <b>4 PM</b></span></div></div>
 <aside class="sm-prev" id="smPrev" aria-live="polite"></aside></div>`;
header.appendChild(menu);
const view=menu.querySelector('#smView'),prev=menu.querySelector('#smPrev'),crumb=menu.querySelector('#smCrumb'),q=menu.querySelector('#smq'),rbs=[...menu.querySelectorAll('.sm-rb')],ri=menu.querySelector('.sm-ri');
/* ---------- views ---------- */
const item=(b,c,k,extra)=>{const u=cu(b,c);return `<a class="sm-it" href="${u}"${tgt(u)} data-b="${b.id}" data-c="${E(c.t)}" style="--d:${Math.min(k,14)*28}ms"><span class="sm-ic">${ic(c.i)}</span><span><b>${E(c.t)}${c.links.length>1?`<em>${c.links.length}</em>`:''}</b><small>${extra||E(c.s||'')}</small></span><span class="sm-go">${ic('arrow')}</span></a>`;};
function vAll(){const pop=[];BRANDS.forEach(b=>cols(b).slice(0,2).forEach(c=>pop.push([b,c])));
 return `<div class="sm-tiles">${BRANDS.map((b,k)=>`<button type="button" class="sm-tile" data-pick="${b.id}" style="--d:${k*40}ms"><span class="wm">${wm(b)}</span><small>${E(b.tag)}</small><i>${count(b)} services</i></button>`).join('')}<button type="button" class="sm-tile" data-sec="0" style="--d:200ms;background:#111;color:#fff;border-color:#111"><span class="wm" style="color:#FFCC00">See everything</span><small style="color:#CFCFCB">All ${TOTAL} services in one place on this page.</small><i style="color:#fff">Open the services section</i></button></div>
 <div class="sm-grid" style="margin-top:14px"><div class="sm-lab">Most booked across Delivez</div>${pop.slice(0,10).map(([b,c],k)=>item(b,c,k,`${E(c.s||'')} · <span style="font-weight:700;color:#111">Delivez ${E(b.name)}</span>`)).join('')}</div>`;}
function vBrand(b){const cs=cols(b);return `<div class="sm-grid"><div class="sm-lab">${E(b.tag)}</div>${cs.map((c,k)=>item(b,c,k)).join('')}</div>`;}
function vSearch(t){const s=t.trim().toLowerCase();if(!s)return null;const rx=new RegExp('('+s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+')','ig');let n=0;
 const groups=BRANDS.map(b=>{const hits=[];b.cols.forEach(c=>{if(c.feat)return;c.links.forEach(l=>{if((l+' '+c.t).toLowerCase().includes(s))hits.push([c,l]);});});n+=hits.length;
  return hits.length?`<div class="sm-lab">Delivez ${E(b.name)} · ${hits.length}</div>${hits.slice(0,8).map(([c,l],k)=>{const u=linkOf(b,c,l);return `<a class="sm-it" href="${u}"${tgt(u)} data-b="${b.id}" data-c="${E(c.t)}" style="--d:${k*22}ms"><span class="sm-ic">${ic(c.i)}</span><span><b>${E(l).replace(rx,'<mark>$1</mark>')}</b><small>${E(c.t)}</small></span><span class="sm-go">${ic('arrow')}</span></a>`;}).join('')}`:'';}).join('');
 return {n,html:n?`<div class="sm-res sm-grid">${groups}</div>`:`<div class="sm-none">No services match “${E(t.trim())}”. Try “truck”, “luggage”, “pharmacy” or “storage”, or <a href="#quote" style="color:var(--red,#D40511);font-weight:800">ask for a custom quote</a>.</div>`};}
/* ---------- preview panel ---------- */
function pDefault(id){if(id==='all')return `<div class="sm-pc"><div class="sm-art"><span class="big">${ic('search')}</span><span class="cnt">${TOTAL} services</span></div><h4>One network for everything you move.</h4><p>Hover a service to preview it, pick a brand on the left, or press <b>/</b> to search.</p><div class="sm-pk">Quick links</div><div class="sm-pl">${[['Track a shipment','#track'],['Pricing','#pricing'],['Find the right service','#finder'],['Industries we serve','#industries'],['Why Delivez','#why']].map(x=>`<a href="${x[1]}">${x[0]}${ic('chev')}</a>`).join('')}</div></div>`;
 const b=BRANDS.find(x=>x.id===id),cs=cols(b),seen=new Set(),pop=[];[0,1].forEach(k=>cs.forEach(c=>{const l=c.links[k];if(pop.length<5&&l&&!seen.has(l)){seen.add(l);pop.push([l,linkOf(b,c,l)]);}}));const cta=b.url||'#quote';
 return `<div class="sm-pc"><div class="sm-art"><span class="big">${ic(BI[b.id]||'box')}</span><span class="cnt">${count(b)} services</span></div><h4><span class="wm">${wm(b)}</span></h4><p>${E(b.tag)}</p><div class="sm-pk">Popular</div><div class="sm-pl">${pop.map(p=>`<a href="${p[1]}"${tgt(p[1])}>${E(p[0])}${ic('chev')}</a>`).join('')}</div><a class="sm-pbtn" href="${cta}"${tgt(cta)}${b.url?'':` data-hero="${b.id}"`}>${E(b.cta)} ${ic('arrow')}</a></div>`;}
function pItem(b,c){const u=cu(b,c);return `<div class="sm-pc"><div class="sm-art"><span class="big">${ic(c.i)}</span><span class="cnt">Delivez ${E(b.name)} · ${c.links.length} services</span></div><h4>${E(c.t)}</h4><p>${E(c.s||'')}</p><div class="sm-pk">Inside</div><div class="sm-pl">${c.links.slice(0,5).map(l=>{const h=linkOf(b,c,l);return `<a href="${h}"${tgt(h)}>${E(l)}${ic('chev')}</a>`;}).join('')}</div><a class="sm-pbtn" href="${u}"${tgt(u)}>Explore ${E(c.t)} ${ic('arrow')}</a></div>`;}
/* ---------- state ---------- */
let cur=null,isOpen=false,tIn=null,tOut=null,tPrev=null;
function moveRail(){const a=rbs.find(r=>r.getAttribute('aria-selected')==='true');if(!a)return;ri.style.height=a.offsetHeight+'px';ri.style.transform=`translateY(${a.offsetTop}px)`;}
function show(id,force){if(cur===id&&!force)return;cur=id;rbs.forEach(r=>r.setAttribute('aria-selected',String(r.dataset.id===id)));moveRail();
 const b=BRANDS.find(x=>x.id===id);crumb.textContent=id==='all'?'All services':'Delivez '+b.name+' · '+count(b)+' services';
 view.classList.remove('swap');void view.offsetWidth;view.innerHTML=id==='all'?vAll():vBrand(b);view.classList.add('swap');view.scrollTop=0;prev.innerHTML=pDefault(id);
 nav.querySelectorAll('[data-b]').forEach(n=>n.setAttribute('aria-expanded',String(isOpen&&n.dataset.b===id)));hl(nav.querySelector(`[data-b="${id}"]`));}
function setHdr(){document.documentElement.style.setProperty('--svx-hdr',Math.round(header.getBoundingClientRect().height)+'px');}
function open(id){clearTimeout(tOut);setHdr();if(!isOpen){isOpen=true;menu.classList.add('open');}if(q.value){q.value='';}show(id,true);}
function close(){clearTimeout(tIn);isOpen=false;menu.classList.remove('open');nav.querySelectorAll('[data-b]').forEach(n=>n.setAttribute('aria-expanded','false'));hl(null);}
/* header underline that slides between buttons */
const line=document.createElement('span');line.className='sm-hl';nav.appendChild(line);
function hl(btn){if(!btn){line.style.opacity='0';return;}const nr=nav.getBoundingClientRect(),br=btn.getBoundingClientRect();line.style.width=br.width+'px';line.style.transform=`translateX(${br.left-nr.left}px)`;line.style.opacity='1';}
const desk=()=>matchMedia('(min-width:1024px)').matches;
nav.querySelectorAll('[data-b]').forEach(btn=>{btn.setAttribute('aria-controls','smenu');btn.setAttribute('aria-haspopup','true');
 btn.addEventListener('mouseenter',()=>{if(!desk())return;clearTimeout(tOut);clearTimeout(tIn);hl(btn);tIn=setTimeout(()=>{isOpen?show(btn.dataset.b):open(btn.dataset.b);},isOpen?60:150);});
 btn.addEventListener('mouseleave',()=>{clearTimeout(tIn);tOut=setTimeout(close,240);});
 btn.addEventListener('click',e=>{e.preventDefault();if(isOpen&&cur===btn.dataset.b)close();else open(btn.dataset.b);});
 btn.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();open(btn.dataset.b);setTimeout(()=>{const f=view.querySelector('a,button');f&&f.focus();},40);}});});
menu.addEventListener('mouseenter',()=>clearTimeout(tOut));
menu.addEventListener('mouseleave',()=>{tOut=setTimeout(close,260);});
/* rail: hover or focus switches brand */
rbs.forEach(r=>{let t;r.addEventListener('mouseenter',()=>{clearTimeout(t);t=setTimeout(()=>{q.value='';show(r.dataset.id);},70);});r.addEventListener('mouseleave',()=>clearTimeout(t));r.addEventListener('click',()=>{q.value='';show(r.dataset.id);});r.addEventListener('focus',()=>{q.value='';show(r.dataset.id);});});
/* hover preview */
view.addEventListener('mouseover',e=>{const it=e.target.closest('.sm-it');if(!it)return;view.querySelectorAll('.sm-it.hot').forEach(x=>x!==it&&x.classList.remove('hot'));it.classList.add('hot');clearTimeout(tPrev);tPrev=setTimeout(()=>{const b=BRANDS.find(x=>x.id===it.dataset.b);const c=b&&b.cols.find(x=>x.t===it.dataset.c);if(c)prev.innerHTML=pItem(b,c);},90);});
view.addEventListener('focusin',e=>{const it=e.target.closest('.sm-it');if(!it)return;const b=BRANDS.find(x=>x.id===it.dataset.b);const c=b&&b.cols.find(x=>x.t===it.dataset.c);if(c)prev.innerHTML=pItem(b,c);});
view.addEventListener('mouseleave',()=>{clearTimeout(tPrev);});
/* search */
q.addEventListener('input',()=>{const r=vSearch(q.value);if(!r){show(cur||'all',true);return;}crumb.textContent=r.n+' results';view.classList.remove('swap');void view.offsetWidth;view.innerHTML=r.html;view.classList.add('swap');prev.innerHTML=pDefault('all');});
/* clicks */
menu.addEventListener('click',e=>{const p=e.target.closest('[data-pick]');if(p){show(p.dataset.pick);return;}const s=e.target.closest('[data-sec]');if(s){close();if(window.openMega)window.openMega('all');return;}if(e.target.closest('[data-hero]')){close();return;}if(e.target.closest('a'))close();});
/* keyboard: arrows move through items, / focuses search, Esc closes */
menu.addEventListener('keydown',e=>{const its=[...view.querySelectorAll('.sm-it,.sm-tile')];const i=its.indexOf(document.activeElement);
 if((e.key==='ArrowDown'||e.key==='ArrowRight')&&i>-1){e.preventDefault();(its[i+1]||its[0]).focus();}
 if((e.key==='ArrowUp'||e.key==='ArrowLeft')&&i>-1){e.preventDefault();(its[i-1]||its[its.length-1]).focus();}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen){const b=nav.querySelector(`[data-b="${cur}"]`);close();b&&b.focus();}
 if(e.key==='/'&&isOpen&&document.activeElement!==q){e.preventDefault();q.focus();}});
document.addEventListener('click',e=>{if(isOpen&&!e.target.closest('#smenu,#mainNav'))close();});
addEventListener('scroll',()=>{if(isOpen&&!menu.matches(':hover')&&document.activeElement!==q)close();},{passive:true});
addEventListener('resize',()=>{if(!desk())close();else if(isOpen){setHdr();moveRail();}});
})();
