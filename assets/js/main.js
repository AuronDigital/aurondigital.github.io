/**
 * Auron Digital — comportamento do site
 * - Botão de tema claro/escuro (padrão: escuro; a escolha fica salva)
 * - Menu do celular (botão ☰)
 * - Botão flutuante de WhatsApp no celular
 * - Formulário de contato que abre o WhatsApp com a mensagem pronta
 * - Destaque do item do menu da seção visível e altura do cabeçalho para os links
 * - Ano atual no rodapé
 *
 * Eventos de analytics passam por window.auronTrack (definido em analytics.js).
 * O site funciona normalmente se analytics.js não carregar.
 */
(function () {
  'use strict';

  var root = document.documentElement;
  var THEME_KEY = 'auron-tema';

  function track(name, params) {
    if (typeof window.auronTrack === 'function') window.auronTrack(name, params || {});
  }

  function store(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* navegação privada */ }
  }

  /* Tema ------------------------------------------------------------------ */
  var toggle = document.getElementById('theme-toggle');
  var themeColor = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (toggle) {
      toggle.setAttribute('aria-label', theme === 'dark' ? 'Mudar para o tema claro' : 'Mudar para o tema escuro');
    }
    if (themeColor) themeColor.setAttribute('content', theme === 'dark' ? '#1a1b1d' : '#ffffff');
  }

  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      store(THEME_KEY, next);
      track('theme_change', { theme: next });
    });
  }

  /* Ano no rodapé ------------------------------------------------------- */
  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* Menu do celular ------------------------------------------------------ */
  var menuButton = document.getElementById('menu-toggle');
  var headerEl = document.querySelector('.site-header');
  if (menuButton && headerEl) {
    var setMenu = function (open) {
      headerEl.classList.toggle('is-menu-open', open);
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    };
    menuButton.addEventListener('click', function () {
      setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
    });
    // Fecha ao escolher um link, ao tocar fora, com Esc ou ao voltar para tela larga
    Array.prototype.forEach.call(document.querySelectorAll('#site-nav a'), function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('click', function (event) {
      if (!headerEl.contains(event.target)) setMenu(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menuButton.focus();
      }
    });
    window.matchMedia('(min-width: 821px)').addEventListener('change', function (mq) {
      if (mq.matches) setMenu(false);
    });
  }

  /* Altura real do cabeçalho → --header-h (usado no pulo dos links do menu) */
  var siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    var setHeaderHeight = function () {
      root.style.setProperty('--header-h', Math.ceil(siteHeader.getBoundingClientRect().height) + 'px');
    };
    setHeaderHeight();
    if ('ResizeObserver' in window) new ResizeObserver(setHeaderHeight).observe(siteHeader);
    else window.addEventListener('resize', setHeaderHeight);
  }

  /* Menu: destaca a seção que ocupa o meio da tela ---------------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sections = Array.prototype.slice.call(document.querySelectorAll('main > section[id]'));
  if (navLinks.length && sections.length) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var current = null;

    var setCurrent = function (id) {
      if (id === current) return;
      current = id;
      navLinks.forEach(function (a) { a.removeAttribute('aria-current'); });
      if (byId[id]) byId[id].setAttribute('aria-current', 'true'); // seções fora do menu (Início, Contato) não acendem nada
    };

    var update = function () {
      // No fim da página, a última seção é a atual (ela pode não alcançar o meio da tela)
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        setCurrent(sections[sections.length - 1].id);
        return;
      }
      var middle = window.innerHeight / 2;
      for (var i = 0; i < sections.length; i++) {
        var r = sections[i].getBoundingClientRect();
        if (r.top <= middle && r.bottom > middle) { setCurrent(sections[i].id); return; }
      }
    };

    var pending = false;
    window.addEventListener('scroll', function () {
      if (pending) return;
      pending = true;
      requestAnimationFrame(function () { pending = false; update(); });
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* Cliques rastreados (CTAs, WhatsApp, e-mail) -------------------------- */
  document.addEventListener('click', function (event) {
    var el = event.target.closest('[data-track]');
    if (!el) return;
    track(el.dataset.track, {
      location: el.dataset.trackLocation || '',
      label: (el.textContent || '').trim().slice(0, 80)
    });
  });

  /* Botões que já escolhem o assunto do formulário ---------------------- */
  var subject = document.getElementById('contact-subject');
  Array.prototype.forEach.call(document.querySelectorAll('[data-subject]'), function (el) {
    el.addEventListener('click', function () {
      if (subject) subject.value = el.dataset.subject;
    });
  });

  /* WhatsApp flutuante (celular): aparece depois do topo, some na seção de contato */
  var waFloat = document.getElementById('wa-float');
  var heroSection = document.getElementById('inicio');
  var contactSection = document.getElementById('contato');
  if (waFloat && heroSection && 'IntersectionObserver' in window) {
    var inHero = true, inContact = false;
    var syncFloat = function () { waFloat.classList.toggle('is-shown', !inHero && !inContact); };
    new IntersectionObserver(function (e) { inHero = e[0].isIntersecting; syncFloat(); }, { threshold: 0.1 }).observe(heroSection);
    if (contactSection) {
      new IntersectionObserver(function (e) { inContact = e[0].isIntersecting; syncFloat(); }, { threshold: 0.1 }).observe(contactSection);
    }
  }

  /* Formulário → WhatsApp ----------------------------------------------- */
  var form = document.getElementById('contact-form');
  if (form) {
    var error = document.getElementById('form-error');
    var nameInput = document.getElementById('contact-name');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var value = function (id) { return document.getElementById(id).value.trim(); };

      if (!value('contact-name')) {
        error.textContent = 'Informe seu nome para continuar.';
        nameInput.setAttribute('aria-invalid', 'true');
        nameInput.focus();
        return;
      }
      error.textContent = '';
      nameInput.removeAttribute('aria-invalid');

      var company = value('contact-company');
      var text = 'Olá! Sou ' + value('contact-name') + (company ? ' da ' + company : '') + '.\n' +
                 'Tenho interesse em: ' + value('contact-subject') + '.\n' +
                 value('contact-message');

      track('generate_lead', { form_name: 'contato', subject: value('contact-subject') });

      var url = 'https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(text);
      var win = window.open(url, '_blank', 'noopener');
      if (!win) window.location.href = url;
    });
  }
})();
