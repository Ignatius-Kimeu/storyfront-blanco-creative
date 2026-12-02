(function(){
  document.documentElement.classList.add('js');
  var toggle = document.getElementById('navToggle');
  var links = document.getElementById('navLinks');
  if(toggle){
    toggle.addEventListener('click', function(){ links.classList.toggle('open'); });
    links.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ links.classList.remove('open'); }); });
  }
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = document.querySelectorAll('.reveal');
  if(reduced || !('IntersectionObserver' in window)){
    els.forEach(function(el){ el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){ if(entry.isIntersecting){ entry.target.classList.add('is-visible'); io.unobserve(entry.target); } });
    }, {threshold:0.15});
    els.forEach(function(el){ io.observe(el); });
  }
  var lb = document.getElementById('lb');
  if(lb){
    var big = lb.querySelector('img');
    document.querySelectorAll('.gallery-grid .framed img').forEach(function(im){
      im.parentNode.addEventListener('click', function(){ big.src = im.src; big.alt = im.alt; lb.hidden = false; });
    });
    lb.addEventListener('click', function(){ lb.hidden = true; });
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') lb.hidden = true; });
  }
})();
