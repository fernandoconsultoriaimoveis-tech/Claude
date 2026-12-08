/* =========================================================
   FF Investimob – scripts comuns a todas as páginas
   (JavaScript puro). Expõe utilitários em window.FF.
   ========================================================= */
(function () {
  'use strict';

  var WHATSAPP = '5534984044342';
  var IMOVEIS = window.FF_IMOVEIS || [];
  var R = window.FF_ROTULOS || { categorias: {}, tipos: {}, status: {} };

  var ICON = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s-7-6.2-7-12a7 7 0 0114 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    cama: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 18V7M3 13h18v5M21 13a3 3 0 00-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/></svg>',
    banho: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 12h16v3a4 4 0 01-4 4H8a4 4 0 01-4-4v-3zM6 12V5a2 2 0 014 0M7 19l-1 2M17 19l1 2"/></svg>',
    carro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 16V11l2-5h10l2 5v5M5 16h14M5 16v2M19 16v2M3 11h18"/></svg>',
    area: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="4" y="4" width="16" height="16"/><path d="M4 9h3M4 14h3M9 4v3M14 4v3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12l5 5L20 7"/></svg>',
    wpp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><use href="' + (document.querySelector('base') ? location.pathname + location.search : '') + '#i-wpp"/></svg>'
  };

  var brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
  var brl2 = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function precoTxt(i) { return i.preco ? brl.format(i.preco) : 'Sob consulta'; }
  function rotuloPreco(i) { return !i.preco ? 'Valores' : (i.status === 'lancamento' || i.status === 'em-obras' ? 'A partir de' : 'Valor'); }
  function wppLink(msg) { return 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(msg); }
  function urlImovel(i) { return i.url || ('imovel.html?ref=' + encodeURIComponent(i.ref)); }
  function seloPrincipal(i) {
    var ordem = ['lancamento', 'alto-padrao', 'novo', 'usado', 'lote'];
    for (var k = 0; k < ordem.length; k++) if (i.categorias.indexOf(ordem[k]) > -1) return R.categorias[ordem[k]];
    return '';
  }

  /* ---------- Card de imóvel (usado na Home, listagem e semelhantes) ---------- */
  function cardImovel(i) {
    var url = urlImovel(i);
    var qts = i.quartosMax > i.quartos ? i.quartos + ' a ' + i.quartosMax : i.quartos;
    var area = i.areaMax > i.area ? i.area + '–' + i.areaMax : i.area;
    var specs = i.quartos
      ? '<span>' + ICON.cama + qts + ((i.quartosMax || i.quartos) > 1 ? ' qts' : ' qto') + (i.suites ? ' · ' + i.suites + ' st' : '') + '</span>' +
        (i.vagas ? '<span>' + ICON.carro + i.vagas + (i.vagas > 1 ? ' vagas' : ' vaga') + '</span>' : '')
      : '<span>' + ICON.pin + (i.tipo === 'lote' ? (i.condominioNome ? 'Lotes em condomínio' : 'Terreno') : 'Plantas variadas') + '</span>';
    var situacao = i.situacao ? '<span class="selo selo--situacao">' + (i.situacao === 'vendido' ? 'Vendido' : 'Reservado') + '</span>' : '';
    return '<article class="imovel">' +
      '<a href="' + url + '" class="imovel__foto">' +
        '<img loading="lazy" src="' + esc(i.thumb || i.fotos[0]) + '" alt="' + esc(i.titulo + ' – ' + i.bairro + ', ' + i.cidade) + '">' +
        '<span class="selo">' + esc(seloPrincipal(i)) + '</span>' +
        (i.exclusivo ? '<span class="selo selo--aco">Exclusivo</span>' : '') + situacao +
      '</a>' +
      '<div class="imovel__corpo">' +
        '<span class="imovel__local">' + ICON.pin + esc(i.bairro) + ' · ' + esc(i.cidade) + '</span>' +
        '<h3><a href="' + url + '">' + esc(i.titulo) + '</a></h3>' +
        '<div class="imovel__specs">' + specs + (i.area ? '<span>' + ICON.area + area + ' m²</span>' : '') + '</div>' +
        (i.hotsite ? '<a class="imovel__hotsite" href="' + esc(i.hotsite) + '" target="_blank" rel="noopener">' + '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>' + 'Ver fotos, plantas e ficha técnica</a>' : '') +
        '<div class="imovel__rodape">' +
          '<div class="imovel__preco"><small>' + rotuloPreco(i) + '</small>' + precoTxt(i) + '</div>' +
          '<a href="' + url + '" class="link-seta">Detalhes →</a>' +
        '</div>' +
        '<span class="imovel__ref">Ref. ' + esc(i.ref) + (i.lancamento && i.lancamento.construtora ? ' · ' + esc(i.lancamento.construtora) : '') + '</span>' +
      '</div>' +
    '</article>';
  }

  /* ---------- Eventos para GA4 / GTM / Meta Pixel ---------- */
  function track(evento, dados) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: evento }, dados || {}));
    if (typeof window.fbq === 'function' && evento === 'generate_lead') window.fbq('track', 'Lead');
  }

  /* ---------- Links de WhatsApp com mensagem pré-preenchida ---------- */
  function ativarWpp(raiz) {
    (raiz || document).querySelectorAll('.js-wpp').forEach(function (a) {
      if (a.dataset.wppOk) return;
      a.dataset.wppOk = '1';
      a.href = wppLink(a.getAttribute('data-msg') || 'Olá, Fernando! Vim pelo site.');
      a.target = '_blank';
      a.rel = 'noopener';
      a.addEventListener('click', function () { track('whatsapp_click', { pagina: location.pathname }); });
    });
  }

  /* ---------- Máscara de telefone ---------- */
  function mascaraTel(el) {
    el.addEventListener('input', function () {
      var d = el.value.replace(/\D/g, '').slice(0, 11);
      el.value = d.length > 10 ? d.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3')
        : d.length > 6 ? d.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3')
        : d.length > 2 ? d.replace(/(\d{2})(\d{0,5})/, '($1) $2') : d;
    });
  }

  /* ---------- Formulários de lead ----------
     Os dados vão para enviar.php, que manda o contato para
     fernandoconsultoriaimoveis@gmail.com e guarda uma cópia em leads/leads.csv. */
  var inicioPagina = Date.now();
  function ativarForm(form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var msg = form.querySelector('.form__msg');
      var botao = form.querySelector('[type="submit"]');
      if (form.website && form.website.value) return; // honeypot (anti-spam)
      var nome = form.nome.value.trim();
      var fone = form.telefone.value.replace(/\D/g, '');
      if (nome.length < 2 || fone.length < 10 || (form.lgpd && !form.lgpd.checked)) {
        msg.className = 'form__msg erro';
        msg.textContent = 'Preencha seu nome, um WhatsApp válido e aceite a Política de Privacidade.';
        return;
      }
      var concluir = function () {
        track('generate_lead', { form: form.id || 'lead', ref: form.dataset.ref || '' });
        try { sessionStorage.setItem('ff_nome', nome.split(' ')[0]); } catch (e) {}
        window.location.href = 'obrigado.html';
      };
      // Abrindo o arquivo direto no computador (sem servidor): apenas simula o envio
      if (location.protocol === 'file:') { concluir(); return; }

      var dados = new FormData(form);
      dados.append('origem', form.id || 'site');
      dados.append('pagina', location.pathname + location.search);
      dados.append('tempo_ms', String(Date.now() - inicioPagina));
      if (form.dataset.ref) dados.append('ref', form.dataset.ref);
      var textoBotao = botao ? botao.innerHTML : '';
      if (botao) { botao.disabled = true; botao.textContent = 'Enviando…'; }
      msg.className = 'form__msg';
      msg.textContent = '';
      fetch('enviar.php', { method: 'POST', body: dados, headers: { 'Accept': 'application/json' } })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (res) {
          if (res && res.ok) { concluir(); return; }
          throw new Error((res && res.erro) || '');
        })
        .catch(function (err) {
          if (botao) { botao.disabled = false; botao.innerHTML = textoBotao; }
          msg.className = 'form__msg erro';
          msg.innerHTML = esc(err && err.message ? err.message : 'Não foi possível enviar agora.') +
            ' <a href="' + wppLink('Olá, Fernando! Tentei enviar meu contato pelo site, meu nome é ' + nome + '.') + '" target="_blank" rel="noopener">Chamar no WhatsApp</a>';
        });
    });
  }

  window.FF = {
    imoveis: IMOVEIS, rotulos: R, precoTxt: precoTxt, ICON: ICON, brl: brl, brl2: brl2, esc: esc,
    wppLink: wppLink, urlImovel: urlImovel, seloPrincipal: seloPrincipal,
    cardImovel: cardImovel, track: track, ativarWpp: ativarWpp, ativarForm: ativarForm, mascaraTel: mascaraTel
  };

  /* ---------- Fotos que não carregarem: esconde o ícone de imagem quebrada ---------- */
  document.addEventListener('error', function (e) {
    if (e.target && e.target.tagName === 'IMG') e.target.style.visibility = 'hidden';
  }, true);

  /* ---------- Home: carrossel de destaques ---------- */
  var carrossel = document.getElementById('carrossel-destaques');
  if (carrossel) {
    carrossel.innerHTML = IMOVEIS.filter(function (i) { return i.destaque && i.situacao !== 'vendido'; }).map(cardImovel).join('');
    var passo = function () {
      var card = carrossel.querySelector('.imovel');
      return card ? card.offsetWidth + 20 : 300;
    };
    document.querySelector('.js-prev').addEventListener('click', function () { carrossel.scrollBy({ left: -passo(), behavior: 'smooth' }); });
    document.querySelector('.js-next').addEventListener('click', function () { carrossel.scrollBy({ left: passo(), behavior: 'smooth' }); });
  }

  /* ---------- Lista de lançamentos (página Lançamentos) ---------- */
  /* Mostra todos os empreendimentos que vêm direto da construtora (campo "lancamento"):
     pré-lançamentos, em obras e prontos com unidades em estoque. Filtros na própria página. */
  var gridLanc = document.getElementById('grid-lancamentos');
  if (gridLanc) {
    var POR_VEZ = 12, mostrando = POR_VEZ;
    var ORDEM_FASE = { 'lancamento': 0, 'em-obras': 1, 'pronto': 2 };
    var lancs = IMOVEIS.filter(function (i) {
      return i.situacao !== 'vendido' && (i.lancamento || i.categorias.indexOf('lancamento') > -1 || i.status === 'em-obras' || i.status === 'lancamento');
    }).sort(function (a, b) {
      return (b.destaque - a.destaque) || (ORDEM_FASE[a.status] - ORDEM_FASE[b.status]) || a.titulo.localeCompare(b.titulo, 'pt-BR');
    });
    var fLanc = document.getElementById('lanc-filtros');
    var totalLanc = document.getElementById('lanc-total');
    var maisLanc = document.getElementById('lanc-mais');
    var norm = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
    var unicos = function (fn) {
      return Array.from(new Set(lancs.map(fn).filter(Boolean))).sort(function (a, b) { return a.localeCompare(b, 'pt-BR'); });
    };
    if (fLanc) {
      [['bairro', unicos(function (i) { return i.bairro; })],
       ['construtora', unicos(function (i) { return i.lancamento && i.lancamento.construtora; })]].forEach(function (par) {
        par[1].forEach(function (v) {
          var o = document.createElement('option'); o.value = v; o.textContent = v; fLanc[par[0]].appendChild(o);
        });
      });
      var p = new URLSearchParams(location.search);
      ['q', 'bairro', 'construtora', 'fase', 'tipo', 'quartos'].forEach(function (c) { if (p.get(c)) fLanc[c].value = p.get(c); });
    }
    var desenharLanc = function () {
      var e = {};
      if (fLanc) ['q', 'bairro', 'construtora', 'fase', 'tipo', 'quartos'].forEach(function (c) { e[c] = fLanc[c].value.trim(); });
      var q = norm(e.q);
      var lista = lancs.filter(function (i) {
        if (q && norm([i.ref, i.titulo, i.bairro, i.condominioNome, i.lancamento && i.lancamento.construtora].join(' ')).indexOf(q) < 0) return false;
        if (e.bairro && i.bairro !== e.bairro) return false;
        if (e.construtora && (!i.lancamento || i.lancamento.construtora !== e.construtora)) return false;
        if (e.fase && i.status !== e.fase) return false;
        if (e.tipo && i.tipo !== e.tipo) return false;
        if (e.quartos && (i.quartosMax || i.quartos) < +e.quartos) return false;
        return true;
      });
      if (totalLanc) totalLanc.innerHTML = '<strong>' + lista.length + '</strong> ' + (lista.length === 1 ? 'empreendimento encontrado' : 'empreendimentos encontrados');
      gridLanc.innerHTML = lista.length ? lista.slice(0, mostrando).map(cardImovel).join('')
        : '<div class="vazio" style="grid-column:1/-1"><h3>Nenhum empreendimento com esses filtros</h3><p>Me conte o que você procura: tenho acesso às tabelas de dezenas de construtoras de Uberlândia e faço a busca para você.</p>' +
          '<div class="hero__ctas"><a href="#" class="btn btn--ouro js-wpp" data-msg="Olá, Fernando! Procuro um lançamento em Uberlândia e não encontrei no site. Pode me ajudar?">Buscar com o corretor</a></div></div>';
      if (maisLanc) maisLanc.hidden = lista.length <= mostrando;
      ativarWpp(gridLanc);
    };
    if (fLanc) {
      var aoMudar = function () {
        mostrando = POR_VEZ;
        var p = new URLSearchParams();
        ['q', 'bairro', 'construtora', 'fase', 'tipo', 'quartos'].forEach(function (c) { if (fLanc[c].value.trim()) p.set(c, fLanc[c].value.trim()); });
        history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
        desenharLanc();
      };
      fLanc.addEventListener('input', aoMudar);
      fLanc.addEventListener('submit', function (ev) { ev.preventDefault(); aoMudar(); });
      fLanc.addEventListener('reset', function () { setTimeout(aoMudar, 0); });
    }
    if (maisLanc) maisLanc.addEventListener('click', function () { mostrando += POR_VEZ; desenharLanc(); });
    desenharLanc();
  }

  /* ---------- Campo de envio de fotos: mostra os arquivos escolhidos ---------- */
  document.querySelectorAll('.upload input[type="file"]').forEach(function (inp) {
    inp.addEventListener('change', function () {
      var lista = inp.closest('.upload').querySelector('.upload__lista');
      var n = inp.files.length;
      if (n > 10) { alert('Envie no máximo 10 fotos.'); inp.value = ''; lista.textContent = ''; return; }
      lista.textContent = n ? n + (n > 1 ? ' fotos selecionadas: ' : ' foto selecionada: ') + Array.from(inp.files).map(function (f) { return f.name; }).join(', ') : '';
    });
  });

  document.querySelectorAll('.js-tel').forEach(function (a) {
    a.addEventListener('click', function () { track('phone_click'); });
  });

  /* ---------- Cabeçalho ao rolar ---------- */
  var header = document.getElementById('header');
  function onScroll() { header.classList.toggle('is-scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Menu móvel ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  menuBtn.addEventListener('click', function () {
    var aberto = document.body.classList.toggle('menu-open');
    menuBtn.setAttribute('aria-expanded', aberto);
    menuBtn.setAttribute('aria-label', aberto ? 'Fechar menu' : 'Abrir menu');
  });
  document.querySelectorAll('.mobile-menu a').forEach(function (a) {
    a.addEventListener('click', function () { document.body.classList.remove('menu-open'); menuBtn.setAttribute('aria-expanded', 'false'); });
  });

  /* ---------- Abas da busca (Home) ---------- */
  document.querySelectorAll('.busca__tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.busca__tab').forEach(function (t) { t.classList.remove('is-active'); });
      tab.classList.add('is-active');
      document.getElementById('busca-cat').value = tab.dataset.cat;
    });
  });

  /* ---------- Animações de entrada + contadores ---------- */
  function contar(el) {
    var alvo = +el.dataset.to, ini = null, dur = 1800;
    function frame(t) {
      if (!ini) ini = t;
      var p = Math.min((t - ini) / dur, 1);
      el.textContent = Math.round(alvo * (1 - Math.pow(1 - p, 3))).toLocaleString('pt-BR');
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        e.target.querySelectorAll('.js-count').forEach(contar);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-in'); });
    document.querySelectorAll('.js-count').forEach(function (el) { el.textContent = el.dataset.to; });
  }

  document.querySelectorAll('input[type="tel"]').forEach(mascaraTel);
  document.querySelectorAll('form.js-lead').forEach(ativarForm);
  /* ---------- Página de agradecimento: usa o primeiro nome ---------- */
  var tituloOk = document.getElementById('obrigado-titulo');
  if (tituloOk) {
    try {
      var pn = sessionStorage.getItem('ff_nome');
      if (pn) { tituloOk.textContent = 'Obrigado, ' + pn + '!'; sessionStorage.removeItem('ff_nome'); }
    } catch (e) {}
  }

  /* ---------- Links internos "#secao" (as páginas de imóvel usam <base>) ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href').length < 2) return;
    var alvo = document.getElementById(a.getAttribute('href').slice(1));
    if (!alvo) return;
    e.preventDefault();
    alvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (history.replaceState) history.replaceState(null, '', location.pathname + location.search + a.getAttribute('href'));
  });

  ativarWpp();

  /* ---------- Cookies (LGPD) ---------- */
  var cookies = document.getElementById('cookies');
  try {
    if (!localStorage.getItem('ff_cookies')) cookies.classList.add('is-visible');
  } catch (e) { cookies.classList.add('is-visible'); }
  cookies.querySelectorAll('[data-cookies]').forEach(function (b) {
    b.addEventListener('click', function () {
      try { localStorage.setItem('ff_cookies', b.dataset.cookies); } catch (e) {}
      cookies.classList.remove('is-visible');
      // Se "aceitar": carregar aqui GA4 / Meta Pixel.
    });
  });

  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();
})();
