/* =====================================================================
   ESPAÇO BORA BORA · Nova Geração · NEXO BY TECH
   Interações do site. Sem dependências. Lê window.SITE_CONFIG (config.js).
   ===================================================================== */
(function () {
  'use strict';
  var CFG = window.SITE_CONFIG || {};
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var economia = !!(navigator.connection && navigator.connection.saveData);
  var temIO = 'IntersectionObserver' in window;

  /* ---------- Mensuração (desligada sem ID; sem dados pessoais) ---------- */
  window.dataLayer = window.dataLayer || [];
  var gaAtivo = false;
  function track(evento, dados) {
    var payload = Object.assign({ event: evento, pagina: location.pathname.split('/').pop() || 'index.html' }, dados || {});
    window.dataLayer.push(payload);
    if (gaAtivo && typeof window.gtag === 'function') window.gtag('event', evento, dados || {});
  }
  function carregarGA(id) {
    if (gaAtivo || !/^G-[A-Z0-9]+$/.test(id)) return;
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, { anonymize_ip: true });
    gaAtivo = true;
  }
  (function consentimento() {
    var id = CFG.mensuracao && CFG.mensuracao.ga4;
    var box = $('[data-consent]');
    if (!id || !box) return;
    var escolha = null;
    try { escolha = localStorage.getItem('bb-consent'); } catch (e) {}
    if (escolha === 'sim') return carregarGA(id);
    if (escolha === 'nao') return;
    box.hidden = false;
    $('[data-consent-yes]', box).addEventListener('click', function () { try { localStorage.setItem('bb-consent', 'sim'); } catch (e) {} box.hidden = true; carregarGA(id); });
    $('[data-consent-no]', box).addEventListener('click', function () { try { localStorage.setItem('bb-consent', 'nao'); } catch (e) {} box.hidden = true; });
  })();
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-evento]');
    if (a) track(a.getAttribute('data-evento'), { destino: (a.getAttribute('href') || '').split('?')[0] });
  });

  /* ---------- Origem da visita (Instagram → Site → WhatsApp) ---------- */
  var origem = null;
  try {
    var q = new URLSearchParams(location.search);
    var u = (q.get('utm_source') || q.get('origem') || '').toLowerCase();
    if (u) sessionStorage.setItem('bb-origem', u);
    origem = sessionStorage.getItem('bb-origem');
  } catch (e) {}
  var ORIGENS = { instagram: 'Instagram', ig: 'Instagram', google: 'Google', gbp: 'Perfil da Empresa no Google', qr: 'QR Code', whatsapp: 'WhatsApp', facebook: 'Facebook' };
  var origemNome = origem ? (ORIGENS[origem] || origem.charAt(0).toUpperCase() + origem.slice(1)) : '';
  function ajustaOrigem(texto) {
    return origemNome ? texto.replace('Vim pelo site', 'Vim pelo ' + origemNome + ' e pelo site') : texto;
  }
  function waURL(texto) { return 'https://wa.me/' + (CFG.whatsapp || '') + '?text=' + encodeURIComponent(texto); }

  /* Atualiza todos os links de WhatsApp a partir do config.js (contato único) */
  $$('a[data-wa]').forEach(function (a) {
    var texto = CFG.mensagens && CFG.mensagens.padrao || '';
    try { texto = new URL(a.href).searchParams.get('text') || texto; } catch (e) {}
    if (a.getAttribute('data-wa') === 'localizacao' && CFG.mensagens && CFG.mensagens.localizacao) texto = CFG.mensagens.localizacao;
    if (CFG.whatsapp) a.href = waURL(ajustaOrigem(texto));
  });
  $$('[data-wa-exibicao]').forEach(function (el) { if (CFG.whatsappExibicao) el.textContent = CFG.whatsappExibicao; });

  /* ---------- Aviso (toast) ---------- */
  var toastEl = $('[data-toast]'), toastT;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(function () { toastEl.classList.remove('is-on'); }, 3200);
  }
  function copiar(texto, ok) {
    function fallback() {
      var t = document.createElement('textarea'); t.value = texto; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); toast(ok); } catch (e) { toast('Não foi possível copiar automaticamente.'); }
      document.body.removeChild(t);
    }
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(texto).then(function () { toast(ok); }, fallback);
    else fallback();
  }

  /* ---------- Cabeçalho ---------- */
  var header = $('[data-header]');
  function onScroll() { if (header) header.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* ---------- Menu do celular ---------- */
  var toggle = $('[data-menu-toggle]'), menu = $('[data-menu]');
  if (toggle && menu) {
    var label = $('[data-menu-label]', toggle);
    var fechar = function (devolverFoco) {
      document.documentElement.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false'); if (label) label.textContent = 'Menu';
      setTimeout(function () { if (toggle.getAttribute('aria-expanded') === 'false') menu.hidden = true; }, 360);
      if (devolverFoco) toggle.focus();
    };
    var abrir = function () {
      menu.hidden = false;
      requestAnimationFrame(function () { document.documentElement.classList.add('menu-open'); });
      toggle.setAttribute('aria-expanded', 'true'); if (label) label.textContent = 'Fechar';
      var primeiro = $('a', menu); if (primeiro) setTimeout(function () { primeiro.focus(); }, 60);
    };
    toggle.addEventListener('click', function () { toggle.getAttribute('aria-expanded') === 'true' ? fechar(false) : abrir(); });
    document.addEventListener('keydown', function (e) {
      if (toggle.getAttribute('aria-expanded') !== 'true') return;
      if (e.key === 'Escape') { e.preventDefault(); fechar(true); }
      if (e.key === 'Tab') {
        var foc = [toggle].concat($$('a, button', menu));
        var i = foc.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); foc[foc.length - 1].focus(); }
        else if (!e.shiftKey && i === foc.length - 1) { e.preventDefault(); foc[0].focus(); }
      }
    });
    $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { fechar(false); }); });
    window.matchMedia('(min-width: 1100px)').addEventListener('change', function (m) { if (m.matches) fechar(false); });
  }

  /* ---------- Revelação ao rolar ---------- */
  var revelar = $$('[data-reveal], [data-revela-assinatura]');
  function mostra(el) { el.classList.add('is-in'); el.classList.add('visivel'); }
  if (!temIO || reduz) revelar.forEach(mostra);
  else {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { mostra(en.target); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revelar.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Carrossel da capa ---------- */
  $$('[data-slideshow]').forEach(function (show) {
    var slides = $$('.slide', show);
    var box = show.parentNode;
    var dotsBox = $('[data-slide-dots]', box), leg = $('[data-slide-legenda]', box), btn = $('[data-slide-pause]', box);
    var ms = Number(show.getAttribute('data-intervalo')) || 7000;
    box.style.setProperty('--slide-ms', ms + 'ms');
    var atual = 0, timer = null, pausado = reduz, visivel = true;
    if (dotsBox) slides.forEach(function (_, i) { var d = document.createElement('span'); if (i === 0) d.className = 'is-active'; dotsBox.appendChild(d); });
    var dots = dotsBox ? $$('span', dotsBox) : [];
    function vai(n) {
      slides[atual].classList.remove('is-active'); if (dots[atual]) dots[atual].classList.remove('is-active');
      atual = (n + slides.length) % slides.length;
      var img = $('img', slides[atual]); if (img && img.loading === 'lazy') img.loading = 'eager';
      slides[atual].classList.add('is-active');
      if (dots[atual]) { dots[atual].classList.remove('is-active'); void dots[atual].offsetWidth; dots[atual].classList.add('is-active'); }
      if (leg) leg.textContent = slides[atual].getAttribute('data-legenda') || '';
    }
    function agenda() { clearInterval(timer); if (!pausado && visivel && !document.hidden) timer = setInterval(function () { vai(atual + 1); }, ms); }
    function atualizaBtn() {
      if (!btn) return;
      box.classList.toggle('is-paused', pausado);
      btn.setAttribute('aria-label', pausado ? 'Retomar troca de fotos' : 'Pausar troca de fotos');
      $('use', btn).setAttribute('href', pausado ? '#i-play' : '#i-pause');
    }
    if (btn) btn.addEventListener('click', function () { pausado = !pausado; atualizaBtn(); agenda(); });
    document.addEventListener('visibilitychange', agenda);
    if (temIO) new IntersectionObserver(function (e) { visivel = e[0].isIntersecting; agenda(); }).observe(show);
    // pré-carrega a próxima foto depois da primeira pintura
    window.addEventListener('load', function () { setTimeout(function () { slides.forEach(function (s) { var im = $('img', s); if (im) im.loading = 'eager'; }); }, 2500); });
    atualizaBtn(); agenda();
  });

  /* ---------- Trilhos (carrosséis horizontais) ---------- */
  $$('[data-rail]').forEach(function (rail) {
    var id = rail.getAttribute('data-rail');
    var prev = $('[data-rail-prev="' + id + '"]'), next = $('[data-rail-next="' + id + '"]'), prog = $('[data-rail-progress="' + id + '"]');
    function passo() { var li = rail.firstElementChild; return li ? li.getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || 20) : 300; }
    function atualiza() {
      var max = rail.scrollWidth - rail.clientWidth;
      if (prev) prev.disabled = rail.scrollLeft <= 4;
      if (next) next.disabled = rail.scrollLeft >= max - 4;
      if (prog) { var r = rail.clientWidth / rail.scrollWidth; prog.style.width = (r * 100) + '%'; prog.style.marginLeft = (rail.scrollLeft / rail.scrollWidth * 100) + '%'; }
    }
    if (prev) prev.addEventListener('click', function () { rail.scrollBy({ left: -passo(), behavior: reduz ? 'auto' : 'smooth' }); });
    if (next) next.addEventListener('click', function () { rail.scrollBy({ left: passo(), behavior: reduz ? 'auto' : 'smooth' }); });
    rail.addEventListener('scroll', atualiza, { passive: true });
    window.addEventListener('resize', atualiza);
    rail.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); rail.scrollBy({ left: passo(), behavior: 'smooth' }); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); rail.scrollBy({ left: -passo(), behavior: 'smooth' }); }
    });
    atualiza();
  });

  /* ---------- Vídeo em loop (sem som) ---------- */
  $$('video[data-autoloop]').forEach(function (v) {
    var btn = v.closest('.piscina-media') && $('[data-loop-toggle]', v.closest('.piscina-media'));
    var querTocar = !reduz && !economia;
    function setBtn() { if (!btn) return; var tocando = !v.paused; btn.setAttribute('aria-label', tocando ? 'Pausar vídeo' : 'Reproduzir vídeo'); $('use', btn).setAttribute('href', tocando ? '#i-pause' : '#i-play'); }
    v.addEventListener('play', setBtn); v.addEventListener('pause', setBtn);
    if (btn) btn.addEventListener('click', function () { if (v.paused) { querTocar = true; v.play().catch(function () {}); track('video_loop_play'); } else { querTocar = false; v.pause(); } });
    if (temIO) new IntersectionObserver(function (e) {
      if (e[0].isIntersecting && querTocar) v.play().catch(function () {}); else if (!e[0].isIntersecting) v.pause();
    }, { threshold: 0.3 }).observe(v);
    setBtn();
  });

  /* ---------- Eventos: prévia de foto ---------- */
  $$('[data-eventos]').forEach(function (box) {
    var rows = $$('.ev-row', box), figs = $$('.ev-stage figure', box);
    function ativa(i) { rows.forEach(function (r, k) { r.classList.toggle('is-active', k === i); }); figs.forEach(function (f, k) { f.classList.toggle('is-active', k === i); }); }
    rows.forEach(function (r, i) { r.addEventListener('mouseenter', function () { ativa(i); }); r.addEventListener('focusin', function () { ativa(i); }); });
  });

  /* ---------- Galeria: filtros ---------- */
  $$('[data-filtros]').forEach(function (barra) {
    var alvo = $(barra.getAttribute('data-filtros'));
    var tiles = $$('[data-cat]', alvo);
    $$('[data-filtro]', barra).forEach(function (b) {
      var f = b.getAttribute('data-filtro');
      var n = f === 'todas' ? tiles.length : tiles.filter(function (t) { return t.getAttribute('data-cat').split(' ').indexOf(f) > -1; }).length;
      var span = $('.n', b); if (span) span.textContent = n;
      b.addEventListener('click', function () {
        $$('[data-filtro]', barra).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        tiles.forEach(function (t) { t.hidden = !(f === 'todas' || t.getAttribute('data-cat').split(' ').indexOf(f) > -1); });
        track('galeria_filtro', { filtro: f });
      });
    });
  });

  /* ---------- Lightbox ---------- */
  var lb = $('[data-lightbox]');
  if (lb && typeof lb.showModal === 'function') {
    var lbImg = $('[data-lb-img]', lb), lbCap = $('[data-lb-cap]', lb), lbCount = $('[data-lb-count]', lb);
    var lista = [], idx = 0, origemFoco = null;
    function mostrar(i) {
      idx = (i + lista.length) % lista.length;
      var t = lista[idx], im = $('img', t);
      lbImg.src = t.getAttribute('data-full'); lbImg.alt = im ? im.alt : '';
      lbCap.textContent = t.getAttribute('data-cap') || (im ? im.alt : '');
      lbCount.textContent = (idx + 1) + ' de ' + lista.length;
    }
    document.addEventListener('click', function (e) {
      var t = e.target.closest && e.target.closest('[data-lb]');
      if (!t) return;
      var grupo = t.closest('[data-galeria]') || document;
      lista = $$('[data-lb]', grupo).filter(function (x) { return !x.hidden; });
      origemFoco = t; mostrar(lista.indexOf(t)); lb.showModal(); track('galeria_ampliar');
    });
    $('[data-lb-prev]', lb).addEventListener('click', function () { mostrar(idx - 1); });
    $('[data-lb-next]', lb).addEventListener('click', function () { mostrar(idx + 1); });
    $('[data-lb-close]', lb).addEventListener('click', function () { lb.close(); });
    lb.addEventListener('close', function () { lbImg.src = 'data:,'; if (origemFoco) origemFoco.focus(); });
    lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') mostrar(idx + 1); if (e.key === 'ArrowLeft') mostrar(idx - 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('lb-stage')) lb.close(); });
    var x0 = null;
    lb.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    lb.addEventListener('pointerup', function (e) { if (x0 === null) return; var dx = e.clientX - x0; if (Math.abs(dx) > 50) mostrar(idx + (dx < 0 ? 1 : -1)); x0 = null; });
  }

  /* ---------- Vídeos sob demanda ---------- */
  $$('[data-video-src]').forEach(function (b) {
    b.addEventListener('click', function () {
      var frame = b.closest('.video-frame');
      var v = document.createElement('video');
      v.src = b.getAttribute('data-video-src'); v.controls = true; v.playsInline = true; v.preload = 'auto';
      v.poster = b.getAttribute('data-poster') || '';
      v.setAttribute('aria-label', b.getAttribute('aria-label') || 'Vídeo do Espaço Bora Bora');
      frame.innerHTML = ''; frame.appendChild(v);
      v.play().catch(function () {}); v.focus();
      track('video_play', { video: v.src.split('/').pop() });
    });
  });

  /* ---------- Mapa sob demanda e endereço ---------- */
  var enderecoTxt = CFG.endereco ? CFG.endereco.linha + ', ' + CFG.endereco.cidade + ' - ' + CFG.endereco.estado : '';
  $$('[data-mostrar-mapa]').forEach(function (b) {
    b.addEventListener('click', function () {
      var box = b.closest('[data-mapa]');
      var f = document.createElement('iframe');
      f.src = 'https://www.google.com/maps?q=' + encodeURIComponent(CFG.mapa && CFG.mapa.busca || enderecoTxt) + '&output=embed';
      f.title = 'Mapa: ' + enderecoTxt; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade'; f.allowFullscreen = true;
      box.appendChild(f); b.closest('.map-cta').remove(); track('mapa_carregado');
    });
  });
  if (CFG.mapa && CFG.mapa.link) $$('[data-mapa-link]').forEach(function (a) { a.href = CFG.mapa.link; });
  $$('[data-copiar-endereco]').forEach(function (b) {
    b.addEventListener('click', function () { copiar('Espaço Bora Bora · ' + enderecoTxt, 'Endereço copiado.'); track('endereco_copiado'); });
  });

  /* ---------- Barra fixa do celular ---------- */
  var barra = $('[data-mobile-bar]');
  if (barra && temIO) {
    var ocultos = new Set();
    var obsBarra = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) ocultos.add(en.target); else ocultos.delete(en.target); });
      barra.classList.toggle('is-hidden', ocultos.size > 0);
    }, { threshold: 0.05 });
    $$('#consulta, [data-footer]').forEach(function (a) { obsBarra.observe(a); });
  }

  /* ---------- Formulário de consulta → WhatsApp ---------- */
  var form = $('[data-consulta]');
  if (form) {
    var fuso = CFG.fusoHorario || 'America/Recife';
    var max = Number(CFG.capacidadeMaxima) || 150;
    var hoje = new Intl.DateTimeFormat('en-CA', { timeZone: fuso, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    var F = function (n) { return form.elements[n]; };
    F('data').min = hoje; F('data2').min = hoje; F('convidados').max = max;
    var preview = $('[data-preview]'), status = $('[data-form-status]', form);

    // tipo pré-selecionado (?tipo=Aniversário ou links com data-tipo)
    function selecionaTipo(t) { $$('input[name="tipo"]', form).forEach(function (r) { r.checked = r.value.toLowerCase() === String(t).toLowerCase(); }); }
    try { var tq = new URLSearchParams(location.search).get('tipo'); if (tq) selecionaTipo(tq); } catch (e) {}
    $$('[data-tipo]').forEach(function (a) { a.addEventListener('click', function () { selecionaTipo(a.getAttribute('data-tipo')); atualiza(); }); });

    function partes(iso) { var p = (iso || '').split('-').map(Number); return p.length === 3 && p[0] ? p : null; }
    function dataBR(iso) { var p = partes(iso); return p ? String(p[2]).padStart(2, '0') + '/' + String(p[1]).padStart(2, '0') + '/' + p[0] : ''; }
    function semana(iso) { var p = partes(iso); if (!p) return ''; return new Intl.DateTimeFormat('pt-BR', { weekday: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(p[0], p[1] - 1, p[2]))); }
    function tipo() { var r = $('input[name="tipo"]:checked', form); return r ? r.value : ''; }

    function mensagem() {
      var linhas = [ajustaOrigem('Olá! Vim pelo site do Espaço Bora Bora e gostaria de consultar a disponibilidade de uma data.'), ''];
      var nome = F('nome').value.trim();
      if (nome) linhas.push('*Nome:* ' + nome);
      if (tipo()) linhas.push('*Tipo de evento:* ' + tipo());
      if (F('data').value) linhas.push('*Data desejada:* ' + dataBR(F('data').value) + ' (' + semana(F('data').value) + ')');
      if (F('data2').value) linhas.push('*Data alternativa:* ' + dataBR(F('data2').value) + ' (' + semana(F('data2').value) + ')');
      if (F('convidados').value) linhas.push('*Convidados:* ' + F('convidados').value);
      linhas.push('*Preferência de horário:* ' + F('periodo').value);
      var obs = F('obs').value.trim();
      if (obs) linhas.push('*Observações:* ' + obs);
      if (origemNome) linhas.push('*Origem:* ' + origemNome);
      linhas.push('', CFG.mensagens && CFG.mensagens.aviso || '');
      return linhas.join('\n');
    }
    function preenchido() { return F('nome').value.trim() || tipo() || F('data').value || F('convidados').value; }
    function atualiza() {
      if (!preview) return;
      if (preenchido()) { preview.textContent = mensagem(); preview.classList.remove('is-empty'); }
      else { preview.textContent = 'Preencha o formulário e a sua mensagem aparece aqui, do jeito que vai chegar.'; preview.classList.add('is-empty'); }
      var h = $('[data-dia-semana]', form); if (h) h.textContent = F('data').value ? 'Dia da semana: ' + semana(F('data').value) + '.' : 'A partir de hoje.';
      var h2 = $('[data-dia-semana2]', form); if (h2 && F('data2').value) h2.textContent = 'Dia da semana: ' + semana(F('data2').value) + '.';
    }
    function erro(nome, msg, campo) {
      var e = $('#e-' + nome, form); if (e) e.textContent = msg || '';
      var c = campo || F(nome); if (c && c.setAttribute) c.setAttribute('aria-invalid', msg ? 'true' : 'false');
      return !msg;
    }
    function valida() {
      var ok = true, primeiro = null;
      function reg(res, el) { if (!res) { ok = false; if (!primeiro) primeiro = el; } }
      var nome = F('nome').value.trim();
      reg(erro('nome', nome.length < 2 ? 'Informe o seu nome.' : ''), F('nome'));
      reg(erro('tipo', tipo() ? '' : 'Escolha o tipo de evento.', $('[data-tipos]', form)), $('input[name="tipo"]', form));
      var d = F('data').value;
      reg(erro('data', !d ? 'Escolha a data desejada.' : (d < hoje ? 'Escolha uma data a partir de hoje.' : '')), F('data'));
      var d2 = F('data2').value;
      reg(erro('data2', d2 && d2 < hoje ? 'A data alternativa precisa ser a partir de hoje.' : (d2 && d2 === d ? 'Escolha uma data diferente da desejada.' : '')), F('data2'));
      var n = Number(F('convidados').value);
      reg(erro('convidados', !F('convidados').value ? 'Informe o número de convidados.' : (!Number.isInteger(n) || n < 1 ? 'Use um número inteiro a partir de 1.' : (n > max ? 'A capacidade máxima é de ' + max + ' convidados.' : ''))), F('convidados'));
      reg(erro('ciencia', F('ciencia').checked ? '' : 'Marque a ciência para continuar.'), F('ciencia'));
      return { ok: ok, primeiro: primeiro };
    }
    $$('[data-step]', form).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = Number(F('convidados').value) || 0;
        v = Math.min(max, Math.max(1, v + Number(b.getAttribute('data-step'))));
        if (v === 1 && Number(b.getAttribute('data-step')) > 0) v = 10;
        F('convidados').value = v; atualiza(); if ($('#e-convidados', form).textContent) valida();
      });
    });
    form.addEventListener('input', function (e) { atualiza(); if (e.target.getAttribute('aria-invalid') === 'true') valida(); });
    form.addEventListener('change', atualiza);
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var r = valida();
      if (!r.ok) { status.className = 'full form-status err'; status.textContent = 'Confira os campos destacados.'; if (r.primeiro) r.primeiro.focus(); track('consulta_erro'); return; }
      var url = waURL(mensagem());
      // window.open com "noopener" sempre retorna null; por isso o opener é anulado manualmente.
      var w = window.open(url, '_blank');
      if (w) { try { w.opener = null; } catch (er) {} } else { window.location.href = url; }
      status.className = 'full form-status ok';
      status.textContent = 'Mensagem preparada. Confira no WhatsApp e toque em enviar. Se o aplicativo não abrir, use “Copiar mensagem” e envie para ' + (CFG.whatsappExibicao || 'o nosso WhatsApp') + '.';
      var n = Number(F('convidados').value);
      track('consulta_whatsapp', { tipo_evento: tipo(), faixa_convidados: n <= 50 ? 'ate_50' : (n <= 100 ? '51_100' : '101_150'), origem: origem || 'direto' });
    });
    var bCopiar = $('[data-copiar-msg]', form);
    if (bCopiar) bCopiar.addEventListener('click', function () {
      var r = valida();
      if (!r.ok) { status.className = 'full form-status err'; status.textContent = 'Preencha os campos obrigatórios para copiar a mensagem.'; if (r.primeiro) r.primeiro.focus(); return; }
      copiar(mensagem(), 'Mensagem copiada. Cole no WhatsApp ' + (CFG.whatsappExibicao || '') + '.'); track('consulta_copiar');
    });
    atualiza();
  }
})();
