(function(){
  var TRACK_URL="/#track";
  var root=document.getElementById('bkp'),btn=document.getElementById('bkpBtn');
  if(root&&btn){
    var set=function(o){root.classList.toggle('open',o);btn.setAttribute('aria-expanded',o?'true':'false')};
    btn.addEventListener('click',function(e){e.stopPropagation();var o=!root.classList.contains('open');set(o);if(o&&e.detail===0){var f=root.querySelector('.bkp-i');f&&f.focus()}});
    btn.addEventListener('keydown',function(e){if(e.key==='ArrowDown'){e.preventDefault();set(true);var f=root.querySelector('.bkp-i');f&&f.focus()}});
    document.addEventListener('click',function(e){if(!root.contains(e.target))set(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&root.classList.contains('open')){set(false);btn.focus()}});
    root.addEventListener('focusout',function(e){if(e.relatedTarget&&!root.contains(e.relatedTarget))set(false)});
  }
  Array.prototype.forEach.call(document.querySelectorAll('[data-bkp-track]'),function(f){
    f.addEventListener('submit',function(e){
      e.preventDefault();var v=f.querySelector('input').value.trim();if(!v)return;
      var a=document.createElement('a');a.href=TRACK_URL;document.body.appendChild(a);a.click();a.remove();
    });
  });
})();
