/* =========================================================
   FF Investimob – página de listagem de imóveis
   Filtros, ordenação e paginação. Os filtros ficam no endereço
   da página (ex.: imoveis.html?categoria=lote&quartos=3), então
   a busca da Home e os links do menu já chegam filtrados.
   ========================================================= */
(function () {
  'use strict';
  var FF = window.FF;
  var R = FF.rotulos;
  var POR_PAGINA = 6;

  var form = document.getElementById('form-filtros');
  var grid = document.getElementById('grid-imoveis');
  var total = document.getElementById('lista-total');
  var ativos = document.getElementById('filtros-ativos');
  var pag = document.getElementById('paginacao');
  var ordem = document.getElementById('ordem');
  var painel = document.getElementById('filtros');

  // Campos com "chips" (botões 1+, 2+, 3+...)
  var CHIPS = ['quartos', 'suites', 'vagas'];
  var CAMPOS = ['q', 'categoria', 'tipo', 'bairro', 'status', 'finalidade', 'pmin', 'pmax', 'amin'].concat(CHIPS);

  /* ---------- Preenche os selects com base nos imóveis cadastrados ---------- */
  function preencher(sel, valores) {
    valores.forEach(function (v) {
      var o = document.createElement('option');
      o.value = v[0]; o.textContent = v[1];
      sel.appendChild(o);
    });
  }
  var bairros = Array.from(new Set(FF.imoveis.map(function (i) { return i.bairro; }))).sort(function (a, b) { return a.localeCompare(b, 'pt-BR'); });
  preencher(form.bairro, bairros.map(function (b) { return [b, b]; }));
  preencher(form.categoria, Object.keys(R.categorias).map(function (k) { return [k, R.categorias[k]]; }));
  preencher(form.tipo, Object.keys(R.tipos).map(function (k) { return [k, R.tipos[k]]; }));
  preencher(form.status, Object.keys(R.status).map(function (k) { return [k, R.status[k]]; }));

  /* ---------- Estado <-> endereço da página ---------- */
  function lerURL() {
    var p = new URLSearchParams(location.search);
    var e = {};
    CAMPOS.forEach(function (c) { e[c] = p.get(c) || ''; });
    // Compatibilidade com a busca da Home: preco=500000-1000000
    if (p.get('preco')) {
      var f = p.get('preco').split('-');
      e.pmin = e.pmin || f[0] || '';
      e.pmax = e.pmax || f[1] || '';
    }
    e.ordem = p.get('ordem') || 'recentes';
    e.pagina = Math.max(1, parseInt(p.get('pagina'), 10) || 1);
    return e;
  }
  function gravarURL(e) {
    var p = new URLSearchParams();
    CAMPOS.forEach(function (c) { if (e[c]) p.set(c, e[c]); });
    if (e.ordem !== 'recentes') p.set('ordem', e.ordem);
    if (e.pagina > 1) p.set('pagina', e.pagina);
    var qs = p.toString();
    history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
  }
  function estadoParaForm(e) {
    CAMPOS.forEach(function (c) {
      if (CHIPS.indexOf(c) > -1) {
        form.querySelectorAll('[data-chip="' + c + '"]').forEach(function (b) {
          b.classList.toggle('is-active', b.dataset.valor === e[c]);
          b.setAttribute('aria-pressed', b.dataset.valor === e[c]);
        });
      } else if (form[c]) form[c].value = e[c];
    });
    ordem.value = e.ordem;
  }
  function formParaEstado() {
    var e = { ordem: ordem.value, pagina: 1 };
    CAMPOS.forEach(function (c) {
      if (CHIPS.indexOf(c) > -1) {
        var b = form.querySelector('[data-chip="' + c + '"].is-active');
        e[c] = b ? b.dataset.valor : '';
      } else e[c] = (form[c].value || '').trim();
    });
    return e;
  }

  /* ---------- Filtragem ---------- */
  function normalizar(s) { return String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  function filtrar(e) {
    var q = normalizar(e.q);
    return FF.imoveis.filter(function (i) {
      if (i.situacao === 'vendido') return false;
      if (q && normalizar([i.ref, i.titulo, i.bairro, i.condominioNome, R.tipos[i.tipo], i.lancamento && i.lancamento.construtora].join(' ')).indexOf(q) < 0) return false;
      if (e.categoria && i.categorias.indexOf(e.categoria) < 0) return false;
      if (e.tipo && i.tipo !== e.tipo) return false;
      if (e.bairro && i.bairro !== e.bairro) return false;
      if (e.status && i.status !== e.status) return false;
      if (e.finalidade && i.finalidade.indexOf(e.finalidade) < 0) return false;
      if (e.pmin && i.preco && i.preco < +e.pmin) return false; // preço 0 = sob consulta: não some da busca
      if (e.pmax && i.preco && i.preco > +e.pmax) return false;
      if (e.amin && (i.areaMax || i.area) < +e.amin) return false;
      if (e.quartos && (i.quartosMax || i.quartos) < +e.quartos) return false;
      if (e.suites && i.suites < +e.suites) return false;
      if (e.vagas && i.vagas < +e.vagas) return false;
      return true;
    });
  }
  function ordenar(lista, o) {
    var f = {
      'recentes': function (a, b) { return b.data.localeCompare(a.data); },
      'menor-preco': function (a, b) { return a.preco - b.preco; },
      'maior-preco': function (a, b) { return b.preco - a.preco; },
      'maior-area': function (a, b) { return b.area - a.area; }
    }[o] || function () { return 0; };
    return lista.slice().sort(f);
  }

  /* ---------- Etiquetas dos filtros ativos ---------- */
  function rotulo(c, v) {
    switch (c) {
      case 'q': return '“' + v + '”';
      case 'categoria': return R.categorias[v] || v;
      case 'tipo': return R.tipos[v] || v;
      case 'status': return R.status[v] || v;
      case 'finalidade': return v === 'morar' ? 'Para morar' : 'Para investir';
      case 'pmin': return 'A partir de ' + FF.brl.format(v);
      case 'pmax': return 'Até ' + FF.brl.format(v);
      case 'amin': return 'A partir de ' + v + ' m²';
      case 'quartos': return v + '+ quartos';
      case 'suites': return v + '+ suítes';
      case 'vagas': return v + '+ vagas';
      default: return v;
    }
  }

  /* ---------- Desenho da página ---------- */
  var estado = lerURL();
  function render(rolar) {
    gravarURL(estado);
    var lista = ordenar(filtrar(estado), estado.ordem);
    var paginas = Math.max(1, Math.ceil(lista.length / POR_PAGINA));
    if (estado.pagina > paginas) estado.pagina = paginas;
    var ini = (estado.pagina - 1) * POR_PAGINA;

    total.innerHTML = '<strong>' + lista.length + '</strong> ' + (lista.length === 1 ? 'imóvel encontrado' : 'imóveis encontrados');

    ativos.innerHTML = CAMPOS.filter(function (c) { return estado[c]; }).map(function (c) {
      return '<button type="button" class="tag-filtro" data-remover="' + c + '" aria-label="Remover filtro ' + FF.esc(rotulo(c, estado[c])) + '">' + FF.esc(rotulo(c, estado[c])) + '</button>';
    }).join('');

    if (!lista.length) {
      grid.innerHTML = '<div class="vazio" style="grid-column:1/-1">' +
        (estado.categoria === 'usado' || estado.categoria === 'novo'
          ? '<h3>Imóveis ' + (estado.categoria === 'usado' ? 'de revenda' : 'prontos para morar') + ' sob consulta</h3>' +
            '<p>Além dos lançamentos, também trabalho com a venda de imóveis novos e de revenda em toda Uberlândia. Muitas dessas oportunidades não são anunciadas: me conte o que você procura e eu faço a busca para você. Quer vender o seu imóvel? <a href="anuncie.html">Anuncie comigo</a>.</p>'
          : '<h3>Nenhum imóvel com esses filtros</h3>' +
            '<p>Muitas oportunidades não chegam a ser anunciadas. Me conte o que você procura e eu faço a busca para você.</p>') +
        '<div class="hero__ctas"><a href="#" class="btn btn--ouro js-wpp" data-msg="Olá, Fernando! Não encontrei no site o imóvel que procuro. Pode me ajudar?">Buscar com o corretor</a>' +
        '<button type="button" class="btn btn--contorno js-limpar">Limpar filtros</button></div></div>';
      FF.ativarWpp(grid);
    } else {
      grid.innerHTML = lista.slice(ini, ini + POR_PAGINA).map(FF.cardImovel).join('');
    }

    var h = '';
    if (paginas > 1) {
      h += '<button type="button" data-pag="' + (estado.pagina - 1) + '"' + (estado.pagina === 1 ? ' disabled' : '') + ' aria-label="Página anterior">←</button>';
      for (var n = 1; n <= paginas; n++) {
        h += '<button type="button" data-pag="' + n + '"' + (n === estado.pagina ? ' aria-current="page"' : '') + '>' + n + '</button>';
      }
      h += '<button type="button" data-pag="' + (estado.pagina + 1) + '"' + (estado.pagina === paginas ? ' disabled' : '') + ' aria-label="Próxima página">→</button>';
    }
    pag.innerHTML = h;

    document.getElementById('btn-ver-resultados').textContent = 'Ver ' + lista.length + (lista.length === 1 ? ' imóvel' : ' imóveis');

    // Título da página conforme o filtro principal (ajuda no compartilhamento)
    var TIT_CAT = { 'lancamento': 'Lançamentos', 'novo': 'Imóveis prontos para morar', 'usado': 'Imóveis de revenda', 'lote': 'Lotes e terrenos', 'alto-padrao': 'Imóveis de alto padrão' };
    var TIT_TIPO = { 'apartamento': 'Apartamentos', 'casa': 'Casas', 'casa-condominio': 'Casas em condomínio', 'cobertura': 'Coberturas', 'lote': 'Lotes e terrenos', 'sala': 'Salas comerciais' };
    var titulo = TIT_CAT[estado.categoria] || TIT_TIPO[estado.tipo] || 'Imóveis à venda';
    document.getElementById('titulo-lista').textContent = titulo + (estado.bairro ? ' – ' + estado.bairro : ' em Uberlândia');

    if (rolar) document.getElementById('topo-lista').scrollIntoView({ behavior: 'smooth' });
  }

  function limpar() {
    estado = { ordem: estado.ordem, pagina: 1 };
    CAMPOS.forEach(function (c) { estado[c] = ''; });
    estadoParaForm(estado);
    render(false);
  }

  /* ---------- Eventos ---------- */
  form.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-chip]');
    if (!b) return;
    var ativo = b.classList.contains('is-active');
    form.querySelectorAll('[data-chip="' + b.dataset.chip + '"]').forEach(function (x) { x.classList.remove('is-active'); x.setAttribute('aria-pressed', 'false'); });
    if (!ativo) { b.classList.add('is-active'); b.setAttribute('aria-pressed', 'true'); }
    estado = formParaEstado(); render(false);
  });
  form.addEventListener('change', function () { estado = formParaEstado(); render(false); });
  var t;
  form.addEventListener('input', function (ev) {
    if (ev.target.tagName !== 'INPUT') return;
    clearTimeout(t);
    t = setTimeout(function () { estado = formParaEstado(); render(false); }, 350);
  });
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    estado = formParaEstado(); render(false);
    fecharPainel();
  });
  ordem.addEventListener('change', function () { estado.ordem = ordem.value; estado.pagina = 1; render(false); });
  ativos.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-remover]');
    if (!b) return;
    estado[b.dataset.remover] = ''; estado.pagina = 1;
    estadoParaForm(estado); render(false);
  });
  pag.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-pag]');
    if (!b || b.disabled) return;
    estado.pagina = +b.dataset.pag; render(true);
  });
  document.addEventListener('click', function (ev) {
    if (ev.target.closest('.js-limpar')) limpar();
  });

  // Painel de filtros no celular
  function abrirPainel() { painel.classList.add('is-open'); document.body.style.overflow = 'hidden'; painel.querySelector('.filtros__fechar').focus(); }
  function fecharPainel() { painel.classList.remove('is-open'); document.body.style.overflow = ''; }
  document.getElementById('abrir-filtros').addEventListener('click', abrirPainel);
  painel.querySelector('.filtros__fechar').addEventListener('click', fecharPainel);
  document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') fecharPainel(); });

  estadoParaForm(estado);
  render(false);
})();
