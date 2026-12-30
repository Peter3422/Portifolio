// Portfólio — Gabriel Munhoz Peterlini
// JavaScript enxuto: ano atual no rodapé e reveal suave das seções.

(function () {
  "use strict";

  var ano = document.getElementById("ano");
  if (ano) {
    ano.textContent = String(new Date().getFullYear());
  }

  var reduzMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var alvos = document.querySelectorAll(".section, .project, .stack-card");

  if (reduzMovimento || !("IntersectionObserver" in window)) {
    return; // sem animação: conteúdo já está visível por padrão
  }

  alvos.forEach(function (el) {
    el.classList.add("reveal");
  });

  var observador = new IntersectionObserver(
    function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0, rootMargin: "0px 0px -40px 0px" }
  );

  alvos.forEach(function (el) {
    observador.observe(el);
  });
})();

// Counters + hero parallax (respect reduced motion)
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var counters = document.querySelectorAll('[data-count]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(!e.isIntersecting) return; io.unobserve(e.target);
        var end=+e.target.dataset.count, t0=performance.now();
        (function tick(t){var p=Math.min((t-t0)/900,1);e.target.textContent=Math.round(end*p);if(p<1)requestAnimationFrame(tick);})(t0);
      });
    },{threshold:.5});
    counters.forEach(function(c){io.observe(c);});
  } else { counters.forEach(function(c){c.textContent=c.dataset.count;}); }
  var bg=document.querySelector('.hero-bg img');
  if(bg && !reduce){
    addEventListener('scroll',function(){var y=scrollY;if(y<900)bg.style.transform='translateY('+(y*.18)+'px) scale(1.06)';},{passive:true});
  }
})();

// Revisão noite: progresso, float tardio, cascata e tilt (vanilla)
(function(){
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bar = document.querySelector('.scroll-progress');
  var floatBtn = document.querySelector('.whatsapp-float');
  function onScroll(){
    var max = document.documentElement.scrollHeight - innerHeight;
    if(bar) bar.style.transform = 'scaleX(' + (max>0 ? Math.min(scrollY/max,1) : 0) + ')';
    if(floatBtn) floatBtn.classList.toggle('show', scrollY > 650);
  }
  addEventListener('scroll', onScroll, {passive:true}); onScroll();
  if(reduce) return;
  // cascata: atraso por posição entre irmãos
  document.querySelectorAll('.project-grid,.stack-grid,.stats').forEach(function(grid){
    Array.prototype.forEach.call(grid.children, function(el,i){
      el.style.transitionDelay = Math.min(i*55, 330) + 'ms';
    });
  });
  // tilt leve com profundidade (só ponteiro fino)
  if(matchMedia('(pointer:fine)').matches){
    document.querySelectorAll('.project,.hero-panel').forEach(function(el){
      el.addEventListener('pointermove', function(e){
        var r = el.getBoundingClientRect();
        var x = (e.clientX-r.left)/r.width - .5, y = (e.clientY-r.top)/r.height - .5;
        el.style.transform = 'perspective(900px) rotateX(' + (-y*3.2) + 'deg) rotateY(' + (x*3.2) + 'deg) translateY(-4px)';
      });
      el.addEventListener('pointerleave', function(){ el.style.transform=''; });
    });
  }
})();
