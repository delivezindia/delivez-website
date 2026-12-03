(function(){
var $=function(i){return document.getElementById(i);};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
/* rotating word */
var W=['business','parcels','groceries','freight','home'],wi=0,rot=$('hxRot');
if(!reduce)setInterval(function(){rot.className='hx-rot out';setTimeout(function(){wi=(wi+1)%W.length;rot.textContent=W[wi];rot.className='hx-rot in';},320);},2600);
/* intent tabs */
var tabs=[].slice.call(document.querySelectorAll('#hxInt button')),panes=[].slice.call(document.querySelectorAll('.hx-qa .p'));
var NOTES={ship:'OneRate™ all-inclusive prices. Shipping-only from ₹55 flat pan-India.',now:'Typical times vary by area and demand.',go:'You see the fare upfront before you confirm. No surge surprises.',biz:'A Delivez expert reviews your volumes and sends a plan within 24 hours.',move:'Vehicle and crew are a starting estimate. A free survey fixes the price.'};
tabs.forEach(function(b){b.onclick=function(){tabs.forEach(function(x){x.classList.toggle('on',x===b);});panes.forEach(function(p){p.classList.toggle('on',p.dataset.p===b.dataset.p);});$('hxNote').textContent=NOTES[b.dataset.p];};});
/* ship */
var R2=[139,159,199,249],RN=[169,189,229,279],RS=[199,219,269,329];
function ship(){var w=+$('sW').value,f=$('sF').value,t=$('sT').value,same=f.slice(0,3)===t.slice(0,3)&&f.length===6&&t.length===6;
 $('sP').textContent='₹'+R2[w];$('sE').textContent=(same?'Same city · ':'')+'2-day delivery · OneRate™, all-inclusive';
 $('sOpt').innerHTML='<span style="font-size:13px;color:var(--muted)">Faster:</span> <span class="hx-chips" style="display:inline-flex"><a href="/speedrate/">Next-day ₹'+RN[w]+'</a>'+(same?'<a href="/speedrate/">Same-day ₹'+RS[w]+'</a>':'')+'</span>';}
['sF','sT','sW'].forEach(function(i){$(i).addEventListener('input',ship);$(i).addEventListener('change',ship);});ship();
/* now */
[].forEach.call(document.querySelectorAll('#nC button'),function(b,_,all){b.onclick=function(){[].forEach.call(document.querySelectorAll('#nC button'),function(x){x.classList.toggle('on',x===b);});$('nT').textContent=b.dataset.t;$('nGo').href=b.dataset.u;};});
/* go */
var GV=[['Bike','Documents, parcels and food. Upfront fare before you book.'],['3-Wheeler','Cartons and small loads across the city.'],['Pickup 8 ft','Furniture, appliances and stock runs.'],['14 ft truck','Shop restocks and full room loads.'],['20 ft truck','Bulk stock and intercity loads.']];
$('gV').onchange=function(){var v=GV[+this.value];$('gB').textContent=v[0];$('gS').textContent=v[1];};
/* biz */
function biz(){var on=[].filter.call(document.querySelectorAll('#bC button'),function(b){return b.classList.contains('on');});$('bN').textContent=on.length+' service'+(on.length===1?'':'s');$('bL').textContent=on.length?on.map(function(b){return b.textContent;}).join(' · '):'Pick everything you need. One plan, one account manager.';}
[].forEach.call(document.querySelectorAll('#bC button'),function(b){b.onclick=function(){b.classList.toggle('on');biz();};});
/* move */
var MS=[['Pickup 8 ft','2 people'],['14 ft truck','2 people'],['17 ft truck','3 people'],['19 ft truck','4 people'],['20 ft truck','5 people']];
function mv(){var s=MS[+$('mS').value],same=$('mF').value===$('mT').value;$('mR').textContent=s[0]+' · '+s[1];$('mE').textContent=(same?'Within the city':'City to city')+' · packing, transit cover and unpacking';}
['mF','mT','mS'].forEach(function(i){$(i).onchange=mv;});mv();
/* map */
var C=[['Delhi NCR',226,190],['Jaipur',202,222],['Lucknow',289,224],['Ahmedabad',148,295],['Kolkata',414,303],['Guwahati',471,237],['Mumbai',153,366,-10,-8,'end'],['Pune',169,376,10,18],['Hyderabad',247,396],['Bengaluru',232,473,-10,18,'end'],['Chennai',277,471],['Kochi',210,525]];
var E=[[0,1],[0,2],[1,3],[3,6],[6,7],[7,8],[8,9],[9,10],[9,11],[8,10],[2,4],[4,5],[0,3],[8,2],[6,9],[10,4]];
var svg='<image href="img/v6/india-relief.webp" x="68.8" y="15" width="502.4" height="570" preserveAspectRatio="xMidYMid meet"/><defs><radialGradient id="hxg"><stop offset="0" stop-color="#FFD400" stop-opacity=".9"/><stop offset="1" stop-color="#FFD400" stop-opacity="0"/></radialGradient></defs>';
E.forEach(function(e,i){var a=C[e[0]],b=C[e[1]];var d='M'+a[1]+' '+a[2]+' Q'+((a[1]+b[1])/2+18)+' '+((a[2]+b[2])/2-18)+' '+b[1]+' '+b[2];svg+='<path id="hxe'+i+'" d="'+d+'" fill="none" stroke="#FFD400" stroke-opacity=".9" stroke-width="2" stroke-dasharray="5 5"/>';if(!reduce)svg+='<circle r="4" fill="#FFD400"><animateMotion dur="'+(3+i%4)+'s" repeatCount="indefinite" begin="'+(i*.4)+'s"><mpath href="#hxe'+i+'"/></animateMotion></circle>';});
C.forEach(function(c,i){var big=i===0||i===6||i===9||i===10||i===4;svg+='<circle cx="'+c[1]+'" cy="'+c[2]+'" r="'+(big?22:15)+'" fill="url(#hxg)" opacity=".5"><animate attributeName="r" values="'+(big?16:10)+';'+(big?26:18)+';'+(big?16:10)+'" dur="2.4s" begin="'+(i*.2)+'s" repeatCount="indefinite"/></circle><circle cx="'+c[1]+'" cy="'+c[2]+'" r="'+(big?7:5)+'" fill="'+(big?'#E8130F':'#FFD400')+'" stroke="#0D0D0D" stroke-width="2"/><text x="'+(c[1]+(c[3]||10))+'" y="'+(c[2]+(c[4]||-10))+'" text-anchor="'+(c[5]||'start')+'" fill="#F2F2EE" font-size="13" font-weight="700" font-family="Barlow,Arial,sans-serif" paint-order="stroke" stroke="#111" stroke-width="3">'+c[0]+'</text>';});
$('hxMap').innerHTML=svg;
var RT=[['Bengaluru → Mumbai','DVZ 4821'],['Delhi NCR → Jaipur','DVZ 7730'],['Chennai → Hyderabad','DVZ 2219'],['Pune → Ahmedabad','DVZ 9054'],['Kolkata → Guwahati','DVZ 6612']],ri=0,pp=10;
var PD=['OTP + photo · Chennai','Signature · Mumbai','OTP · Hyderabad','Photo · Pune','OTP + photo · Delhi NCR'];
function fl(){pp+=18;if(pp>100){pp=8;ri=(ri+1)%RT.length;$('flId').textContent=RT[ri][1]+' · On the way';$('flR').textContent=RT[ri][0];$('flPod').textContent=PD[ri]+' · just now';}$('flP').style.width=pp+'%';}
fl();if(!reduce)setInterval(fl,1400);
/* track */
var TS=['Booked','Picked up','At hub','Out for delivery','Delivered'];
$('hxTF').addEventListener('submit',function(){var v=$('hxTI').value.trim();if(!v){$('hxTI').focus();return;}var h=0;for(var i=0;i<v.length;i++)h=(h*31+v.charCodeAt(i))%997;var cur=h%5;
 $('hxTL').innerHTML=TS.map(function(s,i){return '<div class="'+(i<cur?'d':i===cur?'c':'')+'">'+(i<cur?'✓ ':'')+s+'</div>';}).join('')+'<div style="grid-column:1/-1;border:0;color:#9A9A95;font-size:12px;padding:0">Demo preview for '+v.replace(/[<>&"]/g,'')+'. <a href="/go/track/trip/" style="color:#FFD400;font-weight:800">Open full tracking →</a></div>';$('hxTL').classList.add('on');});
/* finder */
var F={'parcel':{biz:['BIZ','Business shipping on OneRate™ pricing with same-day pickups, live tracking and COD.','/ecommerce-delivery/'],me:['ONE','Send parcels and documents across India with doorstep pickup and live tracking.','/one/']},
'instant':{biz:['NOW','Sell on Delivez Now and reach nearby customers in minutes.','/now/sell/'],me:['NOW','Food, groceries, medicines and local shops delivered in minutes.','/now/']},
'vehicle':{biz:['GO','Go for Business: dedicated vehicles, bulk bookings and monthly invoicing.','/go/business-account/'],me:['GO','Book a bike or truck in seconds, with an upfront fare.','/go/']},
'store':{biz:['BIZ','Warehousing, fulfilment and returns on one Delivez network.','/fulfilment-centres/'],me:['BIZ','Selling online? Store and ship your stock with Delivez fulfilment.','/fulfilment-centres/']},
'move':{biz:['MOVE','Office relocation with a fixed plan and minimal downtime.','/office-relocation/'],me:['MOVE','Home moving with packing, transit cover and a fixed price after survey.','/move/']}};
function fd(){var v=[0,1,2].map(function(q){var b=document.querySelector('[data-q="'+q+'"] .on');return b?b.dataset.v:'';});var r=(F[v[1]]||F.parcel)[v[0]];var name=r[0];var p=r[1];
 if(v[2]==='min'&&v[1]==='parcel'){name='GO';p='Need it there in minutes? An instant Delivez Go bike picks up right away.';r=[name,p,'/go/bike-delivery/instant/'];}
 $('fdW').innerHTML='DELIVEZ <span>'+name+'</span>';$('fdP').textContent=p;$('fdA').href=r[2];$('fdA').textContent='Go to Delivez '+name.charAt(0)+name.slice(1).toLowerCase()+' →';}
[].forEach.call(document.querySelectorAll('.hx-q .hx-chips'),function(g){[].forEach.call(g.children,function(b){b.onclick=function(){[].forEach.call(g.children,function(x){x.classList.toggle('on',x===b);});fd();};});});fd();
/* flow */

/* control tower */
var EV=[['ok','Delivered','DVZ 3381 · Indiranagar · OTP'],['wa','Delay risk','Line haul BLR → HYD · +40 min'],['ok','Picked up','Order 88213 · Shopify · Andheri'],['al','Exception','Address issue · customer contacted'],['ok','Delivered','DVZ 5520 · Salt Lake · photo'],['wa','Rerouted','Traffic on ORR · ETA held']];
var ei=0,k1=12480,k3=3214;function ev(){var e=EV[ei%EV.length];ei++;var d=new Date();var t=d.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',hour12:false});var el=document.createElement('div');el.innerHTML='<span style="color:#9A9A95">'+t+'</span><span>'+e[2]+'</span><em class="'+e[0]+'">'+e[1]+'</em>';var box=$('hxEv');box.prepend(el);while(box.children.length>5)box.removeChild(box.lastChild);k1+=Math.floor(Math.random()*7);k3+=Math.floor(Math.random()*5)-2;$('k1').textContent=k1.toLocaleString('en-IN');$('k3').textContent=k3.toLocaleString('en-IN');}
for(var i=0;i<4;i++)ev();if(!reduce)setInterval(ev,2200);
})();
