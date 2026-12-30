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
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  alvos.forEach(function (el) {
    observador.observe(el);
  });
})();
