/* =========================================================
   FF Investimob – cadastro de imóveis
   ---------------------------------------------------------
   ATENÇÃO: os imóveis abaixo são EXEMPLOS FICTÍCIOS para a
   prévia do site. Na versão final (Etapa 4) estes dados virão
   do banco de dados, cadastrados pelo painel /admin.

   Até lá, dá para editar aqui mesmo. Campos:
   ref .......... código único (aparece no site e no WhatsApp)
   categorias ... 'lancamento' | 'novo' | 'usado' | 'lote' | 'alto-padrao'
   tipo ......... 'apartamento' | 'casa' | 'casa-condominio' | 'cobertura' | 'lote' | 'sala'
   status ....... 'lancamento' | 'em-obras' | 'pronto'
   situacao ..... '' | 'reservado' | 'vendido'
   ========================================================= */
(function () {
  var U = function (id, w) {
    return 'https://images.unsplash.com/photo-' + id + '?auto=format&fit=crop&w=' + (w || 1400) + '&q=65';
  };

  window.FF_IMOVEIS = [
    {
      ref: 'FF110', titulo: 'Apartamento no 8º andar com varanda gourmet – abaixo da avaliação do banco',
      tipo: 'apartamento', categorias: ['novo'], status: 'pronto', situacao: '',
      destaque: true, exclusivo: false, finalidade: ['morar', 'investir'], data: '2026-12-04',
      bairro: 'Santa Maria', cidade: 'Uberlândia', condominioNome: '',
      preco: 665000, condominio: 0, iptu: 0,
      quartos: 0, suites: 0, banheiros: 0, vagas: 2, area: 0, andar: 8, /* quartos/suítes/banheiros/área: completar quando tiver os dados */
      thumb: 'assets/img/imoveis/FF110/thumb.jpg',
      fotos: ['assets/img/imoveis/FF110/01-sala.jpg', 'assets/img/imoveis/FF110/02-varanda-gourmet.jpg', 'assets/img/imoveis/FF110/03-anuncio.jpg'],
      descricao: 'Oportunidade imperdível no Bairro Santa Maria! Apartamento avaliado pelo Santander em R$ 900.000,00, à venda por R$ 665.000,00.\n\nUnidade no 8º andar, com sala ampla integrada à varanda gourmet com churrasqueira e vista para a cidade, porcelanato de grande formato e duas vagas de garagem livres. Excelente localização.\n\nValores informados são apenas simulação e estão sujeitos a alteração conforme análise de crédito do banco.',
      caracteristicas: ['8º andar', 'Varanda gourmet com churrasqueira', 'Vista para a cidade', 'Porcelanato de grande formato', '2 vagas livres', 'Avaliado pelo Santander em R$ 900 mil'],
      lazer: []
    },
    {
      ref: 'FF101', titulo: 'Casa contemporânea com piscina e espaço gourmet',
      tipo: 'casa-condominio', categorias: ['alto-padrao', 'novo'], status: 'pronto', situacao: '',
      destaque: true, exclusivo: true, finalidade: ['morar'], data: '2026-11-28',
      bairro: 'Gávea Sul', cidade: 'Uberlândia', condominioNome: 'Condomínio Gávea Paradiso',
      preco: 3850000, condominio: 1350, iptu: 690,
      quartos: 4, suites: 4, banheiros: 6, vagas: 4, area: 420, areaTerreno: 600,
      fotos: [U('1600596542815-ffad4c1539a9'), U('1600585154340-be6161a56a0c'), U('1600607687939-ce8a6c25118c'), U('1600566753190-17f0baa2a6c3'), U('1600210492486-724fe5c67fb0')],
      descricao: 'Residência de arquitetura contemporânea em um dos condomínios mais desejados da Zona Sul de Uberlândia. Pé-direito duplo na sala de estar, integração total com a área gourmet e piscina aquecida, e acabamentos de alto padrão em todos os ambientes.\n\nSão 4 suítes, sendo a master com closet amplo e banheira, escritório, home theater e garagem para 4 carros. Projeto pensado para receber com conforto e privacidade.',
      caracteristicas: ['Pé-direito duplo', 'Piscina aquecida', 'Espaço gourmet com churrasqueira', 'Closet na suíte master', 'Home theater', 'Escritório', 'Energia solar', 'Automação residencial', 'Ar-condicionado em todos os ambientes'],
      lazer: ['Portaria 24h', 'Clube com piscinas', 'Quadras de tênis e beach tennis', 'Academia', 'Trilha de caminhada', 'Playground']
    },
    {
      ref: 'FF102', titulo: 'Apartamento 3 suítes com vista panorâmica',
      tipo: 'apartamento', categorias: ['lancamento', 'alto-padrao'], status: 'lancamento', situacao: '',
      destaque: true, exclusivo: false, finalidade: ['morar', 'investir'], data: '2026-11-25',
      bairro: 'Patrimônio', cidade: 'Uberlândia', condominioNome: 'Residencial Horizonte',
      preco: 1290000, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 4, vagas: 2, area: 142,
      fotos: [U('1545324418-cc1a3fa10c00'), U('1502672260266-1c1ef2d93688'), U('1586023492125-27b2c045efd7'), U('1484154218962-a197022b5858')],
      descricao: 'Lançamento em localização privilegiada no Patrimônio, com acesso rápido às principais vias da Zona Sul. Apartamentos de 142 m² com 3 suítes, varanda gourmet e vista panorâmica.\n\nCondições facilitadas direto com a construtora, com entrada parcelada durante a obra. Excelente opção para morar ou investir com alto potencial de valorização até a entrega.',
      caracteristicas: ['Varanda gourmet', 'Vista panorâmica', 'Infraestrutura para ar-condicionado', 'Fechadura digital', 'Tomadas USB', 'Depósito privativo'],
      lazer: ['Piscina com raia', 'Academia', 'Salão de festas', 'Espaço kids', 'Coworking', 'Pet place'],
      lancamento: {
        construtora: '[Nome da construtora]', entrega: 'Dezembro/2029', obra: 8,
        condicoes: 'Entrada de 10% parcelada em até 12x, mensais durante a obra e saldo financiado na entrega das chaves.',
        plantas: [{ nome: 'Tipo 142 m² – 3 suítes', img: U('1600607687939-ce8a6c25118c', 900) }]
      }
    },
    {
      ref: 'FF103', titulo: 'Cobertura duplex com piscina privativa',
      tipo: 'cobertura', categorias: ['novo', 'alto-padrao'], status: 'pronto', situacao: '',
      destaque: true, exclusivo: false, finalidade: ['morar'], data: '2026-11-20',
      bairro: 'Santa Mônica', cidade: 'Uberlândia', condominioNome: 'Edifício Mirante',
      preco: 1980000, condominio: 1100, iptu: 480,
      quartos: 4, suites: 3, banheiros: 5, vagas: 3, area: 260,
      fotos: [U('1600607687939-ce8a6c25118c'), U('1600210492486-724fe5c67fb0'), U('1493809842364-78817add7ffb'), U('1484154218962-a197022b5858')],
      descricao: 'Cobertura duplex nova, pronta para morar, com piscina privativa, espaço gourmet e terraço com vista para a cidade. No andar inferior, living amplo integrado, cozinha planejada e 4 quartos, sendo 3 suítes.',
      caracteristicas: ['Piscina privativa', 'Terraço', 'Cozinha planejada', 'Espaço gourmet', '3 vagas cobertas'],
      lazer: ['Portaria 24h', 'Academia', 'Salão de festas', 'Piscina']
    },
    {
      ref: 'FF104', titulo: 'Lote plano em condomínio fechado',
      tipo: 'lote', categorias: ['lote'], status: 'pronto', situacao: '',
      destaque: true, exclusivo: false, finalidade: ['morar', 'investir'], data: '2026-11-18',
      bairro: 'Granja Marileusa', cidade: 'Uberlândia', condominioNome: 'Condomínio Granja Marileusa',
      preco: 520000, condominio: 480, iptu: 210,
      quartos: 0, suites: 0, banheiros: 0, vagas: 0, area: 450,
      fotos: [U('1500382017468-9049fed747ef'), U('1564013799919-ab600027ffc6')],
      descricao: 'Lote plano de 450 m², pronto para construir, em bairro planejado e em franca valorização. Infraestrutura completa, segurança 24h e fácil acesso às principais avenidas.',
      caracteristicas: ['Terreno plano', '450 m²', 'Pronto para construir', 'Escritura disponível'],
      lazer: ['Portaria 24h', 'Área verde', 'Ciclovia', 'Praças']
    },
    {
      ref: 'FF105', titulo: 'Casa térrea em condomínio com 3 suítes',
      tipo: 'casa-condominio', categorias: ['usado'], status: 'pronto', situacao: '',
      destaque: true, exclusivo: true, finalidade: ['morar'], data: '2026-11-15',
      bairro: 'Jardim Karaíba', cidade: 'Uberlândia', condominioNome: 'Condomínio Jardim Versailles',
      preco: 1650000, condominio: 890, iptu: 420,
      quartos: 3, suites: 3, banheiros: 4, vagas: 4, area: 280, areaTerreno: 450,
      fotos: [U('1512917774080-9991f1c4c750'), U('1570129477492-45c003edd2be'), U('1600566753190-17f0baa2a6c3'), U('1586023492125-27b2c045efd7')],
      descricao: 'Casa térrea muito bem conservada, com 3 suítes, área gourmet com piscina e jardim. Imóvel de revenda com excelente custo-benefício, pronto para mudar.',
      caracteristicas: ['Térrea', 'Piscina', 'Área gourmet', 'Jardim', 'Armários planejados'],
      lazer: ['Portaria 24h', 'Quadra poliesportiva', 'Salão de festas', 'Playground']
    },
    {
      ref: 'FF106', titulo: 'Apartamento 2 quartos com varanda',
      tipo: 'apartamento', categorias: ['novo'], status: 'pronto', situacao: '',
      destaque: true, exclusivo: false, finalidade: ['morar', 'investir'], data: '2026-11-10',
      bairro: 'Tabajaras', cidade: 'Uberlândia', condominioNome: 'Residencial Tabajaras',
      preco: 640000, condominio: 520, iptu: 160,
      quartos: 2, suites: 1, banheiros: 2, vagas: 2, area: 78,
      fotos: [U('1560448204-e02f11c3d0e2'), U('1522708323590-d24dbb6b0267'), U('1502672260266-1c1ef2d93688')],
      descricao: 'Apartamento novo, nunca habitado, em região central e valorizada. Planta inteligente com varanda, 2 quartos (1 suíte) e 2 vagas. Ótimo para morar ou para renda com locação.',
      caracteristicas: ['Varanda', 'Nunca habitado', '2 vagas', 'Elevador'],
      lazer: ['Academia', 'Salão de festas', 'Piscina']
    },
    {
      ref: 'FF107', titulo: 'Casa de alto padrão com 5 suítes',
      tipo: 'casa-condominio', categorias: ['alto-padrao', 'usado'], status: 'pronto', situacao: 'reservado',
      destaque: false, exclusivo: false, finalidade: ['morar'], data: '2026-11-05',
      bairro: 'Morada da Colina', cidade: 'Uberlândia', condominioNome: '',
      preco: 4900000, condominio: 0, iptu: 950,
      quartos: 5, suites: 5, banheiros: 7, vagas: 6, area: 580, areaTerreno: 900,
      fotos: [U('1613490493576-7fde63acd811'), U('1605276374104-dee2a0ed3cd6'), U('1600210492486-724fe5c67fb0')],
      descricao: 'Residência ampla em um dos bairros mais tradicionais da cidade, com 5 suítes, piscina com deck, sauna e espaço gourmet completo.',
      caracteristicas: ['5 suítes', 'Piscina com deck', 'Sauna', 'Adega', 'Escritório'],
      lazer: []
    },
    {
      ref: 'FF108', titulo: 'Studio para investimento próximo à UFU',
      tipo: 'apartamento', categorias: ['lancamento'], status: 'em-obras', situacao: '',
      destaque: false, exclusivo: false, finalidade: ['investir'], data: '2026-10-30',
      bairro: 'Santa Mônica', cidade: 'Uberlândia', condominioNome: 'Smart Living',
      preco: 340000, condominio: 0, iptu: 0,
      quartos: 1, suites: 1, banheiros: 1, vagas: 1, area: 36,
      fotos: [U('1522708323590-d24dbb6b0267'), U('1493809842364-78817add7ffb')],
      descricao: 'Studio compacto e funcional, ideal para locação para estudantes e profissionais, próximo à UFU. Empreendimento em obras com lazer completo e lavanderia compartilhada.',
      caracteristicas: ['Mobiliado (opcional)', 'Fechadura digital', 'Pronto para locação'],
      lazer: ['Rooftop', 'Lavanderia', 'Coworking', 'Academia'],
      lancamento: {
        construtora: '[Nome da construtora]', entrega: 'Junho/2028', obra: 45,
        condicoes: 'Entrada facilitada e parcelas mensais durante a obra.',
        plantas: [{ nome: 'Studio 36 m²', img: U('1502672260266-1c1ef2d93688', 900) }]
      }
    },
    {
      ref: 'FF109', titulo: 'Lote de esquina em bairro planejado',
      tipo: 'lote', categorias: ['lote'], status: 'pronto', situacao: '',
      destaque: false, exclusivo: false, finalidade: ['investir'], data: '2026-10-22',
      bairro: 'Vigilato Pereira', cidade: 'Uberlândia', condominioNome: '',
      preco: 395000, condominio: 0, iptu: 150,
      quartos: 0, suites: 0, banheiros: 0, vagas: 0, area: 360,
      fotos: [U('1500382017468-9049fed747ef')],
      descricao: 'Lote de esquina com 360 m², ótimo para residência ou para construir e vender. Região em crescimento, com comércio e serviços próximos.',
      caracteristicas: ['Esquina', '360 m²', 'Documentação em dia'],
      lazer: []
    }
  ];

  window.FF_ROTULOS = {
    categorias: { 'lancamento': 'Lançamento', 'novo': 'Pronto para morar', 'usado': 'Revenda', 'lote': 'Lote', 'alto-padrao': 'Alto padrão' },
    tipos: { 'apartamento': 'Apartamento', 'casa': 'Casa', 'casa-condominio': 'Casa em condomínio', 'cobertura': 'Cobertura', 'lote': 'Lote / Terreno', 'sala': 'Sala comercial' },
    status: { 'lancamento': 'Lançamento', 'em-obras': 'Em obras', 'pronto': 'Pronto' }
  };
})();
