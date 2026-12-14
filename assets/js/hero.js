/**
 * Auron Digital — animação do topo (hero)
 *
 * Placa de circuito com processadores: pulsos de energia correm pelas trilhas,
 * bits 0/1 aparecem e uma janela de código digita trechos de sistemas.
 * - Ao carregar: a placa "liga" a partir do processador central.
 * - Mouse: acende o chip mais próximo, solta bits e move a placa levemente.
 * - Clique/toque: onda de energia e disparo de pulsos do chip mais próximo.
 *
 * Leveza: um único <canvas>, sem bibliotecas; a parte fixa da placa é desenhada
 * uma vez em memória; a animação pausa fora da tela e com a aba em segundo plano.
 * Com "reduzir movimento" ativo (ou sem JS), fica a ilustração SVG estática.
 */
(function () {
  'use strict';

  var scene = document.querySelector('.hero__scene');
  if (!scene || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var canvas = scene.querySelector('.hero__canvas');
  var codeEl = document.getElementById('hero-code');
  var fileEl = document.getElementById('hero-file');
  var ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  if (!ctx || !codeEl) return;
  scene.classList.add('is-live');

  var root = document.documentElement;
  var W = 100, H = 80; // espaço de desenho (unidades), escalado para o tamanho real

  /* Placa ----------------------------------------------------------------- */
  var chips = [
    { id: 'cpu', x: 40, y: 30, w: 20, h: 20, label: 'AURON', main: true },
    { id: 'mem', x: 10, y: 14, w: 16, h: 10, label: 'MEM' },
    { id: 'io',  x: 76, y: 12, w: 14, h: 8,  label: 'I/O' },
    { id: 'ctl', x: 74, y: 56, w: 16, h: 10, label: 'CTRL' }
  ];
  var traces = [
    { a: 'cpu', p: [[40, 34], [32, 34], [28, 30], [28, 19], [26, 19]] },
    { a: 'cpu', p: [[40, 40], [30, 40], [22, 48], [2, 48]] },
    { a: 'cpu', p: [[60, 34], [68, 34], [72, 30], [72, 16], [76, 16]] },
    { a: 'cpu', p: [[60, 44], [66, 44], [70, 48], [70, 61], [74, 61]] },
    { a: 'cpu', p: [[54, 30], [54, 8], [83, 8], [83, 12]] },
    { a: 'cpu', p: [[46, 50], [46, 56], [40, 62], [2, 62]] },
    { a: 'cpu', p: [[54, 50], [54, 72], [82, 72], [82, 66]] },
    { a: 'cpu', p: [[50, 30], [50, 20], [46, 16], [40, 16], [36, 12], [36, 2]] },
    { a: 'mem', p: [[14, 24], [14, 40], [10, 44], [2, 44]] },
    { a: 'mem', p: [[18, 14], [18, 6], [22, 2], [30, 2]] },
    { a: 'io',  p: [[90, 16], [98, 16]] },
    { a: 'ctl', p: [[90, 61], [98, 61]] },
    { a: 'ctl', p: [[78, 66], [78, 76], [98, 76]] }
  ];
  var chipById = {};
  chips.forEach(function (c) { chipById[c.id] = c; c.glow = 0; c.cx = c.x + c.w / 2; c.cy = c.y + c.h / 2; });
  traces.forEach(function (t) {
    t.len = 0; t.seg = [];
    for (var i = 1; i < t.p.length; i++) {
      var dx = t.p[i][0] - t.p[i - 1][0], dy = t.p[i][1] - t.p[i - 1][1], l = Math.sqrt(dx * dx + dy * dy);
      t.seg.push(l); t.len += l;
    }
  });
  function pointAt(t, d) {
    if (d <= 0) return t.p[0];
    for (var i = 0; i < t.seg.length; i++) {
      if (d <= t.seg[i]) {
        var k = d / t.seg[i], a = t.p[i], b = t.p[i + 1];
        return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      }
      d -= t.seg[i];
    }
    return t.p[t.p.length - 1];
  }

  /* Cores por tema ------------------------------------------------------- */
  var col;
  function readColors() {
    var dark = root.dataset.theme !== 'light';
    col = {
      trace: dark ? 'rgba(197,141,48,.26)' : 'rgba(35,36,38,.2)',
      via: dark ? 'rgba(243,195,79,.45)' : 'rgba(112,85,26,.55)',
      chipA: '#34373b', chipB: '#1c1d1f',
      chipLine: dark ? 'rgba(255,255,255,.10)' : 'rgba(0,0,0,.35)',
      pin: dark ? 'rgba(197,141,48,.75)' : 'rgba(168,120,42,.9)',
      label: '#b3b6bb',
      bit: dark ? '243,195,79' : '112,85,26',
      glow: '243,195,79'
    };
  }

  /* Tamanho e camada fixa ------------------------------------------------ */
  var dpr = 1, cw = 0, ch = 0, s = 1, ox = 0, oy = 0;
  var board = document.createElement('canvas');
  var bctx = board.getContext('2d');

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  function X(u) { return ox + u * s; }
  function Y(u) { return oy + u * s; }

  function drawBoard() {
    board.width = canvas.width; board.height = canvas.height;
    var c = bctx;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, cw, ch);
    c.lineCap = 'round'; c.lineJoin = 'round';
    // trilhas
    c.strokeStyle = col.trace; c.lineWidth = Math.max(1, 0.55 * s);
    traces.forEach(function (t) {
      c.beginPath(); c.moveTo(X(t.p[0][0]), Y(t.p[0][1]));
      for (var i = 1; i < t.p.length; i++) c.lineTo(X(t.p[i][0]), Y(t.p[i][1]));
      c.stroke();
      var end = t.p[t.p.length - 1];
      if (end[0] <= 2 || end[0] >= 98 || end[1] <= 2) { // via na borda
        c.beginPath(); c.arc(X(end[0]), Y(end[1]), 0.9 * s, 0, Math.PI * 2);
        c.strokeStyle = col.via; c.stroke(); c.strokeStyle = col.trace;
      }
    });
    // chips
    chips.forEach(function (k) {
      var x = X(k.x), y = Y(k.y), w = k.w * s, h = k.h * s;
      // pinos
      c.fillStyle = col.pin;
      var n = k.main ? 6 : 3, pl = 1.4 * s, pw = Math.max(1, 0.7 * s);
      for (var i = 1; i <= n; i++) {
        var fx = x + (w * i) / (n + 1), fy = y + (h * i) / (n + 1);
        c.fillRect(fx - pw / 2, y - pl, pw, pl); c.fillRect(fx - pw / 2, y + h, pw, pl);
        if (k.main || i <= 2) { c.fillRect(x - pl, fy - pw / 2, pl, pw); c.fillRect(x + w, fy - pw / 2, pl, pw); }
      }
      var g = c.createLinearGradient(x, y, x + w, y + h);
      g.addColorStop(0, col.chipA); g.addColorStop(1, col.chipB);
      roundRect(c, x, y, w, h, 1.2 * s); c.fillStyle = g; c.fill();
      c.lineWidth = 1; c.strokeStyle = col.chipLine; c.stroke();
      if (k.main) { // núcleo do processador
        roundRect(c, x + w * 0.22, y + h * 0.22, w * 0.56, h * 0.56, 0.8 * s);
        c.strokeStyle = 'rgba(197,141,48,.55)'; c.lineWidth = Math.max(1, 0.35 * s); c.stroke();
      }
      c.fillStyle = col.label;
      c.font = '600 ' + Math.max(8, (k.main ? 2.3 : 1.9) * s) + 'px ui-monospace, "Cascadia Code", Consolas, monospace';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText(k.label, x + w / 2, y + h / 2);
    });
  }

  function resize() {
    var r = canvas.getBoundingClientRect();
    cw = Math.max(1, Math.round(r.width)); ch = Math.max(1, Math.round(r.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(cw * dpr); canvas.height = Math.round(ch * dpr);
    s = Math.min(cw / W, ch / H); ox = (cw - W * s) / 2; oy = (ch - H * s) / 2;
    drawBoard();
  }

  /* Brilho dos pulsos (desenhado uma vez) ------------------------------- */
  var sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  (function () {
    var c = sprite.getContext('2d'), g = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    g.addColorStop(0, 'rgba(255,240,200,1)'); g.addColorStop(0.18, 'rgba(243,195,79,.95)');
    g.addColorStop(0.5, 'rgba(197,141,48,.28)'); g.addColorStop(1, 'rgba(197,141,48,0)');
    c.fillStyle = g; c.fillRect(0, 0, 64, 64);
  })();

  /* Estado dinâmico ------------------------------------------------------ */
  var pulses = [], bits = [], ripples = [];
  var MAX_P = 36, MAX_B = 70;
  function addPulse(t, reverse, speed) {
    if (pulses.length >= MAX_P) return;
    pulses.push({ t: t, d: 0, rev: !!reverse, v: speed || 26 + Math.random() * 14 });
  }
  function fireChip(k) {
    k.glow = 1;
    traces.forEach(function (t) { if (t.a === k.id) addPulse(t, false, 40); });
  }
  function addBit(x, y, spread) {
    if (bits.length >= MAX_B) bits.shift();
    bits.push({ x: x + (Math.random() - 0.5) * spread, y: y + (Math.random() - 0.5) * spread,
                ch: Math.random() < 0.5 ? '0' : '1', life: 0, max: 0.9 + Math.random() * 0.8 });
  }

  /* Código sendo digitado --------------------------------------------- */
  var snippets = [
    { file: 'pedido.js', code: "// novo pedido na loja\nconst pedido = await api.criar(dados);\nif (pedido.pago) {\n  painel.avisar('Pix confirmado');\n}" },
    { file: 'OrdemController.php', code: "$cliente = Cliente::create($dados);\n$os = $cliente->ordens()->create([\n  'status' => 'em_andamento',\n]);\nOS::notificar($os);" },
    { file: 'relatorio.sql', code: "SELECT produto, SUM(total)\n  FROM pedidos\n WHERE dia = CURRENT_DATE\n GROUP BY produto;" }
  ];
  var snip = 0, typed = 0, typeClock = 0, hold = 0;
  function typeStep(dt) {
    var cur = snippets[snip];
    if (hold > 0) {
      hold -= dt;
      if (hold <= 0) { snip = (snip + 1) % snippets.length; typed = 0; codeEl.textContent = ''; if (fileEl) fileEl.textContent = snippets[snip].file; }
      return;
    }
    typeClock += dt;
    var step = 0.034;
    while (typeClock >= step && typed < cur.code.length) {
      typeClock -= step;
      var c = cur.code.charAt(typed++);
      if (c === '\n') { // linha concluída: o processador envia energia
        var cpuTr = traces.filter(function (t) { return t.a === 'cpu'; });
        addPulse(cpuTr[(Math.random() * cpuTr.length) | 0], false, 34);
        chipById.cpu.glow = Math.max(chipById.cpu.glow, 0.6);
      }
    }
    codeEl.textContent = cur.code.slice(0, typed);
    if (typed >= cur.code.length) { hold = 2.2; fireChip(chipById.cpu); }
  }

  /* Interação ------------------------------------------------------------ */
  var mouse = null, par = { x: 0, y: 0 }, parT = { x: 0, y: 0 }, lastBit = 0;
  function toUnits(e) {
    var r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left - ox) / s, y: (e.clientY - r.top - oy) / s, px: e.clientX - r.left, py: e.clientY - r.top };
  }
  function nearestChip(u) {
    var best = null, bd = 1e9;
    chips.forEach(function (k) { var d = Math.hypot(u.x - k.cx, u.y - k.cy); if (d < bd) { bd = d; best = k; } });
    return { chip: best, dist: bd };
  }
  scene.addEventListener('pointermove', function (e) {
    var u = toUnits(e); mouse = u;
    parT.x = (u.px / cw - 0.5) * -8; parT.y = (u.py / ch - 0.5) * -6;
    var n = nearestChip(u);
    if (n.dist < 16) n.chip.glow = Math.max(n.chip.glow, 0.55);
    var now = performance.now();
    if (now - lastBit > 70) { lastBit = now; addBit(u.x, u.y, 5); }
  }, { passive: true });
  scene.addEventListener('pointerleave', function () { mouse = null; parT.x = parT.y = 0; });
  scene.addEventListener('pointerdown', function (e) {
    var u = toUnits(e);
    ripples.push({ x: u.x, y: u.y, r: 0 });
    for (var i = 0; i < 12; i++) addBit(u.x, u.y, 12);
    fireChip(nearestChip(u).chip);
  });

  /* Laço ----------------------------------------------------------------- */
  var running = false, last = 0, boot = 0, ambient = 0, visible = true;
  var BOOT = 1.3;
  function frame(now) {
    if (!running) return;
    var dt = Math.max(0, Math.min(0.05, (now - last) / 1000 || 0)); last = now;
    boot = Math.min(BOOT, boot + dt);
    var bp = boot / BOOT, ease = 1 - Math.pow(1 - bp, 3);

    par.x += (parT.x - par.x) * 0.08; par.y += (parT.y - par.y) * 0.08;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cw, ch);
    ctx.save();
    ctx.translate(par.x, par.y);

    // placa: liga a partir do processador central
    if (bp < 1) {
      ctx.save(); ctx.beginPath();
      ctx.arc(X(chipById.cpu.cx), Y(chipById.cpu.cy), ease * Math.hypot(cw, ch), 0, Math.PI * 2);
      ctx.clip(); ctx.drawImage(board, 0, 0, cw, ch); ctx.restore();
    } else {
      ctx.drawImage(board, 0, 0, cw, ch);
    }

    if (bp >= 1) {
      ambient -= dt;
      if (ambient <= 0) { ambient = 0.38 + Math.random() * 0.3; var t = traces[(Math.random() * traces.length) | 0]; addPulse(t, Math.random() < 0.35); }
      typeStep(dt);
    } else if (bp > 0.55 && !chipById.cpu.booted) { chipById.cpu.booted = true; fireChip(chipById.cpu); }

    // brilho dos chips
    ctx.lineWidth = Math.max(1.5, 0.6 * s);
    chips.forEach(function (k) {
      if (k.glow > 0.01) {
        roundRect(ctx, X(k.x) - 2, Y(k.y) - 2, k.w * s + 4, k.h * s + 4, 1.6 * s);
        ctx.strokeStyle = 'rgba(' + col.glow + ',' + (0.75 * k.glow).toFixed(3) + ')'; ctx.stroke();
        k.glow *= Math.pow(0.12, dt);
      }
    });

    // pulsos de energia
    var size = Math.max(10, 3.2 * s);
    for (var i = pulses.length - 1; i >= 0; i--) {
      var p = pulses[i]; p.d += p.v * dt;
      if (p.d >= p.t.len) {
        var end = p.rev ? p.t.a : null;
        if (end && chipById[end]) chipById[end].glow = Math.max(chipById[end].glow, 0.5);
        if (!p.rev) { var tip = p.t.p[p.t.p.length - 1]; if (Math.random() < 0.5) addBit(tip[0], tip[1], 3); }
        pulses.splice(i, 1); continue;
      }
      for (var k = 3; k >= 0; k--) {
        var dd = p.d - k * 1.6; if (dd < 0) continue;
        var pt = pointAt(p.t, p.rev ? p.t.len - dd : dd), sz = size * (1 - k * 0.2);
        ctx.globalAlpha = 1 - k * 0.24;
        ctx.drawImage(sprite, X(pt[0]) - sz / 2, Y(pt[1]) - sz / 2, sz, sz);
      }
    }
    ctx.globalAlpha = 1;

    // ondas do clique
    for (var r = ripples.length - 1; r >= 0; r--) {
      var rp = ripples[r]; rp.r += 38 * dt;
      var a = 1 - rp.r / 24; if (a <= 0) { ripples.splice(r, 1); continue; }
      ctx.beginPath(); ctx.arc(X(rp.x), Y(rp.y), rp.r * s, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(' + col.glow + ',' + (0.6 * a).toFixed(3) + ')'; ctx.lineWidth = 1.5; ctx.stroke();
    }

    // bits
    ctx.font = '600 ' + Math.max(11, 2.4 * s) + 'px ui-monospace, "Cascadia Code", Consolas, monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    for (var b = bits.length - 1; b >= 0; b--) {
      var bt = bits[b]; bt.life += dt;
      if (bt.life >= bt.max) { bits.splice(b, 1); continue; }
      var f = bt.life / bt.max, al = f < 0.2 ? f / 0.2 : 1 - (f - 0.2) / 0.8;
      ctx.fillStyle = 'rgba(' + col.bit + ',' + (0.85 * al).toFixed(3) + ')';
      ctx.fillText(bt.ch, X(bt.x), Y(bt.y - f * 3));
    }
    ctx.restore();
    requestAnimationFrame(frame);
  }
  function start() { if (running || !visible || document.hidden) return; running = true; last = performance.now(); requestAnimationFrame(frame); }
  function stop() { running = false; }

  readColors(); resize();
  if (fileEl) fileEl.textContent = snippets[0].file;
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize);
  new MutationObserver(function () { readColors(); drawBoard(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) start(); else stop(); }).observe(scene);
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
  start();
})();
