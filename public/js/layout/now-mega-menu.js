(function(){
function run(){var mega=document.getElementById('mega');var BR=(typeof BRANDS!=='undefined')?BRANDS:window.BRANDS;if(!mega||!BR)return;var P=mega.querySelector('.panel[aria-label="Delivez NOW"]');if(!P||P.classList.contains('nmx-p'))return;
var B=BR.find(function(b){return b.id==='golocal';});if(!B)return;var cw=P.querySelector('.cw');if(!cw)return;
var I=(typeof ic==='function')?ic:function(){return '→';};var M=window.NOWMETA||{},L=window.NOWLOGO||{};
var M0=window.NOWMETA||{},all=B.cols.filter(function(c){return !c.feat;}),feat=B.cols.find(function(c){return c.feat;});var cols=all.filter(function(c){return (M0[c.t]||[])[0];}),pc=all.filter(function(c){return !(M0[c.t]||[])[0];});if(pc.length){var lu={},ln=[],li=[];pc.forEach(function(c){c.links.forEach(function(l,n){if(ln.indexOf(l)<0){ln.push(l);li.push((c.li&&c.li[n])||'check');lu[l]=(c.lu&&c.lu[l])||(c.url||'#');}});});cols.push({t:'For partners',s:'Sell, deliver or partner with Delivez Now and reach customers nearby.',links:ln,li:li,lu:lu,url:pc[0].url,btn:'Partner with Now',pp:1});M0['For partners']=[null,'#111111','#F2F2EF',''];}
function cu(c){return c.url?c.url+(c.hash?'#'+c.hash:''):'#';}
function meta(c){return M[c.t]||[null,'#E8130F','#FFF1EC',''];}
var tabs=cols.map(function(c,i){var m=meta(c);var top=m[0]&&L[m[0]]?'<img src="'+L[m[0]]+'" alt="Delivez Now '+c.t+'">':'<span class="wm2">🤝 For <i>partners</i></span>';
 return '<button type="button" class="nmx-t'+(i===0?' on':'')+'" data-i="'+i+'" style="--a:'+m[1]+';--t:'+m[2]+'" role="tab" aria-selected="'+(i===0)+'">'+top+'<small>'+(m[3]?'<i></i>'+m[3]:'Merchants, riders and more')+'</small><span class="nbar"></span></button>';}).join('');
function body(i){var c=cols[i],m=meta(c),u=cu(c);var logo=m[0]&&L[m[0]]?'<img src="'+L[m[0]]+'" alt="Delivez Now '+c.t+'">':'<span class="wm2" style="font-family:var(--display);font-style:italic;font-weight:900;font-size:26px">DELIVEZ <i style="font-style:inherit;color:#E8130F">NOW</i></span>';
 var li=c.links.map(function(l,n){var h=(c.lu&&c.lu[l])||u;return '<li><a href="'+h+'" style="--n:'+n+'">'+I((c.li&&c.li[n])||'check')+'<span>'+l+'</span></a></li>';}).join('');
 return '<div class="nmx-body" style="--a:'+m[1]+';--t:'+m[2]+'"><div class="nmx-l">'+logo+'<p>'+(c.s||'')+'</p>'+(m[3]?'<div class="nmx-live"><span>Rider nearby</span><span class="tr"><i></i></span><b>'+m[3]+'</b></div>':'')+'<a class="nmx-cta" href="'+u+'">'+(c.btn||'Open')+' '+I('arrow')+'</a></div><div class="nmx-r"><h5>'+c.links.length+' ways to shop</h5><ul class="nmx-ln">'+li+'</ul></div></div>';}
var E=['🍔','🛒','💊','🏪','⚡'];
var fh=feat?'<aside class="nmx-feat"><span class="k">DELIVEZ <i>NOW</i></span><b class="h">Everything around you, delivered.</b><p>Food, groceries, medicines and neighbourhood shops in one cart.</p><div class="nmx-orb">'+E.map(function(e,i){return '<span style="--i:'+i+'">'+e+'</span>';}).join('')+'</div><a class="y" href="'+feat.lu[feat.links[0]]+'">'+feat.links[0]+' '+I('arrow')+'</a><a class="o" href="'+feat.lu[feat.links[1]]+'">'+feat.links[1]+' '+I('arrow')+'</a></aside>':'';
cw.outerHTML='<div class="nmx" id="nmx"><div class="nmx-tabs" role="tablist" aria-label="Delivez Now stores">'+tabs+'</div><div class="nmx-main"><div id="nmxB">'+body(0)+'</div>'+fh+'</div></div>';
P.classList.add('nmx-p');var X=document.getElementById('nmx'),cur=0,auto=!matchMedia('(prefers-reduced-motion: reduce)').matches;if(!auto)X.classList.add('man');
function set(i){cur=i;[].forEach.call(X.querySelectorAll('.nmx-t'),function(t,k){var on=k===i;t.classList.toggle('on',on);t.setAttribute('aria-selected',on);if(on){var b=t.querySelector('.nbar');b.style.animation='none';void b.offsetWidth;b.style.animation='';}});document.getElementById('nmxB').innerHTML=body(i);}
X.querySelector('.nmx-tabs').addEventListener('click',function(e){var t=e.target.closest('.nmx-t');if(t){auto=false;X.classList.add('man');set(+t.dataset.i);}});
X.querySelector('.nmx-tabs').addEventListener('mouseover',function(e){var t=e.target.closest('.nmx-t');if(t&&+t.dataset.i!==cur&&!auto)set(+t.dataset.i);});
setInterval(function(){if(!auto||document.hidden)return;var r=X.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight||X.matches(':hover'))return;set((cur+1)%cols.length);},5000);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();setTimeout(run,600);
})();
