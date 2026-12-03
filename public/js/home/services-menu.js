(function(){
/* Home only: render the services menu as a page section. To revert, delete this script and #svx-css. */
const mega=document.getElementById('mega'),stack=document.getElementById('stack');if(!mega||!stack||typeof BRANDS==='undefined')return;
const R=matchMedia('(prefers-reduced-motion:reduce)').matches;
const old=document.getElementById('services');
const total=BRANDS.reduce((a,b)=>a+b.cols.reduce((x,c)=>x+c.links.length,0),0);
const sec=document.createElement('section');sec.className='svx';sec.id='services';sec.setAttribute('aria-label','All Delivez services');
sec.innerHTML=`<div class="svx-w"><div class="svx-h"><div><span class="svx-tag">All Delivez services</span><h2>Five services. <span>One network.</span></h2><p>Every Delivez service in one place. Pick a brand on the left, search for what you need, or scroll and the brands stack as you go.</p></div><div class="svx-k"><div><b>5</b>brands</div><div><b>${total}</b>services</div></div></div><div class="svx-g"></div></div>`;
if(old){old.id='services-cards';old.style.display='none';old.parentNode.insertBefore(sec,old);}else{document.querySelector('main').appendChild(sec);}
const g=sec.querySelector('.svx-g');const rail=mega.querySelector('.rail'),mres=document.getElementById('mres');
g.append(rail,stack);if(mres)g.append(mres);
mega.style.display='none';mega.setAttribute('aria-hidden','true');
const panels=[...stack.querySelectorAll('.panel')],rails=[...rail.querySelectorAll('.rb')],GAPX=18;
const hdr=()=>{const hd=document.querySelector('header');return hd?Math.round(hd.getBoundingClientRect().height):(parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--hdr'))||72);};
const T=i=>hdr()+16+i*GAPX;
const desk=()=>matchMedia('(min-width:1024px)').matches;
function place(){sec.style.setProperty('--svx-top',(hdr()+16)+'px');panels.forEach((p,i)=>{p.style.top=desk()?T(i)+'px':'auto';});}
let pos=[];function measure(){let y=0;pos=panels.map(p=>{const v=y;y+=p.offsetHeight+26;return v;});}
const stackTop=()=>stack.getBoundingClientRect().top+scrollY;
function target(i){return Math.max(0,stackTop()+pos[i]-(desk()?T(i):hdr()+90));}
function paint(){if(!pos.length)measure();const sy=scrollY,st0=stackTop();let active=0;
 const cov=panels.map((p,j)=>{if(!j||!desk())return 0;const prevH=panels[j-1].offsetHeight;const top=Math.max(T(j),st0+pos[j]-sy);const dist=top-T(j-1);return Math.min(1,Math.max(0,1-dist/prevH));});
 panels.forEach((p,i)=>{if(desk()){let d=0;for(let j=i+1;j<panels.length;j++)d+=cov[j];p.style.transform=`scale(${1-0.035*d})`;p.style.filter=d>0.01?`brightness(${1-0.28*Math.min(d,1.4)})`:'';}else{p.style.transform='';p.style.filter='';}
  if(sy>=target(i)-innerHeight*0.45)active=i;});
 rails.forEach((r,i)=>{r.classList.toggle('on',i===active);const a=target(i),b=i<panels.length-1?target(i+1):a+panels[i].offsetHeight;const pr=Math.min(1,Math.max(0,(sy-a+60)/(b-a+1)));const bar=r.querySelector('.bar2 i');if(bar)bar.style.width=(i<active?100:i===active?pr*100:0)+'%';});}
function go(i,smooth){measure();scrollTo({top:target(i),behavior:smooth&&!R?'smooth':'auto'});}
/* rail buttons: replace the old listeners (they scrolled the hidden menu) */
rails.forEach((r,i)=>{const c=r.cloneNode(true);r.replaceWith(c);rails[i]=c;c.addEventListener('click',()=>go(+c.dataset.go,true));});
/* header buttons scroll to the brand instead of opening the overlay */
const nav=document.getElementById('mainNav');
if(nav)nav.querySelectorAll('[data-b]').forEach(btn=>{const c=btn.cloneNode(true);btn.replaceWith(c);c.setAttribute('aria-expanded','false');});
window.openMega=function(id){const i=id==='all'?0:BRANDS.findIndex(b=>b.id===id);go(Math.max(0,i),true);};
window.closeMega=function(){const q=document.getElementById('msq');if(q&&mres){q.value='';mres.hidden=true;}};
let raf;addEventListener('scroll',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(paint);},{passive:true});
addEventListener('resize',()=>{setTimeout(()=>{place();measure();paint();},60);});
function posRes(){if(!mres||mres.hidden)return;const r=stack.getBoundingClientRect(),top=hdr()+16;mres.style.top=top+'px';mres.style.left=Math.max(12,r.left)+'px';mres.style.width=Math.min(r.width,innerWidth-24)+'px';mres.style.maxHeight=(innerHeight-top-16)+'px';}
const q=document.getElementById('msq');if(q){q.addEventListener('input',()=>setTimeout(posRes,0));q.addEventListener('focus',()=>{const r=sec.getBoundingClientRect();if(r.top>innerHeight*.5||r.bottom<200)go(0,true);});}
addEventListener('scroll',()=>{if(mres&&!mres.hidden){const r=sec.getBoundingClientRect();if(r.bottom<hdr()+120||r.top>innerHeight)mres.hidden=true;else posRes();}},{passive:true});
addEventListener('resize',posRes);
document.addEventListener('click',e=>{if(mres&&!mres.hidden&&!e.target.closest('#mres,.msearch'))mres.hidden=true;});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mres){mres.hidden=true;}});
place();measure();paint();setTimeout(()=>{measure();paint();},400);
})();
