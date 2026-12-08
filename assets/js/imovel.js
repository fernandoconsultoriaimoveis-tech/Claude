/* =========================================================
   FF Investimob – página do imóvel (modelo dinâmico)
   Endereço: imovel.html?ref=FF101
   Na versão PHP (Etapa 4) o endereço passa a ser amigável:
   /imovel/casa-contemporanea-gavea-sul-ff101
   ========================================================= */
(function () {
  'use strict';
  var FF = window.FF, R = FF.rotulos, I = FF.ICON, esc = FF.esc;
  var app = document.getElementById('imovel-app');
  var ref = (window.FF_REF || new URLSearchParams(location.search).get('ref') || '').toUpperCase();
  var im = FF.imoveis.filter(function (i) { return i.ref === ref; })[0];

  var SVG = {
    seta: function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="' + (d < 0 ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6') + '"/></svg>'; },
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    fb: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v7h4v-7h3l1-4h-4V8.6c0-.4.3-.6.6-.6z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/></svg>',
    fotos: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-8 8"/></svg>'
  };

  /* ---------- Imóvel não encontrado ---------- */
  if (!im) {
    document.title = 'Imóvel não encontrado | FF Investimob';
    app.innerHTML = '<section class="nao-encontrado"><div class="container">' +
      '<span class="eyebrow">Ref. ' + esc(ref || '—') + '</span>' +
      '<h1>Este imóvel não está mais disponível</h1>' +
      '<p>Ele pode ter sido vendido ou retirado do site. Veja outras opções ou fale comigo: posso encontrar algo parecido para você.</p>' +
      '<div class="hero__ctas" style="justify-content:center;margin-top:28px"><a href="imoveis.html" class="btn btn--ouro">Ver imóveis disponíveis</a>' +
      '<a href="#" class="btn btn--contorno js-wpp" data-msg="Olá, Fernando! Procurava o imóvel Ref. ' + esc(ref) + ' no site.">Falar no WhatsApp</a></div>' +
      '</div></section>';
    FF.ativarWpp(app);
    return;
  }

  var url = location.href.split('#')[0];
  var lanc = im.status === 'lancamento' || im.status === 'em-obras';
  var catPrincipal = im.categorias[0];
  var msgWpp = 'Olá, Fernando! Tenho interesse no imóvel Ref. ' + im.ref + ' – ' + im.titulo + ' (' + im.bairro + '). ' + url;

  /* ---------- SEO: título, descrição e dados estruturados ---------- */
  document.title = im.titulo + ' – ' + im.bairro + ', ' + im.cidade + ' | Ref. ' + im.ref;
  var resumo = (R.tipos[im.tipo] + ' à venda no ' + im.bairro + ', ' + im.cidade + '. ' + (im.quartos ? (im.quartosMax > im.quartos ? im.quartos + ' a ' + im.quartosMax : im.quartos) + ' quartos, ' : '') + (im.area ? (im.areaMax > im.area ? im.area + ' a ' + im.areaMax : im.area) + ' m². ' : '') + FF.precoTxt(im) + '. Ref. ' + im.ref + '.');
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', resumo);
  var ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify([{
    '@context': 'https://schema.org', '@type': im.tipo === 'lote' ? 'Place' : 'Residence',
    name: im.titulo, description: resumo, image: im.fotos, url: url,
    address: { '@type': 'PostalAddress', addressLocality: im.cidade, addressRegion: 'MG', addressCountry: 'BR', streetAddress: im.bairro },
    offers: { '@type': 'Offer', price: im.preco || undefined, priceCurrency: 'BRL', availability: im.situacao ? 'https://schema.org/LimitedAvailability' : 'https://schema.org/InStock', seller: { '@type': 'RealEstateAgent', name: 'Fernando Fernandes – FF Investimob' } }
  }, {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Início', item: new URL('index.html', url).href },
      { '@type': 'ListItem', position: 2, name: 'Imóveis', item: new URL('imoveis.html', url).href },
      { '@type': 'ListItem', position: 3, name: im.titulo, item: url }
    ]
  }]);
  document.head.appendChild(ld);

  /* ---------- Blocos de HTML ---------- */
  function lista(itens) {
    return '<ul class="lista-check">' + itens.map(function (t) { return '<li>' + I.check + esc(t) + '</li>'; }).join('') + '</ul>';
  }
  function valor(v) { return v ? FF.brl.format(v) : '—'; }

  var specs = [];
  if (im.quartos) specs.push([I.cama, im.quartosMax > im.quartos ? im.quartos + ' a ' + im.quartosMax : im.quartos, (im.quartosMax || im.quartos) > 1 ? 'Quartos' : 'Quarto']);
  if (im.suites) specs.push([I.cama, im.suites, im.suites > 1 ? 'Suítes' : 'Suíte']);
  if (im.banheiros) specs.push([I.banho, im.banheiros, 'Banheiros']);
  if (im.vagas) specs.push([I.carro, im.vagas, im.vagas > 1 ? 'Vagas' : 'Vaga']);
  if (im.area) specs.push([I.area, (im.areaMax > im.area ? im.area + ' a ' + im.areaMax : im.area) + ' m²', (lanc && !(im.areaMax > im.area) ? 'A partir de · ' : '') + (im.tipo === 'lote' ? 'Área do lote' : 'Área privativa')]);
  if (im.areaTerreno) specs.push([I.area, im.areaTerreno + ' m²', 'Terreno']);

  var fotos = im.fotos;
  var galeria = '<div class="galeria-wrap">' +
    '<div class="galeria galeria--' + Math.min(fotos.length, 5) + '" id="galeria">' +
    fotos.map(function (f, k) {
      return '<button type="button" data-foto="' + k + '" aria-label="Ampliar foto ' + (k + 1) + ' de ' + fotos.length + '">' +
        '<img src="' + esc(f) + '" alt="' + esc(im.titulo) + ' – foto ' + (k + 1) + '"' + (k ? ' loading="lazy"' : ' fetchpriority="high"') + '></button>';
    }).join('') + '</div>' +
    '<span class="galeria__contador" id="galeria-contador">1 / ' + fotos.length + '</span>' +
    (fotos.length > 1 ? '<button type="button" class="btn btn--contorno galeria__todas" data-foto="0">' + SVG.fotos + 'Ver as ' + fotos.length + ' fotos</button>'
      : im.hotsite ? '<a class="btn btn--ouro galeria__todas" href="' + esc(im.hotsite) + '" target="_blank" rel="noopener">' + SVG.fotos + 'Ver fotos e plantas</a>' : '') +
    '</div>';

  var blocoLanc = '';
  if (im.lancamento) {
    var L = im.lancamento;
    blocoLanc = '<div class="bloco"><h2>Sobre o empreendimento</h2>' +
      '<div class="lanc-info">' +
        '<div><small>Construtora</small><strong>' + esc(L.construtora) + '</strong></div>' +
        '<div><small>Previsão de entrega</small><strong>' + esc(L.entrega) + '</strong></div>' +
        '<div><small>Status</small><strong>' + esc(R.status[im.status]) + '</strong></div>' +
      '</div>' +
      (L.obra != null ? '<div class="obra"><small style="color:var(--cinza);font-size:.72rem;letter-spacing:.14em;text-transform:uppercase">Andamento da obra: <strong style="color:#fff">' + L.obra + '%</strong></small><div class="obra__barra" role="progressbar" aria-valuenow="' + L.obra + '" aria-valuemin="0" aria-valuemax="100"><span style="width:' + L.obra + '%"></span></div></div>' : '') +
      (L.condicoes ? '<h3 style="font-size:1.1rem">Condições de pagamento</h3><p style="color:var(--cinza-claro)">' + esc(L.condicoes) + '</p>' : '') +
      (L.plantas && L.plantas.length ? '<h3 style="font-size:1.1rem;margin-top:24px">Plantas</h3><div class="plantas">' + L.plantas.map(function (p, k) {
        return '<figure><button type="button" data-planta="' + k + '" aria-label="Ampliar planta ' + esc(p.nome) + '"><img loading="lazy" src="' + esc(p.img) + '" alt="Planta ' + esc(p.nome) + '"></button><figcaption>' + esc(p.nome) + '</figcaption></figure>';
      }).join('') + '</div>' : '') +
      (im.hotsite ? '<div style="margin-top:22px"><a href="' + esc(im.hotsite) + '" class="btn btn--ouro" target="_blank" rel="noopener">Ver fotos, plantas e ficha técnica</a></div>' : '') +
      '<div style="margin-top:22px"><a href="#" class="btn btn--contorno js-wpp" data-msg="Olá, Fernando! Quero a tabela de preços e o book do empreendimento ' + esc(im.titulo) + ' (Ref. ' + esc(im.ref) + ').">Receber tabela e book completo</a></div>' +
      '</div>';
  }

  var simulador = '<div class="bloco" id="simulador"><h2>Simule seu financiamento</h2>' +
    '<div class="simulador">' +
      '<form class="simulador__campos" id="form-sim" novalidate>' +
        '<div class="campo"><label for="s-valor">Valor do imóvel (R$)</label><input id="s-valor" type="number" min="0" step="1000" value="' + (im.preco || 600000) + '"></div>' +
        '<div class="campo"><label for="s-entrada">Entrada (R$)</label><input id="s-entrada" type="number" min="0" step="1000" value="' + Math.round((im.preco || 600000) * 0.2) + '"></div>' +
        '<div class="campo"><label for="s-prazo">Prazo</label><select id="s-prazo">' +
          [10, 15, 20, 25, 30, 35].map(function (a) { return '<option value="' + a + '"' + (a === 30 ? ' selected' : '') + '>' + a + ' anos (' + a * 12 + ' meses)</option>'; }).join('') +
        '</select></div>' +
        '<div class="campo"><label for="s-taxa">Juros (% ao ano)</label><input id="s-taxa" type="number" min="0" max="30" step="0.1" value="11.5"></div>' +
      '</form>' +
      '<div class="simulador__res" aria-live="polite">' +
        '<div><small>Valor financiado</small><strong id="r-fin">—</strong></div>' +
        '<div class="destaque"><small>1ª parcela (SAC)</small><strong id="r-sac">—</strong></div>' +
        '<div><small>Parcela fixa (PRICE)</small><strong id="r-price">—</strong></div>' +
      '</div>' +
      '<p class="nota" id="r-nota"></p>' +
      '<p class="nota">Simulação aproximada, sem seguros obrigatórios (MIP e DFI) nem taxas bancárias. Os valores reais dependem da análise de crédito do banco.</p>' +
      '<a href="#" class="btn btn--ouro js-wpp" style="margin-top:10px" data-msg="Olá, Fernando! Quero uma simulação de financiamento oficial para o imóvel Ref. ' + esc(im.ref) + '.">Quero uma simulação oficial</a>' +
    '</div></div>';

  var compartilhar = '<div class="compartilhar"><span>Compartilhar</span>' +
    '<a href="https://wa.me/?text=' + encodeURIComponent(im.titulo + ' – ' + FF.precoTxt(im) + ' ' + url) + '" target="_blank" rel="noopener" aria-label="Compartilhar no WhatsApp">' + I.wpp + '</a>' +
    '<a href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + '" target="_blank" rel="noopener" aria-label="Compartilhar no Facebook">' + SVG.fb + '</a>' +
    '<button type="button" id="copiar-link" aria-label="Copiar link">' + SVG.link + '</button>' +
    '</div>';

  var aside = '<aside class="detalhe__aside">' +
    '<div class="aside-card" id="interesse">' +
      '<div class="corretor" style="margin-bottom:20px"><img src="assets/img/logo-200.png" alt=""><div><strong>Fernando Fernandes</strong><span>Corretor · CRECI-MG 21.927</span></div></div>' +
      '<h3>Tenho interesse</h3><p>Agende uma visita ou tire suas dúvidas sobre o imóvel Ref. ' + esc(im.ref) + '.</p>' +
      '<form class="form js-lead" id="form-interesse" data-ref="' + esc(im.ref) + '" novalidate>' +
        '<input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<input type="hidden" name="ref" value="' + esc(im.ref) + '">' +
        '<div class="campo"><label for="i-nome">Nome *</label><input id="i-nome" name="nome" required autocomplete="name"></div>' +
        '<div class="campo"><label for="i-tel">WhatsApp *</label><input id="i-tel" name="telefone" type="tel" required inputmode="tel" placeholder="(34) 90000-0000" autocomplete="tel"></div>' +
        '<div class="campo"><label for="i-email">E-mail</label><input id="i-email" name="email" type="email" autocomplete="email"></div>' +
        '<div class="campo"><label for="i-msg">Mensagem</label><textarea id="i-msg" name="mensagem" style="min-height:90px">Olá! Tenho interesse no imóvel Ref. ' + esc(im.ref) + ' e gostaria de mais informações.</textarea></div>' +
        '<label class="lgpd"><input type="checkbox" name="lgpd" required> <span>Concordo em ser contatado e com a <a href="privacidade.html">Política de Privacidade</a>.</span></label>' +
        '<div class="form__msg" role="status" aria-live="polite"></div>' +
        '<button class="btn btn--ouro btn--bloco" type="submit">Enviar interesse</button>' +
      '</form>' +
      '<div style="display:flex;align-items:center;gap:12px;margin:16px 0;color:var(--cinza);font-size:.74rem"><span style="flex:1;height:1px;background:var(--linha)"></span>ou<span style="flex:1;height:1px;background:var(--linha)"></span></div>' +
      '<a href="#" class="btn btn--wpp btn--bloco js-wpp" data-msg="' + esc(msgWpp) + '">' + I.wpp + 'Conversar no WhatsApp</a>' +
    '</div>' +
    '<div class="aside-card" style="padding:18px 22px">' + compartilhar + '</div>' +
  '</aside>';

  var semelhantes = FF.imoveis.filter(function (i) {
    return i.ref !== im.ref && i.situacao !== 'vendido' &&
      (i.tipo === im.tipo || i.categorias.some(function (c) { return im.categorias.indexOf(c) > -1; }));
  }).sort(function (a, b) { return Math.abs(a.preco - im.preco) - Math.abs(b.preco - im.preco); }).slice(0, 3);

  app.innerHTML =
    '<section class="imovel-topo"><div class="container">' +
      '<nav aria-label="Você está em"><ol class="breadcrumb">' +
        '<li><a href="index.html">Início</a></li><li><a href="imoveis.html">Imóveis</a></li>' +
        '<li><a href="imoveis.html?categoria=' + esc(catPrincipal) + '">' + esc(R.categorias[catPrincipal]) + '</a></li>' +
        '<li aria-current="page">Ref. ' + esc(im.ref) + '</li></ol></nav>' +
      '<div class="imovel-topo__linha"><div>' +
        '<div class="selos-inline">' + im.categorias.map(function (c) { return '<span class="selo">' + esc(R.categorias[c]) + '</span>'; }).join('') +
          (im.exclusivo ? '<span class="selo selo--aco">Exclusivo</span>' : '') +
          (im.situacao ? '<span class="selo selo--situacao" style="position:static">' + (im.situacao === 'vendido' ? 'Vendido' : 'Reservado') + '</span>' : '') + '</div>' +
        '<h1>' + esc(im.titulo) + '</h1>' +
        '<span class="imovel__local">' + I.pin + esc(im.bairro) + ' · ' + esc(im.cidade) + '/MG' + (im.condominioNome ? ' · ' + esc(im.condominioNome) : '') + ' · Ref. ' + esc(im.ref) + '</span>' +
      '</div><div class="preco-topo"><small>' + (!im.preco ? 'Valores' : lanc ? 'A partir de' : 'Valor de venda') + '</small><strong class="aco-text">' + FF.precoTxt(im) + '</strong></div></div>' +
    '</div></section>' +
    '<div class="container">' + galeria + '</div>' +
    '<div class="container detalhe"><div>' +
      '<div class="specs-box">' + specs.map(function (s) { return '<div>' + s[0] + '<p style="margin:0"><strong>' + s[1] + '</strong><span>' + s[2] + '</span></p></div>'; }).join('') + '</div>' +
      '<div class="bloco descricao"><h2>Sobre o imóvel</h2>' + im.descricao.split(/\n\n+/).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') + '</div>' +
      '<div class="bloco"><h2>Valores e informações</h2><dl class="valores" style="margin:0">' +
        '<div><dt>' + (!im.preco ? 'Valores' : lanc ? 'Valor a partir de' : 'Valor de venda') + '</dt><dd>' + FF.precoTxt(im) + '</dd></div>' +
        '<div><dt>Condomínio (mensal)</dt><dd>' + valor(im.condominio) + '</dd></div>' +
        '<div><dt>IPTU (mensal)</dt><dd>' + valor(im.iptu) + '</dd></div>' +
        '<div><dt>Tipo</dt><dd>' + esc(R.tipos[im.tipo]) + '</dd></div>' +
        '<div><dt>Situação</dt><dd>' + esc(R.status[im.status]) + '</dd></div>' +
        '<div><dt>Código</dt><dd>' + esc(im.ref) + '</dd></div>' +
      '</dl></div>' +
      (im.caracteristicas && im.caracteristicas.length ? '<div class="bloco"><h2>Características</h2>' + lista(im.caracteristicas) + '</div>' : '') +
      (im.lazer && im.lazer.length ? '<div class="bloco"><h2>Lazer e infraestrutura</h2>' + lista(im.lazer) + '</div>' : '') +
      blocoLanc +
      '<div class="bloco"><h2>Localização</h2><div class="mapa"><iframe loading="lazy" title="Mapa da região do imóvel" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' +
        encodeURIComponent(im.bairro + ', ' + im.cidade + ' - MG') + '&z=14&output=embed"></iframe></div>' +
        '<p class="nota">Localização aproximada, mostrando a região. O endereço exato é informado no agendamento da visita.</p></div>' +
      simulador +
    '</div>' + aside + '</div>' +
    (semelhantes.length ? '<section class="section section--alt" aria-labelledby="sem-titulo" style="padding:80px 0"><div class="container">' +
      '<div class="section-head"><span class="eyebrow">Você também pode gostar</span><h2 id="sem-titulo">Imóveis semelhantes</h2></div>' +
      '<div class="grid-imoveis" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">' + semelhantes.map(FF.cardImovel).join('') + '</div></div></section>' : '') +
    '<div class="barra-mobile"><a href="#interesse" class="btn btn--contorno">Tenho interesse</a><a href="#" class="btn btn--wpp js-wpp" data-msg="' + esc(msgWpp) + '">' + I.wpp + 'WhatsApp</a></div>' +
    '<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="Fotos do imóvel">' +
      '<button type="button" class="lightbox__fechar" aria-label="Fechar">' + SVG.x + '</button>' +
      '<button type="button" class="lightbox__ant" aria-label="Foto anterior">' + SVG.seta(-1) + '</button>' +
      '<img alt="">' +
      '<button type="button" class="lightbox__prox" aria-label="Próxima foto">' + SVG.seta(1) + '</button>' +
      '<div class="lightbox__info"></div>' +
    '</div>';

  document.body.classList.add('tem-barra-mobile');
  FF.ativarWpp(app);
  app.querySelectorAll('input[type="tel"]').forEach(FF.mascaraTel);
  FF.ativarForm(document.getElementById('form-interesse'));

  /* ---------- Galeria: contador no celular ---------- */
  var gal = document.getElementById('galeria');
  var cont = document.getElementById('galeria-contador');
  gal.addEventListener('scroll', function () {
    cont.textContent = (Math.round(gal.scrollLeft / gal.clientWidth) + 1) + ' / ' + fotos.length;
  }, { passive: true });

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById('lightbox');
  var lbImg = lb.querySelector('img');
  var lbInfo = lb.querySelector('.lightbox__info');
  var lbLista = [], lbIdx = 0, ultimoFoco = null;
  function lbMostrar() {
    lbImg.src = lbLista[lbIdx].src;
    lbImg.alt = lbLista[lbIdx].alt;
    lbInfo.textContent = lbLista[lbIdx].alt + ' · ' + (lbIdx + 1) + ' / ' + lbLista.length;
    lb.querySelector('.lightbox__ant').style.display = lb.querySelector('.lightbox__prox').style.display = lbLista.length > 1 ? '' : 'none';
  }
  function lbAbrir(listaFotos, idx) {
    lbLista = listaFotos; lbIdx = idx; ultimoFoco = document.activeElement;
    lbMostrar(); lb.classList.add('is-open'); document.body.style.overflow = 'hidden';
    lb.querySelector('.lightbox__fechar').focus();
  }
  function lbFechar() { lb.classList.remove('is-open'); document.body.style.overflow = ''; if (ultimoFoco) ultimoFoco.focus(); }
  function lbIr(d) { lbIdx = (lbIdx + d + lbLista.length) % lbLista.length; lbMostrar(); }

  var listaFotos = fotos.map(function (f, k) { return { src: f, alt: im.titulo + ' – foto ' + (k + 1) }; });
  var listaPlantas = im.lancamento && im.lancamento.plantas ? im.lancamento.plantas.map(function (p) { return { src: p.img, alt: 'Planta ' + p.nome }; }) : [];
  app.addEventListener('click', function (ev) {
    var f = ev.target.closest('[data-foto]');
    if (f) return lbAbrir(listaFotos, +f.dataset.foto);
    var p = ev.target.closest('[data-planta]');
    if (p) return lbAbrir(listaPlantas, +p.dataset.planta);
  });
  lb.querySelector('.lightbox__fechar').addEventListener('click', lbFechar);
  lb.querySelector('.lightbox__ant').addEventListener('click', function () { lbIr(-1); });
  lb.querySelector('.lightbox__prox').addEventListener('click', function () { lbIr(1); });
  lb.addEventListener('click', function (ev) { if (ev.target === lb) lbFechar(); });
  document.addEventListener('keydown', function (ev) {
    if (!lb.classList.contains('is-open')) return;
    if (ev.key === 'Escape') lbFechar();
    if (ev.key === 'ArrowLeft') lbIr(-1);
    if (ev.key === 'ArrowRight') lbIr(1);
  });
  var x0 = null;
  lb.addEventListener('touchstart', function (ev) { x0 = ev.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (ev) {
    if (x0 === null) return;
    var dx = ev.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) lbIr(dx < 0 ? 1 : -1);
    x0 = null;
  });

  /* ---------- Simulador de financiamento (SAC e PRICE) ---------- */
  function simular() {
    var valorImovel = +document.getElementById('s-valor').value || 0;
    var entrada = +document.getElementById('s-entrada').value || 0;
    var n = (+document.getElementById('s-prazo').value || 30) * 12;
    var taxaAno = (+document.getElementById('s-taxa').value || 0) / 100;
    var i = Math.pow(1 + taxaAno, 1 / 12) - 1; // taxa mensal equivalente
    var pv = Math.max(0, valorImovel - entrada);
    var nota = document.getElementById('r-nota');

    if (!pv) {
      ['r-fin', 'r-sac', 'r-price'].forEach(function (id) { document.getElementById(id).textContent = '—'; });
      nota.textContent = 'Informe um valor de entrada menor que o valor do imóvel.';
      return;
    }
    var price = i ? pv * i / (1 - Math.pow(1 + i, -n)) : pv / n;
    var amort = pv / n;
    var sac1 = amort + pv * i;
    var sacN = amort + amort * i;
    document.getElementById('r-fin').textContent = FF.brl.format(pv);
    document.getElementById('r-sac').textContent = FF.brl2.format(sac1);
    document.getElementById('r-price').textContent = FF.brl2.format(price);
    nota.innerHTML = 'No SAC as parcelas caem até <strong style="color:#fff">' + FF.brl2.format(sacN) + '</strong> na última. ' +
      'Entrada de ' + Math.round(entrada / valorImovel * 100) + '%. ' +
      'Renda familiar recomendada: cerca de <strong style="color:#fff">' + FF.brl.format(sac1 / 0.3) + '</strong> (parcela de até 30% da renda).';
  }
  document.getElementById('form-sim').addEventListener('input', simular);
  document.getElementById('form-sim').addEventListener('submit', function (e) { e.preventDefault(); });
  simular();

  /* ---------- Copiar link ---------- */
  document.getElementById('copiar-link').addEventListener('click', function () {
    var b = this;
    var ok = function () { b.style.borderColor = 'var(--dourado)'; b.style.color = 'var(--dourado)'; b.setAttribute('aria-label', 'Link copiado!'); b.title = 'Link copiado!'; };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(ok, function () { prompt('Copie o link:', url); });
    else prompt('Copie o link:', url);
  });

  FF.track('view_item', { ref: im.ref, valor: im.preco });
})();
