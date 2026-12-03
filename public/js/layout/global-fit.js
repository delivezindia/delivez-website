(function(){
function fixed(e){for(var a=e;a&&a!==document.body;a=a.parentElement){var cs=getComputedStyle(a);if(cs.position==='fixed'||cs.position==='sticky'&&a.tagName==='HEADER')return true;}return false;}
function scroller(e,m){for(var a=e.parentElement;a&&a!==m;a=a.parentElement){var o=getComputedStyle(a).overflowX;if(o==='auto'||o==='scroll'||o==='hidden')return true;if(a.tagName==='svg')return true;}return false;}
function fit(){var vw=document.documentElement.clientWidth;if(vw>820)return;var m=document.querySelector('main');if(!m)return;
 for(var pass=0;pass<4;pass++){var changed=false;
  var els=m.querySelectorAll('*');
  for(var i=0;i<els.length;i++){var e=els[i];if(e.closest('svg')&&e.tagName!=='svg')continue;var r=e.getBoundingClientRect();if(r.width<30||r.right<=vw+1||r.height<4)continue;
   if(scroller(e,m)||fixed(e))continue;var p=e.parentElement;if(!p)continue;var pcs=getComputedStyle(p);
   if(pcs.display.indexOf('flex')>-1&&pcs.flexWrap==='nowrap'&&pcs.flexDirection.indexOf('row')===0){p.style.setProperty('flex-wrap','wrap','important');changed=true;continue;}
   if(pcs.display.indexOf('grid')>-1&&!p.dataset.dzfit){var cols=pcs.gridTemplateColumns.split(' ').length;p.dataset.dzfit=1;p.style.setProperty('grid-template-columns',cols>2&&vw>480?'repeat(2,minmax(0,1fr))':'minmax(0,1fr)','important');p.style.minWidth='0';changed=true;continue;}
   var ecs=getComputedStyle(e);if(!e.dataset.dzw){e.dataset.dzw=1;e.style.setProperty('max-width','100%','important');e.style.setProperty('min-width','0','important');if(ecs.width&&r.width>vw)e.style.width='auto';changed=true;}
  }
  if(!changed)break;}
}
function norm(){var m=document.querySelector('main');if(!m)return;var all=m.querySelectorAll('div,section,article,nav,header,footer');for(var i=0;i<all.length;i++){var e=all[i];if(e.closest('svg'))continue;var mw=parseFloat(getComputedStyle(e).maxWidth);if(mw>=1150&&mw<=1360&&mw!==1280){e.style.setProperty('max-width','1280px','important');}}}
var t;function run(){clearTimeout(t);t=setTimeout(fit,120);}
addEventListener('load',function(){norm();fit();setTimeout(function(){norm();fit();},800);setTimeout(function(){norm();fit();},2000);});addEventListener('resize',run);
})();
