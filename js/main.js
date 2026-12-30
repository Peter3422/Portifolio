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
