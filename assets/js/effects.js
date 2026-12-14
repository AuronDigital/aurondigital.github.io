/**
 * Auron Digital — efeitos visuais leves
 * - Revelação das seções ao rolar (IntersectionObserver; cada elemento anima uma vez)
 * - Linha do "Como trabalhamos" que se desenha
 * - Sombra no cabeçalho ao rolar
 * - Inclinação 3D da placa da Auron Shop (só com mouse)
 * - Barra de progresso de leitura (só CSS; o JS apenas cria o elemento)
 *
 * Nada aqui é necessário para o site funcionar: sem JS, todo o conteúdo aparece normalmente.
 * Com "reduzir movimento" ativado no sistema, os efeitos não são aplicados.
 */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Sombra no cabeçalho -------------------------------------------------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var ticking = false;
    var onScroll = function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        header.classList.toggle('is-scrolled', window.scrollY > 8);
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (reduce) return;

  /* Barra de progresso ---------------------------------------------------- */
  var bar = document.createElement('div');
  bar.className = 'scroll-progress';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  /* Revelação ao rolar ---------------------------------------------------- */
  if (!('IntersectionObserver' in window)) return;

  // Grupos: os itens de cada grupo entram em sequência (--i = posição)
  var groups = [
    '.section-head', '.services > .service', '.shop > div:first-child > *', '.shop__visual',
    '.features > li', '.steps > li', '.about > div > *', '.facts > div', '.tech > li',
    '.contact > div > *', '.contact-form', '.page > *'
  ];

  var viewportBottom = window.innerHeight;
  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

  groups.forEach(function (selector) {
    var parents = new Map();
    Array.prototype.forEach.call(document.querySelectorAll(selector), function (el) {
      // Só anima o que ainda não apareceu na tela (evita "piscar" o topo)
      if (el.getBoundingClientRect().top < viewportBottom) return;
      var parent = el.parentElement;
      var index = parents.get(parent) || 0;
      parents.set(parent, index + 1);
      el.style.setProperty('--i', String(Math.min(index, 6)));
      el.setAttribute('data-reveal', '');
      revealObserver.observe(el);
    });
  });

  // Linha das etapas
  var steps = document.querySelector('.steps');
  if (steps && steps.getBoundingClientRect().top >= viewportBottom) {
    Array.prototype.forEach.call(steps.children, function (li, i) { li.style.setProperty('--i', String(i)); });
    steps.setAttribute('data-reveal-line', '');
    revealObserver.observe(steps);
  }

  /* Placa da Auron Shop com inclinação 3D ------------------------------- */
  var tiltArea = document.querySelector('.shop__visual');
  var tiltEl = document.querySelector('.shop__tilt');
  if (tiltArea && tiltEl && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var frame = 0;
    tiltArea.addEventListener('pointermove', function (event) {
      var rect = tiltArea.getBoundingClientRect();
      var x = (event.clientX - rect.left) / rect.width - 0.5;
      var y = (event.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(function () {
        tiltEl.classList.add('is-tilting');
        tiltEl.style.transform = 'rotateY(' + (x * 12).toFixed(2) + 'deg) rotateX(' + (-y * 10).toFixed(2) + 'deg) scale(1.02)';
      });
    });
    tiltArea.addEventListener('pointerleave', function () {
      cancelAnimationFrame(frame);
      tiltEl.classList.remove('is-tilting');
      tiltEl.style.transform = '';
    });
  }
})();
