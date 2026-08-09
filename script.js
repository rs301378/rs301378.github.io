document.getElementById('year').textContent = new Date().getFullYear();

// Close the mobile nav after a link is tapped
var navToggle = document.getElementById('nav-toggle');
document.querySelectorAll('.site-nav a').forEach(function(link){
  link.addEventListener('click', function(){
    if (navToggle) navToggle.checked = false;
  });
});

var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* =========================================================
   Theme toggle
   ========================================================= */
(function initThemeToggle(){
  var root = document.documentElement;
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;
  function apply(theme){
    root.setAttribute('data-theme', theme);
    btn.textContent = theme === 'light' ? '☀ light' : '☾ dark';
  }
  apply('dark');
  btn.addEventListener('click', function(){
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    apply(next);
  });
})();

/* =========================================================
   3D tilt effect on project cards
   ========================================================= */
(function initCardTilt(){
  if (prefersReducedMotion) return;
  var cards = document.querySelectorAll('.project-card');
  cards.forEach(function(card){
    card.style.transformStyle = 'preserve-3d';
    card.addEventListener('mousemove', function(e){
      var rect = card.getBoundingClientRect();
      var px = (e.clientX - rect.left) / rect.width - 0.5;
      var py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform =
        'perspective(700px) rotateX(' + (-py * 8) + 'deg) rotateY(' + (px * 8) + 'deg) translateY(-2px)';
    });
    card.addEventListener('mouseleave', function(){
      card.style.transform = '';
    });
  });
})();
