/* =========================================================
   FF Investimob – cadastro de imóveis
   ---------------------------------------------------------
   Foco em LANÇAMENTOS de construtoras de Uberlândia/MG.
   Levantamento feito em 07/12/2026 (fonte pública: portal Apto,
   apto.vc, e notícias do mercado). Preços "sob consulta":
   confirme tabela, plantas e disponibilidade com cada construtora.

   Para trocar a imagem de um lançamento pelo material oficial
   da construtora, troque FOTO_LANC pelo endereço da imagem,
   ex.: fotos: ['assets/img/lanc/turim-1.webp', ...]

   preco: 0 => o site mostra "Sob consulta".
   Campos:
   ref .......... código único (aparece no site e no WhatsApp)
   categorias ... 'lancamento' | 'novo' | 'usado' | 'lote' | 'alto-padrao'
   tipo ......... 'apartamento' | 'casa' | 'casa-condominio' | 'cobertura' | 'lote' | 'sala'
   status ....... 'lancamento' | 'em-obras' | 'pronto'
   situacao ..... '' | 'reservado' | 'vendido'
   hotsite ...... link da página do empreendimento gerada na Blow com o
                  contato do Fernando (fotos, plantas e ficha técnica)
   ========================================================= */
(function () {
  var FOTO_LANC = 'assets/img/lancamento.svg';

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
      ref: 'L000', titulo: 'Etéra UDI Complex · conectado ao Uberlândia Shopping',
      tipo: 'apartamento', categorias: ['lancamento'], status: 'lancamento', situacao: '',
      destaque: true, exclusivo: false, finalidade: ['morar', 'investir'], data: '2026-09-01',
      bairro: 'Zona Sul', cidade: 'Uberlândia', condominioNome: 'Etéra UDI Complex',
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, suites: 0, banheiros: 0, vagas: 0, area: 31,
      fotos: [FOTO_LANC],
      descricao: 'Etéra UDI Complex é o novo lançamento da Perplan Incorporação na Zona Sul de Uberlândia: uma torre de uso misto conectada ao Uberlândia Shopping, com apartamentos residenciais (Etéra Home, de 73 a 104 m²) e unidades compactas (Etéra Stay, a partir de 31 m²).\n\nUm projeto inédito na cidade, ideal tanto para morar quanto para investir em locação.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.',
      caracteristicas: ['Uso misto', 'Conectado ao Uberlândia Shopping', 'Apartamentos de 73 a 104 m²', 'Compactos a partir de 31 m²'],
      lazer: [],
      lancamento: {
        construtora: 'Perplan', entrega: 'A definir', obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L001", titulo: "Turim Residence · 3 quartos no Presidente Roosevelt",
      tipo: "apartamento", categorias: ["lancamento"], status: "lancamento", situacao: '',
      destaque: true, exclusivo: false, finalidade: ["morar", "investir"], data: "2026-11-11",
      bairro: "Presidente Roosevelt", cidade: 'Uberlândia', condominioNome: "Turim Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 77,
      fotos: [FOTO_LANC],
      descricao: "Turim Residence é um lançamento da F. Alves Construtora no bairro Presidente Roosevelt, R. Godofredo Machado, em Uberlândia. Apartamentos com plantas de 77 e 101 m², 3 quartos.\n\nPrevisão de entrega: 12/2031.\n\nOpções disponíveis: 77 m² · 3 quartos (1 suíte) · 2 vagas; 101 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Torre única"],
      lazer: [],
      lancamento: {
        construtora: "F. Alves Construtora", entrega: "Dezembro/2031", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L002", titulo: "Top Life Los Cabos · 2 quartos no Tubalina",
      tipo: "apartamento", categorias: ["lancamento"], status: "lancamento", situacao: '',
      destaque: true, exclusivo: false, finalidade: ["investir"], data: "2026-05-06",
      bairro: "Tubalina", cidade: 'Uberlândia', condominioNome: "Top Life Los Cabos",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 0, banheiros: 1, vagas: 0, area: 40,
      fotos: [FOTO_LANC],
      descricao: "Top Life Los Cabos é um lançamento da MRV no bairro Tubalina, Rua José Garibaldino, em Uberlândia. Apartamentos com plantas de 40 e 42 m², 2 quartos.\n\nPrevisão de entrega: 12/2031.\n\nOpções disponíveis: 40 m² · 2 quartos; 42 m² · 2 quartos.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Condomínio fechado"],
      lazer: ["Salão de festas", "Playground", "Piscina infantil", "Piscina adulto", "Pet place"],
      lancamento: {
        construtora: "MRV", entrega: "Dezembro/2031", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L003", titulo: "Almaaz · 2 quartos no Granja Marileusa",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: true, exclusivo: false, finalidade: ["morar", "investir"], data: "2026-03-03",
      bairro: "Granja Marileusa", cidade: 'Uberlândia', condominioNome: "Almaaz",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 1, banheiros: 2, vagas: 1, area: 69, areaMax: 73,
      fotos: [FOTO_LANC],
      descricao: "Almaaz é um empreendimento em obras da Vivamus Empreendimentos no bairro Granja Marileusa, Alameda dos Potiguaras, em Uberlândia. Apartamentos com plantas de 69 e 73 m², 2 quartos.\n\nPrevisão de entrega: 12/2028.\n\nOpções disponíveis: 69 m² · 2 quartos (1 suíte) · 1 vaga; 73 m² · 2 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Espaço delivery", "Bicicletário"],
      lazer: ["Lobby", "Delivery", "Conveniência", "Bicicletário", "Car wash", "Coworking", "Sala de reunião", "Espaço gourmet com churrasqueira", "Playground", "Piscina com prainha e deck", "Salão de festa", "Espaço family com piscina e churrasqueira", "Academia", "Sala de jogos"],
      lancamento: {
        construtora: "Vivamus", entrega: "Dezembro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L004", titulo: "Egeo Residence · 3 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: true, exclusivo: false, finalidade: ["morar", "investir"], data: "2026-02-02",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Egeo Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 1, banheiros: 2, vagas: 2, area: 75, areaMax: 75,
      fotos: [FOTO_LANC],
      descricao: "Egeo Residence é um empreendimento em obras da ATP no bairro Santa Mônica, Av. Profa. Juvenília dos Santos, em Uberlândia. Apartamentos com plantas de 75 m², 3 quartos.\n\nPrevisão de entrega: 10/2027.\n\nOpções disponíveis: 75 m² · 3 quartos (1 suíte) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Vista para o mar"],
      lazer: [],
      lancamento: {
        construtora: "ATP", entrega: "Outubro/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L005", titulo: "Renault Zurique · 2 quartos no Presidente Roosevelt",
      tipo: "apartamento", categorias: ["lancamento"], status: "lancamento", situacao: '',
      destaque: true, exclusivo: false, finalidade: ["morar", "investir"], data: "2026-02-02",
      bairro: "Presidente Roosevelt", cidade: 'Uberlândia', condominioNome: "Renault Zurique",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 0, banheiros: 1, vagas: 1, area: 45,
      fotos: [FOTO_LANC],
      descricao: "Renault Zurique é um lançamento da Renault Diniz no bairro Presidente Roosevelt, Rua Engenheiro Azeli, em Uberlândia. Apartamentos com plantas de 45 a 70 m², 2 quartos.\n\nPrevisão de entrega: 09/2029.\n\nOpções disponíveis: 45 m² · 2 quartos; 51 m² · 2 quartos; 66 m² · 2 quartos · 1 vaga; 70 m² · 2 quartos · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado"],
      lazer: ["Academia", "Brinquedoteca", "Churrasqueira", "Pet place", "Playground", "Quadra de areia", "Redário"],
      lancamento: {
        construtora: "Renault Diniz", entrega: "Setembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L006", titulo: "Gran Reserva Sublime · 3 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["lancamento"], status: "lancamento", situacao: '',
      destaque: true, exclusivo: false, finalidade: ["morar", "investir"], data: "2026-01-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Gran Reserva Sublime",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 1, banheiros: 2, vagas: 2, area: 102,
      fotos: [FOTO_LANC],
      descricao: "Gran Reserva Sublime é um lançamento da HL no bairro Santa Mônica, R. Manoel Serralha, em Uberlândia. Apartamentos com plantas de 102 e 110 m², 3 quartos.\n\nPrevisão de entrega: 12/2031.\n\nOpções disponíveis: 102 m² · 3 quartos (1 suíte) · 2 vagas; 110 m² · 3 quartos (1 suíte) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Lobby", "Lounge", "Salão de festas", "Piscina", "Deck", "Solarium", "Playground", "Espaço gourmet", "Sauna", "Family gourmet", "Coworking", "Brinquedoteca", "Fitness"],
      lancamento: {
        construtora: "HL", entrega: "Dezembro/2031", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L007", titulo: "Libri One · 3 quartos no Osvaldo Rezende",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: true, exclusivo: false, finalidade: ["morar", "investir"], data: "2026-01-01",
      bairro: "Osvaldo Rezende", cidade: 'Uberlândia', condominioNome: "Libri One",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 1, banheiros: 2, vagas: 2, area: 94, areaMax: 111,
      fotos: [FOTO_LANC],
      descricao: "Libri One é um empreendimento pronto da Libri Incorporadora no bairro Osvaldo Rezende, R. Poços de Caldas, em Uberlândia. Apartamentos com plantas de 94 m², 3 quartos.\n\nEntregue em: 07/2025.\n\nOpções disponíveis: 94 m² · 3 quartos (1 suíte) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado", "Infra para ar-condicionado", "Varanda gourmet com churrasqueira"],
      lazer: ["Churrasqueira", "Sala de joggos", "Playground", "Academia", "Mini market", "Brinquedoteca", "Cinema", "Espaço gourmet", "Salão de festas", "Salão de festas", "Playground", "Coworking", "Pet care", "Pet place"],
      lancamento: {
        construtora: "Libri", entrega: "Julho/2025", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L008", titulo: "Now Living · 1 e 2 quartos no Tibery",
      tipo: "apartamento", categorias: ["lancamento"], status: "lancamento", situacao: '',
      destaque: true, exclusivo: false, finalidade: ["investir"], data: "2026-01-01",
      bairro: "Tibery", cidade: 'Uberlândia', condominioNome: "Now Living",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 0, banheiros: 1, vagas: 0, area: 26,
      fotos: [FOTO_LANC],
      descricao: "Now Living é um lançamento da Vitta Residencial no bairro Tibery, Rua Atenas, em Uberlândia. Apartamentos com plantas de 26 e 40 m², 1 e 2 quartos.\n\nPrevisão de entrega: 12/2030.\n\nOpções disponíveis: 26 m² · 1 quarto; 40 m² · 2 quartos.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Condomínio fechado"],
      lazer: ["Churrasqueira", "Academia", "Lavanderia", "Ofurô", "Mini market"],
      lancamento: {
        construtora: "Vitta", entrega: "Dezembro/2030", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L009", titulo: "Solenza 50 · studio e 1 quarto no Carajás",
      tipo: "apartamento", categorias: ["lancamento"], status: "lancamento", situacao: '',
      destaque: true, exclusivo: false, finalidade: ["investir"], data: "2026-01-01",
      bairro: "Carajás", cidade: 'Uberlândia', condominioNome: "Solenza 50",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, suites: 1, banheiros: 1, vagas: 0, area: 29,
      fotos: [FOTO_LANC],
      descricao: "Solenza 50 é um lançamento da Cobo Empreendimentos no bairro Carajás, Rua Teotônico, em Uberlândia. Apartamentos com plantas de 29 a 36 m², studio e 1 quarto.\n\nPrevisão de entrega: 12/2030.\n\nOpções disponíveis: 29 m² · 1 quarto; 30 m² · studio; 36 m² · 1 quarto (1 suíte).\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Condomínio fechado"],
      lazer: ["Coworking", "Piscina", "Academia", "Mini market", "Espaço delivery", "Salão de festas", "Espaço gourmet"],
      lancamento: {
        construtora: "Cobo Empreendimentos", entrega: "Dezembro/2030", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L010", titulo: "Soul · 2 quartos no Jardim Sul",
      tipo: "apartamento", categorias: ["lancamento"], status: "lancamento", situacao: '',
      destaque: true, exclusivo: false, finalidade: ["investir"], data: "2026-01-01",
      bairro: "Jardim Sul", cidade: 'Uberlândia', condominioNome: "Soul",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 0, banheiros: 1, vagas: 0, area: 34,
      fotos: [FOTO_LANC],
      descricao: "Soul é um lançamento da MRV no bairro Jardim Sul, Rua Norton Regal Pereira, em Uberlândia. Apartamentos com plantas de 34 a 43 m², 2 quartos.\n\nPrevisão de entrega: 12/2031.\n\nOpções disponíveis: 34 m² · 2 quartos; 40 m² · 2 quartos; 43 m² · 2 quartos.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Pet place", "Bicicletário", "Condomínio fechado"],
      lazer: ["Piscina adulto", "Piscina infantil", "Deck molhado", "Salão de festas", "Espaço gourmet", "Academia", "Playground", "Gazebo", "Market", "Bicicletário", "Redário", "Pista de cooper", "Carwash", "Pet place"],
      lancamento: {
        construtora: "MRV", entrega: "Dezembro/2031", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L011", titulo: "Union Vista · 2 e 3 quartos no Grand Ville",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-11-12",
      bairro: "Grand Ville", cidade: 'Uberlândia', condominioNome: "Union Vista",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 1, banheiros: 2, vagas: 1, area: 57, areaMax: 93,
      fotos: [FOTO_LANC],
      descricao: "Union Vista é um empreendimento em obras da HLTS no bairro Grand Ville, Alameda dos Mandarins, em Uberlândia. Apartamentos com plantas de 57 a 93 m², 2 e 3 quartos.\n\nPrevisão de entrega: 07/2027.\n\nOpções disponíveis: 57 m² · 2 quartos; 58 m² · 2 quartos; 93 m² · 3 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Bicicletário", "Condomínio fechado"],
      lazer: ["Piscina adulto", "Piscina infantil", "Playground", "Bicicletário", "Fitness", "Quadra", "Pista de caminhada", "Espaço para eventos", "Quiosque", "Praça de convivência"],
      lancamento: {
        construtora: "HLTS", entrega: "Julho/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L012", titulo: "Bossa Home Design · 3 quartos no Granja Marileusa",
      tipo: "casa-condominio", categorias: ["lancamento", "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-11-09",
      bairro: "Granja Marileusa", cidade: 'Uberlândia', condominioNome: "Bossa Home Design",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 150, areaMax: 395,
      fotos: ['assets/img/lanc/bossa-home-design-1.webp'] /* imagem oficial: site da Realiza Construtora */,
      descricao: "Bossa Home Design é um empreendimento em obras da Realiza Construtora no bairro Granja Marileusa, Avenida Lapa do Lobo, em Uberlândia. Casas com plantas de 150 m², 3 quartos.\n\nPrevisão de entrega: 07/2027.\n\nOpções disponíveis: 150 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Condomínio fechado"],
      lazer: ["Fitness", "Churrasqueira", "Sport bar"],
      lancamento: {
        construtora: "Realiza", entrega: "Julho/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L013", titulo: "Hamoa Resort Uberlândia · lotes no Jardim Sul",
      tipo: "lote", categorias: ["lancamento", "lote"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2025-09-18",
      bairro: "Jardim Sul", cidade: 'Uberlândia', condominioNome: "Hamoa Resort Uberlândia",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, suites: 0, banheiros: 0, vagas: 0, area: 594,
      fotos: [FOTO_LANC],
      descricao: "Hamoa Resort Uberlândia é um empreendimento em obras da Jmd Urbanismo no bairro Jardim Sul, Av. Landscape, em Uberlândia. Loteamento com lotes de 594 a 1.256 m².\n\nPrevisão de entrega: 12/2028.\n\nOpções disponíveis: Lote de 594 m²; Lote de 764 m²; Lote de 1256 m².\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado", "Alto padrão de acabamento"],
      lazer: ["Spa", "Academia", "Espaço zen", "Piscina", "Quadra coberta", "Salão de festas", "Espaço gourmet", "Brinquedoteca"],
      lancamento: {
        construtora: "Jmd Urbanismo", entrega: "Dezembro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L014", titulo: "Arbre · 3 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-09-09",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Arbre",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 1, banheiros: 2, vagas: 2, area: 83, areaMax: 106,
      fotos: [FOTO_LANC],
      descricao: "Arbre é um empreendimento pronto da Manzan no bairro Santa Mônica, Rua Cecílio Jorge, em Uberlândia. Apartamentos com plantas de 83 a 106 m², 3 quartos.\n\nEntregue em: 05/2025.\n\nOpções disponíveis: 83 m² · 3 quartos (1 suíte) · 2 vagas; 105 m² · 3 quartos (1 suíte) · 1 vaga; 106 m² · 3 quartos (1 suíte) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Pet place", "Bicicletário", "Condomínio fechado"],
      lazer: ["Bicicletário", "Espaço pet", "Ferramentaria", "Delivery room", "Academia", "Brinquedoteca", "Rooftop gourmet", "Churrasqueira", "Mesa de sinuca", "Lareira", "Espaço do Vinho", "Pergolado", "Redário", "Lareira grill"],
      lancamento: {
        construtora: "Manzan", entrega: "Maio/2025", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L015", titulo: "Boulevard Umuarama · lotes no Centro",
      tipo: "lote", categorias: ["lancamento", "lote"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2025-09-09",
      bairro: "Centro", cidade: 'Uberlândia', condominioNome: "Boulevard Umuarama",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, suites: 0, banheiros: 0, vagas: 0, area: 275,
      fotos: [FOTO_LANC],
      descricao: "Boulevard Umuarama é um empreendimento em obras da Grupo Infratécnica no bairro Centro, Av. Multicor, em Uberlândia. Loteamento com lotes de 275 m².\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: Lote de 275 m².\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: [],
      lazer: ["Espaço Multiuso", "Academia", "Espaço Churrasco", "Pergolado", "Espaço fogueira", "Redário", "Praças de eventos", "Playground", "Pista de Caminhada", "Beach Tennis", "Espaço Yoga", "Pet Place", "Espaço Fitness", "Pomar"],
      lancamento: {
        construtora: "Grupo Infratécnica", entrega: "Dezembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L016", titulo: "Carioca 145 · 3 quartos no Tabajaras",
      tipo: "apartamento", categorias: ["lancamento", "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-09-09",
      bairro: "Tabajaras", cidade: 'Uberlândia', condominioNome: "Carioca 145",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 3, area: 132,
      fotos: [FOTO_LANC],
      descricao: "Carioca 145 é um empreendimento em obras da Portento no bairro Tabajaras, Rua Da Carioca, em Uberlândia. Apartamentos com plantas de 132 a 240 m², 3 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 132 m² · 3 quartos (1 suíte) · 2 vagas; 135 m² · 3 quartos (1 suíte) · 2 vagas; 240 m² · 3 quartos (3 suítes) · 3 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Torre única", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: [],
      lancamento: {
        construtora: "Portento", entrega: "Dezembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L017", titulo: "Chess · 2 e 3 quartos no Jardim Sul",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-09-09",
      bairro: "Jardim Sul", cidade: 'Uberlândia', condominioNome: "Chess",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 2, banheiros: 2, vagas: 2, area: 77, areaMax: 208,
      fotos: [FOTO_LANC],
      descricao: "Chess é um empreendimento pronto da Brasal Incorporações no bairro Jardim Sul, Alameda Pastor José Domingos de Oliveira, em Uberlândia. Apartamentos com plantas de 77 a 103 m², 2 e 3 quartos.\n\nEntregue em: 08/2025.\n\nOpções disponíveis: 77 m² · 2 quartos (1 suíte) · 1 vaga; 86 m² · 2 quartos (2 suítes) · 2 vagas; 103 m² · 3 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Bicicletário", "Condomínio fechado"],
      lazer: ["Piscina adulto", "Piscina infantil", "Espaço beleza", "Coworking", "Horta", "Bicicletário", "Playground", "Espaço gourmet", "Academia", "Sauna"],
      lancamento: {
        construtora: "Brasal", entrega: "Agosto/2025", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L018", titulo: "Duo · 3 quartos no Jardim Karaíba",
      tipo: "apartamento", categorias: ["novo",  "alto-padrao"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-09-09",
      bairro: "Jardim Karaíba", cidade: 'Uberlândia', condominioNome: "Duo",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 4, area: 185, areaMax: 448,
      fotos: [FOTO_LANC],
      descricao: "Duo é um empreendimento pronto da Brasal Incorporações no bairro Jardim Karaíba, R. José Elias, em Uberlândia. Apartamentos com plantas de 185 e 225 m², 3 quartos.\n\nEntregue em: 08/2025.\n\nOpções disponíveis: 185 m² · 3 quartos (3 suítes) · 3 vagas; 225 m² · 3 quartos (3 suítes) · 4 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado", "Alto padrão de acabamento"],
      lazer: ["Piscina adulto", "Piscina infantil", "Playground", "Sauna", "Churrasqueira", "Espaço kids", "Espaço gourmet", "Salão de festas", "Academia"],
      lancamento: {
        construtora: "Brasal", entrega: "Agosto/2025", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L019", titulo: "Oliveiros Residencial · 3 quartos no Martins",
      tipo: "apartamento", categorias: ["lancamento", "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-09-09",
      bairro: "Martins", cidade: 'Uberlândia', condominioNome: "Oliveiros Residencial",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 150, areaMax: 320,
      fotos: [FOTO_LANC],
      descricao: "Oliveiros Residencial é um empreendimento em obras da Porto Seguro Incorporadora no bairro Martins, Rua Francisco Sales, em Uberlândia. Apartamentos com plantas de 150 e 243 m², 3 quartos.\n\nPrevisão de entrega: 06/2028.\n\nOpções disponíveis: 150 m² · 3 quartos (1 suíte) · 2 vagas; 243 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Bicicletário", "Condomínio fechado", "Alto padrão de acabamento"],
      lazer: ["Salão de festas", "Cinema", "Academia", "Brinquedoteca", "Sala de reuniões", "Sala de jogos", "Salão de beleza", "Bicicletário", "Garagem térreo", "Deck", "Solarium", "Sauna", "Piscina adulto", "Piscina infantil"],
      lancamento: {
        construtora: "Porto Seguro Incorporadora", entrega: "Junho/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L020", titulo: "Ópera Haus · 3 a 5 quartos no Gávea",
      tipo: "apartamento", categorias: ["lancamento", "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-09-09",
      bairro: "Gávea", cidade: 'Uberlândia', condominioNome: "Ópera Haus",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 5, suites: 5, banheiros: 5, vagas: 4, area: 277, areaMax: 564,
      fotos: [FOTO_LANC],
      descricao: "Ópera Haus é um empreendimento em obras da Bild, Léo Romano Arquitetura, Daniel Dillenburg no bairro Gávea, Av. Paulo Gracindo, em Uberlândia. Apartamentos com plantas de 277 a 564 m², 3 a 5 quartos.\n\nPrevisão de entrega: 08/2027.\n\nOpções disponíveis: 277 m² · 3 quartos (3 suítes) · 2 vagas; 281 m² · 4 quartos (4 suítes) · 3 vagas; 564 m² · 5 quartos (5 suítes) · 4 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Torre única", "Ampla área de lazer", "Condomínio fechado", "Alto padrão de acabamento", "Perto de shopping"],
      lazer: ["Quadra de Tênis", "Apoio Quadra de Tênis", "Recanto do Descanso", "Quadra de Beach Tennis", "Lounge de Esportes", "Vestiários", "Espaço Kids", "Lavabos", "Fitness", "Deck exercícios", "Sala de massagem", "Sauna", "Piscina Raia", "Deck molhado"],
      lancamento: {
        construtora: "Bild", entrega: "Agosto/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L021", titulo: "Orbit · studio a 2 quartos no Centro",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-09-09",
      bairro: "Centro", cidade: 'Uberlândia', condominioNome: "Orbit",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 0, banheiros: 1, vagas: 1, area: 27, areaMax: 48,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9263622",
      descricao: "Orbit é um empreendimento em obras da Bild no bairro Centro, R. Ten. Virmondes, em Uberlândia. Apartamentos com plantas de 27 a 48 m², studio a 2 quartos.\n\nPrevisão de entrega: 07/2028.\n\nOpções disponíveis: 27 m² · studio; 30 m² · 1 quarto; 48 m² · 2 quartos · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Coworking", "Condomínio fechado", "Wi-fi nas áreas comuns", "Infra para ar-condicionado"],
      lazer: ["Lavanderia", "Coworking", "Lounge", "Lobby", "Restaurante", "Fitness", "Espaço gourmet", "Terraço"],
      lancamento: {
        construtora: "Bild", entrega: "Julho/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L022", titulo: "Place Oáses · 2 quartos no Chácaras Tubalina e Quartel",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-09-09",
      bairro: "Chácaras Tubalina e Quartel", cidade: 'Uberlândia', condominioNome: "Place Oáses",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 0, banheiros: 1, vagas: 1, area: 47, areaMax: 57,
      fotos: [FOTO_LANC],
      descricao: "Place Oáses é um empreendimento em obras da HLTS no bairro Chácaras Tubalina e Quartel, R. Padre Humberto Araújo Braga, em Uberlândia. Apartamentos com plantas de 47 e 53 m², 2 quartos.\n\nPrevisão de entrega: 12/2027.\n\nOpções disponíveis: 47 m² · 2 quartos; 53 m² · 2 quartos · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Bicicletário"],
      lazer: ["Playground", "Piscina adulto", "Piscina infantil", "Bicicletário", "Fitness", "Quadra", "Pista de caminhada", "Espaço eventos", "Quiosque", "Praça de convivência"],
      lancamento: {
        construtora: "HLTS", entrega: "Dezembro/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L023", titulo: "Unique Lídice · 2 quartos no Centro",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-09-09",
      bairro: "Centro", cidade: 'Uberlândia', condominioNome: "Unique Lídice",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 1, banheiros: 2, vagas: 1, area: 53, areaMax: 58,
      fotos: [FOTO_LANC],
      descricao: "Unique Lídice é um empreendimento em obras da Opção no bairro Centro, Avenida João Pessoa, em Uberlândia. Apartamentos com plantas de 53 e 57 m², 2 quartos.\n\nPrevisão de entrega: 05/2026.\n\nOpções disponíveis: 53 m² · 2 quartos (1 suíte) · 1 vaga; 57 m² · 2 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Torre única", "Ampla área de lazer", "Varanda gourmet com churrasqueira"],
      lazer: ["Piscina aquecida", "Rooftop", "Espaço gourmet", "Churrasqueira", "Salão de festas", "Spaço fitness"],
      lancamento: {
        construtora: "Opção", entrega: "Maio/2026", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L024", titulo: "Vivaz Finotti · 3 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-09-09",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Vivaz Finotti",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 1, banheiros: 2, vagas: 2, area: 109,
      fotos: [FOTO_LANC],
      descricao: "Vivaz Finotti é um empreendimento em obras da Cobo Empreendimentos no bairro Santa Mônica, R. José Paes de Almeida, em Uberlândia. Apartamentos com plantas de 109 e 116 m², 3 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 109 m² · 3 quartos (1 suíte) · 2 vagas; 116 m² · 3 quartos (1 suíte) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Bicicletário", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Salão de festas", "Family gourmet", "Sauna", "Playground", "Cinema", "Bicicletário", "Bike wash", "Sala de reunião", "Lobby", "Sala do síndico", "Coworking", "Sport bar", "Espaço jogos teen", "Espaço fitness"],
      lancamento: {
        construtora: "Cobo Empreendimentos", entrega: "Dezembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L025", titulo: "Alto Mansour · lotes no Mansour",
      tipo: "lote", categorias: ["lancamento", "lote"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2025-08-08",
      bairro: "Mansour", cidade: 'Uberlândia', condominioNome: "Alto Mansour",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, suites: 0, banheiros: 0, vagas: 0, area: 254,
      fotos: [FOTO_LANC],
      descricao: "Alto Mansour é um empreendimento em obras da Mansour Negócios no bairro Mansour, Avenida Rio Nilo, em Uberlândia. Loteamento com lotes de 254 e 255 m².\n\nPrevisão de entrega: 12/2028.\n\nOpções disponíveis: Lote de 254 m²; Lote de 255 m².\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Condomínio fechado"],
      lazer: [],
      lancamento: {
        construtora: "Mansour Negócios", entrega: "Dezembro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L026", titulo: "Arsen Sabiá · 2 quartos no Tibery",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-08-08",
      bairro: "Tibery", cidade: 'Uberlândia', condominioNome: "Arsen Sabiá",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 1, banheiros: 2, vagas: 1, area: 61, areaMax: 60,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9903127",
      descricao: "Arsen Sabiá é um empreendimento em obras da L7 no bairro Tibery, Rua Paris, em Uberlândia. Apartamentos com plantas de 61 m², 2 quartos.\n\nPrevisão de entrega: 07/2027.\n\nOpções disponíveis: 61 m² · 2 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Torre única", "Ampla área de lazer", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: [],
      lancamento: {
        construtora: "L7", entrega: "Julho/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L027", titulo: "Conrad Duarte I · 2 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-08-08",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Conrad Duarte I",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 0, banheiros: 1, vagas: 1, area: 59,
      fotos: [FOTO_LANC],
      descricao: "Conrad Duarte I é um empreendimento em obras da Conrad Duarte Incorporadora no bairro Santa Mônica, Rua Patrul Osmar Tavares, em Uberlândia. Apartamentos com plantas de 59 e 61 m², 2 quartos.\n\nPrevisão de entrega: 12/2028.\n\nOpções disponíveis: 59 m² · 2 quartos · 1 vaga; 61 m² · 2 quartos · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Salão de festas", "Brinquedoteca"],
      lancamento: {
        construtora: "Conrad Duarte", entrega: "Dezembro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L028", titulo: "Edge · studio e 1 quarto no Tibery",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-08-08",
      bairro: "Tibery", cidade: 'Uberlândia', condominioNome: "Edge",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, suites: 1, banheiros: 1, vagas: 1, area: 39,
      fotos: [FOTO_LANC],
      descricao: "Edge é um empreendimento em obras da Manzan no bairro Tibery, Av. Benjamin Magalhães, em Uberlândia. Apartamentos com plantas de 39 e 65 m², studio e 1 quarto.\n\nPrevisão de entrega: 09/2029.\n\nOpções disponíveis: 39 m² · studio; 65 m² · 1 quarto (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Atrai investidores", "Ampla área de lazer", "Condomínio fechado"],
      lazer: ["Lavanderia", "Piscina", "Academia", "Espaço gourmet", "Car wash"],
      lancamento: {
        construtora: "Manzan", entrega: "Setembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L029", titulo: "Jardim Sul · 2 quartos no Jardim Sul",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-08-08",
      bairro: "Jardim Sul", cidade: 'Uberlândia', condominioNome: "Jardim Sul",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 1, banheiros: 2, vagas: 1, area: 51, areaMax: 80,
      fotos: [FOTO_LANC],
      descricao: "Jardim Sul é um empreendimento em obras da Opção no bairro Jardim Sul, Rua Doralice Mendes Mariano, em Uberlândia. Apartamentos com plantas de 51 e 56 m², 2 quartos.\n\nPrevisão de entrega: 07/2027.\n\nOpções disponíveis: 51 m² · 2 quartos (1 suíte) · 1 vaga; 56 m² · 2 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Piscina", "Playground", "Salão de festas", "Espaço gourmet", "Churrasqueira", "Espaço multiuso"],
      lancamento: {
        construtora: "Opção", entrega: "Julho/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L030", titulo: "Buritis Club Village · lotes no Alto Umuarama",
      tipo: "lote", categorias: ["lancamento", "lote"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2025-07-07",
      bairro: "Alto Umuarama", cidade: 'Uberlândia', condominioNome: "Buritis Club Village",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, suites: 0, banheiros: 0, vagas: 0, area: 280,
      fotos: [FOTO_LANC],
      descricao: "Buritis Club Village é um empreendimento em obras da GFC Urbanizadora no bairro Alto Umuarama, Avenida Laerte Caetano da Silva, em Uberlândia. Loteamento com lotes de 280 e 299 m².\n\nPrevisão de entrega: 12/2028.\n\nOpções disponíveis: Lote de 280 m²; Lote de 299 m².\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Pet place", "Condomínio fechado"],
      lazer: ["Quadra de areia", "Quadra", "Pista de caminhada", "Salão gourmet", "Academia", "Piscina", "Piscina infantil", "Coworking", "Churrasqueira", "Pet place", "Playground"],
      lancamento: {
        construtora: "GFC Urbanizadora", entrega: "Dezembro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L031", titulo: "Vivaz Residence · 3 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-06-06",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Vivaz Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 1, banheiros: 2, vagas: 2, area: 84,
      fotos: [FOTO_LANC],
      descricao: "Vivaz Residence é um empreendimento em obras da Cobo Empreendimentos no bairro Santa Mônica, R. Delmira Cândida Rodrigues da Cunha, em Uberlândia. Apartamentos com plantas de 84 e 94 m², 3 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 84 m² · 3 quartos (1 suíte) · 2 vagas; 94 m² · 3 quartos (1 suíte) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Torre única", "Coworking", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Lobby", "Salão de eventos", "Espaço kids", "Coworking"],
      lancamento: {
        construtora: "Cobo Empreendimentos", entrega: "Dezembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L032", titulo: "Bosque dos Ipês · 2 quartos no Laranjeiras",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-05-05",
      bairro: "Laranjeiras", cidade: 'Uberlândia', condominioNome: "Bosque dos Ipês",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 1, banheiros: 2, vagas: 1, area: 51,
      fotos: [FOTO_LANC],
      descricao: "Bosque dos Ipês é um empreendimento em obras da Opção no bairro Laranjeiras, Rua Nicolau Alves De Brito, em Uberlândia. Apartamentos com plantas de 51 e 56 m², 2 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 51 m² · 2 quartos (1 suíte) · 1 vaga; 56 m² · 2 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Piscina", "Playground", "Espaço gourmet", "Churrasqueira"],
      lancamento: {
        construtora: "Opção", entrega: "Dezembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L033", titulo: "Park dos Cedros · lotes no Centro",
      tipo: "lote", categorias: ["lancamento", "lote"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2025-05-05",
      bairro: "Centro", cidade: 'Uberlândia', condominioNome: "Park dos Cedros",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, suites: 0, banheiros: 0, vagas: 0, area: 5022,
      fotos: [FOTO_LANC],
      descricao: "Park dos Cedros é um empreendimento em obras da CNH no bairro Centro, Rod. Neuza Rezende, em Uberlândia. Loteamento com lotes de 5.022 a 7.128 m².\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: Lote de 5022 m²; Lote de 5208 m²; Lote de 7128 m².\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado"],
      lazer: ["Piscina", "Deck molhado", "Solarium", "Quadra", "Quadra de areia", "Brinquedoteca", "Fireplace", "Redário", "Fitness", "Salão de festas"],
      lancamento: {
        construtora: "CNH", entrega: "Dezembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L034", titulo: "Reserva do Parque · lotes no Santa Mônica",
      tipo: "lote", categorias: ["lancamento", "lote"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2025-05-05",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Reserva do Parque",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, suites: 0, banheiros: 0, vagas: 0, area: 275,
      fotos: [FOTO_LANC],
      descricao: "Reserva do Parque é um empreendimento em obras da Stéfani no bairro Santa Mônica, Rua Haia, em Uberlândia. Loteamento com lotes de 275 a 298 m².\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: Lote de 275 m²; Lote de 283 m²; Lote de 290 m²; Lote de 298 m².\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Pet place", "Condomínio fechado"],
      lazer: ["Espaço fogo", "Coworking", "Espaço pizza", "Piscina", "Pet place", "Playground", "Quadra de beach tennis", "Quadra", "Quiosque", "Espaço fogo", "Espaço zen", "Varanda multiuso", "Brinquedoteca", "Academia"],
      lancamento: {
        construtora: "Stéfani", entrega: "Dezembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L035", titulo: "Sense Vertical Living · 3 quartos no Jardim Karaíba",
      tipo: "apartamento", categorias: ["lancamento", "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-05-05",
      bairro: "Jardim Karaíba", cidade: 'Uberlândia', condominioNome: "Sense Vertical Living",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 3, area: 137,
      fotos: [FOTO_LANC],
      descricao: "Sense Vertical Living é um empreendimento em obras da Brasal Incorporações no bairro Jardim Karaíba, R. José Elias, em Uberlândia. Apartamentos com plantas de 137 m², 3 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 137 m² · 3 quartos (3 suítes) · 3 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Pet place", "Condomínio fechado", "Alto padrão de acabamento", "Varanda gourmet com churrasqueira"],
      lazer: ["Piscina adulto", "Piscina infantil", "Quadra", "Playground", "Churrasqueira", "´Pet place", "Academia", "Coworking", "Sala de reunião", "Espaço gourmet", "Salão de festas", "Espaço kids", "Sauna"],
      lancamento: {
        construtora: "Brasal", entrega: "Dezembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L036", titulo: "Verde Umuarama · lotes no Alto Umuarama",
      tipo: "lote", categorias: ["lancamento", "lote"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2025-05-05",
      bairro: "Alto Umuarama", cidade: 'Uberlândia', condominioNome: "Verde Umuarama",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, suites: 0, banheiros: 0, vagas: 0, area: 250,
      fotos: [FOTO_LANC],
      descricao: "Verde Umuarama é um empreendimento em obras da Verde Urbanismo no bairro Alto Umuarama, Av. Dr. Vicente Salles Guimarães, em Uberlândia. Loteamento com lotes de 250 a 543 m².\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: Lote de 250 m²; Lote de 399 m²; Lote de 543 m².\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Condomínio fechado"],
      lazer: [],
      lancamento: {
        construtora: "Verde Urbanismo", entrega: "Dezembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L037", titulo: "Catuçaba · lotes no São Francisco",
      tipo: "lote", categorias: ["lancamento", "lote"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2025-04-04",
      bairro: "São Francisco", cidade: 'Uberlândia', condominioNome: "Catuçaba",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, suites: 0, banheiros: 0, vagas: 0, area: 5489,
      fotos: [FOTO_LANC],
      descricao: "Catuçaba é um empreendimento em obras da Área Incorporadora no bairro São Francisco, Estr. Mun., em Uberlândia. Loteamento com lotes de 5.489 a 6.735 m².\n\nPrevisão de entrega: 12/2028.\n\nOpções disponíveis: Lote de 5489 m²; Lote de 5502 m²; Lote de 6735 m².\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Quadra de tênis", "Condomínio fechado", "Alto padrão de acabamento"],
      lazer: ["Igreja", "Quadra", "Espaço gourmet", "Sala de jogos", "Academia", "Sala de massagem", "Quadra de tênis"],
      lancamento: {
        construtora: "Área Incorporadora", entrega: "Dezembro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L038", titulo: "Residencial Amburana · 2 e 3 quartos no Jaraguá",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-03-03",
      bairro: "Jaraguá", cidade: 'Uberlândia', condominioNome: "Residencial Amburana",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 65,
      fotos: [FOTO_LANC],
      descricao: "Residencial Amburana é um empreendimento em obras da Portento no bairro Jaraguá, R. Amburana, em Uberlândia. Apartamentos com plantas de 65 e 86 m², 2 e 3 quartos.\n\nPrevisão de entrega: 12/2028.\n\nOpções disponíveis: 65 m² · 2 quartos (2 suítes) · 2 vagas; 86 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Salão de festas"],
      lancamento: {
        construtora: "Portento", entrega: "Dezembro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L039", titulo: "Edifício Budapeste · studios no Santa Mônica",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2025-02-02",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Edifício Budapeste",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, suites: 0, banheiros: 1, vagas: 0, area: 31,
      fotos: [FOTO_LANC],
      descricao: "Edifício Budapeste é um empreendimento em obras da Castelo Real no bairro Santa Mônica, R. João Velasco de Andrade, em Uberlândia. Apartamentos com plantas de 31 m², studio.\n\nPrevisão de entrega: 10/2027.\n\nOpções disponíveis: 31 m² · studio.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Atrai investidores", "Ampla área de lazer", "Condomínio fechado"],
      lazer: ["Lobby", "Brinquedoteca", "Playground", "Sala de reunião", "Salão de festas", "Piscina", "Churrasqueira", "Lavanderia", "Academia"],
      lancamento: {
        construtora: "Castelo Real", entrega: "Outubro/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L040", titulo: "Liwo · 2 e 3 quartos no Jardim Karaíba",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-02-02",
      bairro: "Jardim Karaíba", cidade: 'Uberlândia', condominioNome: "Liwo",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 77, areaMax: 193,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9761847",
      descricao: "Liwo é um empreendimento em obras da Maxi Construtora no bairro Jardim Karaíba, Rua João Severiano Rodrigues da Cunha, em Uberlândia. Apartamentos com plantas de 77 a 102 m², 2 e 3 quartos.\n\nPrevisão de entrega: 05/2029.\n\nOpções disponíveis: 77 m² · 2 quartos (2 suítes) · 2 vagas; 91 m² · 3 quartos (1 suíte) · 2 vagas; 102 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Torre única", "Ampla área de lazer", "Coworking", "Bicicletário", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Salão de eventos", "Academia", "Sauna com deck e piscina", "Espaço gourmet", "Playground", "Brinquedoteca", "Bicicletário", "Lounge de jogos", "Coworking", "Quadra de pickleball"],
      lancamento: {
        construtora: "Maxi", entrega: "Maio/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L041", titulo: "Recanto Verde II · 2 quartos no Novo Mundo",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-02-02",
      bairro: "Novo Mundo", cidade: 'Uberlândia', condominioNome: "Recanto Verde II",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 1, banheiros: 2, vagas: 1, area: 52, areaMax: 69,
      fotos: [FOTO_LANC],
      descricao: "Recanto Verde II é um empreendimento em obras da Opção no bairro Novo Mundo, Rua Alfredo Bosi, em Uberlândia. Apartamentos com plantas de 52 e 56 m², 2 quartos.\n\nPrevisão de entrega: 06/2026.\n\nOpções disponíveis: 52 m² · 2 quartos (1 suíte) · 1 vaga; 56 m² · 2 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado"],
      lazer: ["Piscina", "Salão de festas", "Playground", "Espaço multiuso", "Espaço gourmet", "Churrasqueira"],
      lancamento: {
        construtora: "Opção", entrega: "Junho/2026", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L042", titulo: "Vangarden Living · 3 quartos no Granja Marileusa",
      tipo: "apartamento", categorias: ["lancamento", "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-02-02",
      bairro: "Granja Marileusa", cidade: 'Uberlândia', condominioNome: "Vangarden Living",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 119,
      fotos: [FOTO_LANC],
      descricao: "Vangarden Living é um empreendimento em obras da LBraga no bairro Granja Marileusa, Av. Floriano Peixoto, em Uberlândia. Apartamentos com plantas de 119 a 143 m², 3 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 119 m² · 3 quartos (3 suítes) · 2 vagas; 141 m² · 3 quartos (3 suítes) · 2 vagas; 143 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado"],
      lazer: ["Piscina adulto", "Piscina infantil", "Deck", "Solarium", "Playground", "Praça", "Pet place", "Quadra de beach tennis", "Bicicletário", "Brinquedoteca"],
      lancamento: {
        construtora: "LBraga", entrega: "Dezembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L043", titulo: "Íris · 3 quartos no Jardim Sul",
      tipo: "apartamento", categorias: ["novo",  "alto-padrao"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-02-01",
      bairro: "Jardim Sul", cidade: 'Uberlândia', condominioNome: "Íris",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 3, area: 147, areaMax: 341,
      fotos: [FOTO_LANC],
      descricao: "Íris é um empreendimento pronto da Brasal Incorporações no bairro Jardim Sul, Alameda Pastor Edimar Vicente dos Santos, em Uberlândia. Apartamentos com plantas de 147 e 196 m², 3 quartos.\n\nEntregue em: 11/2025.\n\nOpções disponíveis: 147 m² · 3 quartos (3 suítes) · 2 vagas; 196 m² · 3 quartos (3 suítes) · 3 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Bicicletário", "Condomínio fechado", "Alto padrão de acabamento", "Varanda gourmet com churrasqueira"],
      lazer: ["Lobby", "Bicicletário", "Sala de reunião", "Coworking", "Cinema", "Sala de jogos", "Espaço gourmet", "Espaço funcional", "Academia", "Espaço kids", "Espaço massagem", "Sauna", "Salão de festas", "Espaço family"],
      lancamento: {
        construtora: "Brasal", entrega: "Novembro/2025", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L044", titulo: "Vivaz Martins · 3 quartos no Martins",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-02-01",
      bairro: "Martins", cidade: 'Uberlândia', condominioNome: "Vivaz Martins",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 110,
      fotos: [FOTO_LANC],
      descricao: "Vivaz Martins é um empreendimento em obras da Cobo Empreendimentos no bairro Martins, R. Rafael Rinaldi, em Uberlândia. Apartamentos com plantas de 110 a 126 m², 3 quartos.\n\nPrevisão de entrega: 09/2029.\n\nOpções disponíveis: 110 m² · 3 quartos (1 suíte) · 2 vagas; 116 m² · 3 quartos (1 suíte) · 2 vagas; 126 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Coworking", "Condomínio fechado", "Persianas de enrolar", "Depósito privativo"],
      lazer: ["Salão de eventos", "Espaço gourmet", "Churrasqueira", "Piscina", "Brinquedoteca", "Coworking", "Sala de reunião"],
      lancamento: {
        construtora: "Cobo Empreendimentos", entrega: "Setembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L045", titulo: "Addagio Lídice · 3 quartos no Lidice",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-01-01",
      bairro: "Lidice", cidade: 'Uberlândia', condominioNome: "Addagio Lídice",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 3, area: 134, areaMax: 137,
      fotos: [FOTO_LANC],
      descricao: "Addagio Lídice é um empreendimento pronto da Perplan no bairro Lidice, R. Jamil Tannús, em Uberlândia. Apartamentos com plantas de 134 e 137 m², 3 quartos.\n\nEntregue em: 01/2026.\n\nOpções disponíveis: 134 m² · 3 quartos (3 suítes) · 3 vagas; 137 m² · 3 quartos (3 suítes) · 3 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Espaço Delivery", "Praça", "Espelhos d’água", "Lobby social", "Brinquedoteca", "Playground", "Family Club", "churrasqueira", "Playground", "Spa", "Salão de festas", "Pub", "Jogos gourmet", "Fitness"],
      lancamento: {
        construtora: "Perplan", entrega: "Janeiro/2026", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L046", titulo: "Atto · 3 quartos no Gávea",
      tipo: "apartamento", categorias: ["lancamento", "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-01-01",
      bairro: "Gávea", cidade: 'Uberlândia', condominioNome: "Atto",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 160, areaMax: 350,
      fotos: [FOTO_LANC],
      descricao: "Atto é um empreendimento em obras da Machado no bairro Gávea, R. da Carioca, em Uberlândia. Apartamentos com plantas de 160 m², 3 quartos.\n\nPrevisão de entrega: 10/2028.\n\nOpções disponíveis: 160 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Bicicletário", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Piscina com raia", "Solarium", "Lounge club", "Academia", "Brinquedoteca", "Salão de festas", "Bicicletário"],
      lancamento: {
        construtora: "Machado", entrega: "Outubro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L047", titulo: "Casa’Alta · 3 e 4 quartos no Morada da Colina",
      tipo: "apartamento", categorias: ["lancamento", "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-01-01",
      bairro: "Morada da Colina", cidade: 'Uberlândia', condominioNome: "Casa’Alta",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 4, suites: 4, banheiros: 4, vagas: 4, area: 299,
      fotos: [FOTO_LANC],
      descricao: "Casa’Alta é um empreendimento em obras da Perplan no bairro Morada da Colina, Rua Marieta de Castro Santos, em Uberlândia. Apartamentos com plantas de 299 e 535 m², 3 e 4 quartos.\n\nPrevisão de entrega: 12/2031.\n\nOpções disponíveis: 299 m² · 3 quartos (3 suítes) · 3 vagas; 535 m² · 4 quartos (4 suítes) · 4 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Torre única", "Ampla área de lazer", "Pet place", "Condomínio fechado", "Alto padrão de acabamento", "Varanda gourmet com churrasqueira"],
      lazer: ["Piscina", "Fitness", "Salão de jogos", "Family club", "Playground", "Brinquedoteca", "Sauna", "Pet place", "Salão de festas", "Praça teen", "Horta", "Pomar", "Espelho d’água", "Bangalôs"],
      lancamento: {
        construtora: "Perplan", entrega: "Dezembro/2031", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L048", titulo: "Elisios Residence · 2 quartos no Presidente Roosevelt",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-01-01",
      bairro: "Presidente Roosevelt", cidade: 'Uberlândia', condominioNome: "Elisios Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 2, banheiros: 2, vagas: 2, area: 64, areaMax: 76,
      fotos: [FOTO_LANC],
      descricao: "Elisios Residence é um empreendimento em obras da Libri Incorporadora no bairro Presidente Roosevelt, Rua Moacir Lopes de Carvalho, em Uberlândia. Apartamentos com plantas de 64 e 76 m², 2 quartos.\n\nPrevisão de entrega: 07/2026.\n\nOpções disponíveis: 64 m² · 2 quartos (1 suíte) · 1 vaga; 76 m² · 2 quartos (2 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Piscina adulto", "Piscina infantil", "Deck", "Quadra", "Zen plaza", "Playground", "Salão de festas"],
      lancamento: {
        construtora: "Libri", entrega: "Julho/2026", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L049", titulo: "Grandverse Adapt · 2 e 3 quartos no Gávea",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-01-01",
      bairro: "Gávea", cidade: 'Uberlândia', condominioNome: "Grandverse Adapt",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 77,
      fotos: [FOTO_LANC],
      descricao: "Grandverse Adapt é um empreendimento em obras da Perplan no bairro Gávea, Av Joao Naves de Ávila, em Uberlândia. Apartamentos com plantas de 77 a 112 m², 2 e 3 quartos.\n\nPrevisão de entrega: 07/2028.\n\nOpções disponíveis: 77 m² · 2 quartos (2 suítes) · 1 vaga; 91 m² · 3 quartos (1 suíte) · 2 vagas; 112 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Torre única", "Ampla área de lazer", "Condomínio fechado"],
      lazer: ["Piscina", "Espaço family", "Playground", "Salão de festas", "Salão de jogos.", "Academia", "Espaço fitness", "Minimercado", "Quadra de areia", "Quadra poliesportiva", "Espaço gourmet"],
      lancamento: {
        construtora: "Perplan", entrega: "Julho/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L050", titulo: "Harbor · 3 quartos no Patrimônio",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-01-01",
      bairro: "Patrimônio", cidade: 'Uberlândia', condominioNome: "Harbor",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 116, areaMax: 141,
      fotos: [FOTO_LANC],
      descricao: "Harbor é um empreendimento em obras da Machado no bairro Patrimônio, R. Arpoador, em Uberlândia. Apartamentos com plantas de 116 m², 3 quartos.\n\nPrevisão de entrega: 01/2028.\n\nOpções disponíveis: 116 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Bicicletário", "Condomínio fechado"],
      lazer: ["Boteco carioca", "Salão de festas", "Espaço pet", "Piscina climatizada", "Mini parque aquático", "Espaço gourmet", "Espaço fitness", "Mini pomar", "Deck", "Brinquedoteca", "Coworking", "Espaço grill", "Bicicletário", "Espaço Beleza"],
      lancamento: {
        construtora: "Machado", entrega: "Janeiro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L051", titulo: "Mirah · 3 quartos no Altamira",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-01-01",
      bairro: "Altamira", cidade: 'Uberlândia', condominioNome: "Mirah",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 3, area: 111, areaMax: 168,
      fotos: [FOTO_LANC],
      descricao: "Mirah é um empreendimento em obras da ZP Empreendimentos no bairro Altamira, R. Jamil Tannús, em Uberlândia. Apartamentos com plantas de 111 a 135 m², 3 quartos.\n\nPrevisão de entrega: 02/2029.\n\nOpções disponíveis: 111 m² · 3 quartos (3 suítes) · 2 vagas; 130 m² · 3 quartos (3 suítes) · 2 vagas; 135 m² · 3 quartos (3 suítes) · 3 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Pet place", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Academia", "Espaço gourmet", "Pet place", "Piscina adulto", "Piscina infantil", "Playground", "Salão de festas"],
      lancamento: {
        construtora: "ZP", entrega: "Fevereiro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L052", titulo: "Piatra · 2 quartos no Lidice",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-01-01",
      bairro: "Lidice", cidade: 'Uberlândia', condominioNome: "Piatra",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 2, banheiros: 2, vagas: 2, area: 77, areaMax: 217,
      fotos: [FOTO_LANC],
      descricao: "Piatra é um empreendimento em obras da Alexandre Leite Arquitetura, Persa Incorporações no bairro Lidice, Rua Carajás, em Uberlândia. Apartamentos com plantas de 77 a 128 m², 2 quartos.\n\nPrevisão de entrega: 07/2026.\n\nOpções disponíveis: 77 m² · 2 quartos (1 suíte) · 1 vaga; 78 m² · 2 quartos (1 suíte) · 1 vaga; 128 m² · 2 quartos (2 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Pet place", "Bicicletário", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Academia", "Bicicletário", "Brinquedoteca", "Espaço poliesportivo", "Espaço fogo", "Espaço gourmet", "Pet place", "Piscina adulto", "Playground", "Quadra de beach tennis", "Salão de festas", "Sauna úmida", "Lobby", "Deck"],
      lancamento: {
        construtora: "Persa", entrega: "Julho/2026", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L053", titulo: "Porto do Granja · lotes no Granja Marileusa",
      tipo: "lote", categorias: ["lancamento", "lote"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2025-01-01",
      bairro: "Granja Marileusa", cidade: 'Uberlândia', condominioNome: "Porto do Granja",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, suites: 0, banheiros: 0, vagas: 0, area: 501,
      fotos: [FOTO_LANC],
      descricao: "Porto do Granja é um empreendimento em obras da Granja Marileusa no bairro Granja Marileusa, Av. Lapa do Lobo, em Uberlândia. Loteamento com lotes de 501 a 549 m².\n\nPrevisão de entrega: 12/2030.\n\nOpções disponíveis: Lote de 501 m²; Lote de 518 m²; Lote de 549 m².\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: [],
      lazer: ["Quadra", "Wine bar", "Salão de festas", "Brinquedoteca", "Academia", "Piscina", "Deck", "Pet place", "Playground", "Bar", "Lounge"],
      lancamento: {
        construtora: "Granja Marileusa", entrega: "Dezembro/2030", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L054", titulo: "Tramonto · 3 quartos no Gávea",
      tipo: "apartamento", categorias: ["lancamento", "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-01-01",
      bairro: "Gávea", cidade: 'Uberlândia', condominioNome: "Tramonto",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 164, areaMax: 252,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9956001",
      descricao: "Tramonto é um empreendimento em obras da Maxi Construtora no bairro Gávea, Rua Marlene Colesanti, em Uberlândia. Apartamentos com plantas de 164 m², 3 quartos.\n\nPrevisão de entrega: 08/2028.\n\nOpções disponíveis: 164 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Pet place", "Condomínio fechado", "Alto padrão de acabamento"],
      lazer: ["Academia", "Brinquedoteca", "Coworking", "Espaço gourmet", "Sala de jogos", "Pet place", "Piscina adulto", "Piscina infanil"],
      lancamento: {
        construtora: "Maxi", entrega: "Agosto/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L055", titulo: "Dot. · 1 a 3 quartos no Granja Marileusa",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Granja Marileusa", cidade: 'Uberlândia', condominioNome: "Dot.",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 42, areaMax: 84,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9901442",
      descricao: "Dot. é um empreendimento pronto da Bild no bairro Granja Marileusa, Rua Sintra, em Uberlândia. Apartamentos com plantas de 42 a 84 m², 1 a 3 quartos.\n\nEntregue em: 04/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["21 andares", "168 unidades", "8 unidades por andar", "3 elevadores", "Aquecimento a gás", "Medidor de gás individual", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Bild", entrega: "Entregue (Abril/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L056", titulo: "Cadro · 1 a 2 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Cadro",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 27, areaMax: 62,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9432882",
      descricao: "Cadro é um empreendimento em obras da Maxi Incorporadora no bairro Santa Mônica, Av. Ubiratan Honório de Castro, em Uberlândia. Apartamentos com plantas de 27 a 62 m², 1 a 2 quartos.\n\nPrevisão de entrega: 10/2029.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["16 andares", "167 unidades", "13 unidades por andar", "2 elevadores", "Medidor de gás individual", "Previsão para ar-condicionado", "Projeto: Zied Sabbagh"],
      lazer: [],
      lancamento: {
        construtora: "Maxi", entrega: "Outubro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L057", titulo: "Signat · 2 a 3 quartos no Jardim Sul",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Jardim Sul", cidade: 'Uberlândia', condominioNome: "Signat",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 68, areaMax: 124,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9770493",
      descricao: "Signat é um empreendimento pronto da Bild no bairro Jardim Sul, Alameda Pastor Pompeo Zanatta, em Uberlândia. Apartamentos com plantas de 68 a 124 m², 2 a 3 quartos.\n\nEntregue em: 11/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["23 andares", "178 unidades", "8 unidades por andar", "4 elevadores", "Aquecimento a gás", "Medidor de gás individual", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Bild", entrega: "Entregue (Novembro/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L058", titulo: "Residencial Bella Vita · 2 quartos no Jardim Espanha",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Jardim Espanha", cidade: 'Uberlândia', condominioNome: "Residencial Bella Vita",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 52, areaMax: 63,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9256126",
      descricao: "Residencial Bella Vita é um empreendimento em obras da Urbani Construtora no bairro Jardim Espanha, Rua Betis, em Uberlândia. Apartamentos com plantas de 52 a 63 m², 2 quartos.\n\nPrevisão de entrega: 10/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["9 andares", "54 unidades", "6 unidades por andar", "1 elevador", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Urbani", entrega: "Outubro/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L059", titulo: "Leván · 3 quartos no Gávea",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Gávea", cidade: 'Uberlândia', condominioNome: "Leván",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 115, areaMax: 269,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9263190",
      descricao: "Leván é um empreendimento em obras da Maxi no bairro Gávea, Rua Nininha Rocha, em Uberlândia. Apartamentos com plantas de 115 a 269 m², 3 quartos.\n\nPrevisão de entrega: 07/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["22 andares", "78 unidades", "4 unidades por andar", "4 elevadores", "Aquecimento a gás", "Medidor de gás individual", "Previsão para ar-condicionado", "Projeto: Alexandre Leite Arquitetos Associados"],
      lazer: [],
      lancamento: {
        construtora: "Maxi", entrega: "Julho/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L060", titulo: "Union Landscape · 2 quartos no Shopping Park",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Shopping Park", cidade: 'Uberlândia', condominioNome: "Union Landscape",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 56, areaMax: 58,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9972138",
      descricao: "Union Landscape é um empreendimento pronto da HLTS no bairro Shopping Park, Rua Haydée Soares Vasconcelos, em Uberlândia. Apartamentos com plantas de 56 a 58 m², 2 quartos.\n\nEntregue em: 12/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["10 andares", "20 unidades", "8 unidades por andar", "2 elevadores"],
      lazer: [],
      lancamento: {
        construtora: "HLTS", entrega: "Entregue (Dezembro/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L061", titulo: "Soul Studios · studios e 1 quarto no Santa Mônica",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Soul Studios",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 1, suites: 0, banheiros: 0, vagas: 0, area: 28, areaMax: 44,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9139531",
      descricao: "Soul Studios é um empreendimento em obras da Maesa no bairro Santa Mônica, Avenida Segismundo Pereira, em Uberlândia. Apartamentos com plantas de 28 a 44 m², studios e 1 quarto.\n\nPrevisão de entrega: 11/2028.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["16 andares", "77 unidades", "7 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Maesa", entrega: "Novembro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L062", titulo: "Legacy Residence · 3 quartos no Patrimônio",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Patrimônio", cidade: 'Uberlândia', condominioNome: "Legacy Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 90, areaMax: 179,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9272332",
      descricao: "Legacy Residence é um empreendimento pronto da Machado Pacheco no bairro Patrimônio, Rua Ipanema, em Uberlândia. Apartamentos com plantas de 90 a 179 m², 3 quartos.\n\nEntregue em: 12/2023.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["10 andares", "34 unidades", "4 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Pacheco", entrega: "Entregue (Dezembro/2023)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L063", titulo: "Grecco · 2 a 4 quartos no Jardim Finotti",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Jardim Finotti", cidade: 'Uberlândia', condominioNome: "Grecco",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 4, suites: 0, banheiros: 0, vagas: 0, area: 80, areaMax: 275,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9344777",
      descricao: "Grecco é um empreendimento em obras da Maxi Incorporadora no bairro Jardim Finotti, Rua Izaú Rangel de Mendonça, em Uberlândia. Apartamentos com plantas de 80 a 275 m², 2 a 4 quartos.\n\nEntregue em: 12/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["26 andares", "125 unidades", "5 unidades por andar", "3 elevadores", "Medidor de gás individual", "Previsão para ar-condicionado", "Projeto: Alexandre Leite"],
      lazer: [],
      lancamento: {
        construtora: "Maxi", entrega: "Dezembro/2026", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L064", titulo: "Akoya Colina · 3 quartos no Morada da Colina",
      tipo: "apartamento", categorias: ["lancamento",  "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Morada da Colina", cidade: 'Uberlândia', condominioNome: "Akoya Colina",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 262, areaMax: 575,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9712410",
      descricao: "Akoya Colina é um empreendimento em obras da CS Franco no bairro Morada da Colina, Rua Anita, em Uberlândia. Apartamentos com plantas de 262 a 575 m², 3 quartos.\n\nPrevisão de entrega: 02/2029.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["24 andares", "44 unidades", "2 unidades por andar", "3 elevadores", "Aquecimento a gás", "Medidor de gás individual", "Projeto: Rende Arquitetura"],
      lazer: [],
      lancamento: {
        construtora: "CS Franco", entrega: "Fevereiro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L065", titulo: "Ecopark I · lotes de 250 a 369 m² no Shopping Park",
      tipo: "lote", categorias: ["lote"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Shopping Park", cidade: 'Uberlândia', condominioNome: "Ecopark I",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, quartosMax: 0, suites: 0, banheiros: 0, vagas: 0, area: 250, areaMax: 369,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9654211",
      descricao: "Ecopark I é um loteamento da Inconew no bairro Shopping Park, Rua Sebastião Irias de Matos, em Uberlândia, com lotes de 250 a 369 m².\n\nEntregue em: 05/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["17 lotes"],
      lazer: [],
      lancamento: {
        construtora: "Inconew", entrega: "Entregue (Maio/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L066", titulo: "Ecopark II · lotes de 250 a 324 m² no Shopping Park",
      tipo: "lote", categorias: ["lote"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Shopping Park", cidade: 'Uberlândia', condominioNome: "Ecopark II",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, quartosMax: 0, suites: 0, banheiros: 0, vagas: 0, area: 250, areaMax: 324,
      fotos: [FOTO_LANC],
      hotsite: "https://main.draodhn69q581.amplifyapp.com/hotsite/9441222",
      descricao: "Ecopark II é um loteamento da Inconew no bairro Shopping Park, Rua Sebastião Irias de Matos, em Uberlândia, com lotes de 250 a 324 m².\n\nEntregue em: 05/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["117 lotes"],
      lazer: [],
      lancamento: {
        construtora: "Inconew", entrega: "Entregue (Maio/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L067", titulo: "Supreme Tower · 2 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Supreme Tower",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 61, areaMax: 67,
      fotos: [FOTO_LANC],
      descricao: "Supreme Tower é um empreendimento em obras da ATP no bairro Santa Mônica, Rua João Velasco de Andrade, em Uberlândia. Apartamentos com plantas de 61 a 67 m², 2 quartos.\n\nEntregue em: 09/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["7 andares", "35 unidades", "5 unidades por andar", "1 elevador", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "ATP", entrega: "Setembro/2026", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L068", titulo: "Edge Granja · 1 a 2 quartos no Granja Marileusa",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Granja Marileusa", cidade: 'Uberlândia', condominioNome: "Edge Granja",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 31, areaMax: 336,
      fotos: [FOTO_LANC],
      descricao: "Edge Granja é um empreendimento em obras da Manzan no bairro Granja Marileusa, Rua Lapa do Lobo, em Uberlândia. Apartamentos com plantas de 31 a 336 m², 1 a 2 quartos.\n\nPrevisão de entrega: 12/2028.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["18 andares", "19 unidades", "10 unidades por andar", "3 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Manzan", entrega: "Dezembro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L069", titulo: "Solis Residence · 2 quartos no Morumbi",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Morumbi", cidade: 'Uberlândia', condominioNome: "Solis Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 60, areaMax: 105,
      fotos: [FOTO_LANC],
      descricao: "Solis Residence é um empreendimento em obras da Rummo Empreendimentos no bairro Morumbi, Rua Oratório, em Uberlândia. Apartamentos com plantas de 60 a 105 m², 2 quartos.\n\nPrevisão de entrega: 01/2029.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["11 andares", "288 unidades", "8 unidades por andar", "6 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Rummo", entrega: "Janeiro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L070", titulo: "Soho · 1 a 3 quartos no Patrimônio",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Patrimônio", cidade: 'Uberlândia', condominioNome: "Soho",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 69, areaMax: 162,
      fotos: [FOTO_LANC],
      descricao: "Soho é um empreendimento em obras da R. Freitas no bairro Patrimônio, Avenida Liberdade, em Uberlândia. Apartamentos com plantas de 69 a 162 m², 1 a 3 quartos.\n\nPrevisão de entrega: 06/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["16 andares", "84 unidades", "6 unidades por andar", "3 elevadores", "Medidor de gás individual", "Previsão para ar-condicionado", "Projeto: Alessandro Rende"],
      lazer: [],
      lancamento: {
        construtora: "R. Freitas", entrega: "Junho/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L071", titulo: "Priscilla Sampaio · 3 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["novo",  "alto-padrao"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Priscilla Sampaio",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 160, areaMax: 160,
      fotos: [FOTO_LANC],
      descricao: "Priscilla Sampaio é um empreendimento pronto da Maesa no bairro Santa Mônica, Rua Antônio Fortunato da Silva, em Uberlândia. Apartamentos com plantas de 160 m², 3 quartos.\n\nEntregue em: 06/2023.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["4 andares", "8 unidades", "2 unidades por andar", "1 elevador", "Aquecimento a gás", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Maesa", entrega: "Entregue (Junho/2023)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L072", titulo: "Beaumont Santa Mônica · 3 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Beaumont Santa Mônica",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 107, areaMax: 123,
      fotos: [FOTO_LANC],
      descricao: "Beaumont Santa Mônica é um empreendimento pronto da Machado Incorporadora no bairro Santa Mônica, Rua Péricles Vieira da Mota, em Uberlândia. Apartamentos com plantas de 107 a 123 m², 3 quartos.\n\nEntregue em: 12/2024.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["11 andares", "40 unidades", "4 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Machado", entrega: "Entregue (Dezembro/2024)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L073", titulo: "Nápoles · 2 quartos no Pampulha",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Pampulha", cidade: 'Uberlândia', condominioNome: "Nápoles",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 50, areaMax: 58,
      fotos: [FOTO_LANC],
      descricao: "Nápoles é um empreendimento pronto da Machado Incorporadora no bairro Pampulha, Rua Leopoldo Bulhões, em Uberlândia. Apartamentos com plantas de 50 a 58 m², 2 quartos.\n\nEntregue em: 10/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["3 andares", "19 unidades", "6 unidades por andar", "1 elevador", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Machado", entrega: "Entregue (Outubro/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L074", titulo: "Gaia Residence · 2 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Gaia Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 60, areaMax: 66,
      fotos: [FOTO_LANC],
      descricao: "Gaia Residence é um empreendimento pronto da Machado Incorporadora no bairro Santa Mônica, Rua Jornalista João de Oliveira, em Uberlândia. Apartamentos com plantas de 60 a 66 m², 2 quartos.\n\nEntregue em: 11/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["9 andares", "40 unidades", "5 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Machado", entrega: "Entregue (Novembro/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L075", titulo: "Infinity Living · 1 a 3 quartos no Patrimônio",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Patrimônio", cidade: 'Uberlândia', condominioNome: "Infinity Living",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 52, areaMax: 96,
      fotos: [FOTO_LANC],
      descricao: "Infinity Living é um empreendimento pronto da Machado Pacheco no bairro Patrimônio, Rua Pão de Açucar, em Uberlândia. Apartamentos com plantas de 52 a 96 m², 1 a 3 quartos.\n\nEntregue em: 03/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["15 andares", "84 unidades", "6 unidades por andar", "3 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Pacheco", entrega: "Entregue (Março/2026)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L076", titulo: "Cambará Residence · 2 a 3 quartos no Tibery",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Tibery", cidade: 'Uberlândia', condominioNome: "Cambará Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 69, areaMax: 88,
      fotos: [FOTO_LANC],
      descricao: "Cambará Residence é um empreendimento pronto da Vivamus no bairro Tibery, Avenida Suécia, em Uberlândia. Apartamentos com plantas de 69 a 88 m², 2 a 3 quartos.\n\nEntregue em: 12/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["10 andares", "80 unidades", "4 unidades por andar", "2 elevadores"],
      lazer: [],
      lancamento: {
        construtora: "Vivamus", entrega: "Entregue (Dezembro/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L077", titulo: "La Vie 23 · 2 a 3 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "La Vie 23",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 66, areaMax: 90,
      fotos: [FOTO_LANC],
      descricao: "La Vie 23 é um empreendimento em obras da Machado Incorporadora no bairro Santa Mônica, Rua José Lélis França, em Uberlândia. Apartamentos com plantas de 66 a 90 m², 2 a 3 quartos.\n\nPrevisão de entrega: 03/2028.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["10 andares", "36 unidades", "4 unidades por andar", "1 elevador"],
      lazer: [],
      lancamento: {
        construtora: "Machado", entrega: "Março/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L078", titulo: "Moove Residence · 3 quartos no Cazeca",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Cazeca", cidade: 'Uberlândia', condominioNome: "Moove Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 91, areaMax: 91,
      fotos: [FOTO_LANC],
      descricao: "Moove Residence é um empreendimento pronto da ZP empreendimentos no bairro Cazeca, Rua Mário Rezende Ribeiro, em Uberlândia. Apartamentos com plantas de 91 m², 3 quartos.\n\nEntregue em: 05/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["10 andares", "18 unidades", "2 unidades por andar", "1 elevador", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "ZP", entrega: "Entregue (Maio/2026)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L079", titulo: "Otília · pré-lançamento no Morada da Colina",
      tipo: "apartamento", categorias: ["lancamento"], status: "lancamento", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Morada da Colina", cidade: 'Uberlândia', condominioNome: "Otília",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, quartosMax: 0, suites: 0, banheiros: 0, vagas: 0, area: 0, areaMax: 0,
      fotos: [FOTO_LANC],
      descricao: "Otília é um pré-lançamento da Elbrus no bairro Morada da Colina, Rua Otília Souza Oliveira, em Uberlândia.\n\nPrevisão de entrega: 12/2028.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["16 andares", "28 unidades", "2 unidades por andar", "2 elevadores", "Previsão para ar-condicionado", "Projeto: Alexandre Leite Arquitetos"],
      lazer: [],
      lancamento: {
        construtora: "Elbrus", entrega: "Dezembro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L080", titulo: "World Trade Center Uberlândia · plantas de 130 a 861 m² no Morada da Colina",
      tipo: "apartamento", categorias: ["lancamento",  "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Morada da Colina", cidade: 'Uberlândia', condominioNome: "World Trade Center Uberlândia",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, quartosMax: 0, suites: 0, banheiros: 0, vagas: 0, area: 130, areaMax: 861,
      fotos: [FOTO_LANC],
      descricao: "World Trade Center Uberlândia é um empreendimento em obras da Inconew no bairro Morada da Colina, Avenida dos Vinhedos, em Uberlândia. Apartamentos com plantas de 130 a 861 m².\n\nPrevisão de entrega: 12/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["30 andares", "59 unidades", "4 unidades por andar", "10 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Inconew", entrega: "Dezembro/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L081", titulo: "Residencial Milão · 2 quartos no Pampulha",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Pampulha", cidade: 'Uberlândia', condominioNome: "Residencial Milão",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 50, areaMax: 58,
      fotos: [FOTO_LANC],
      descricao: "Residencial Milão é um empreendimento pronto da Machado Incorporadora no bairro Pampulha, Rua Bernardo de Vasconcelos, em Uberlândia. Apartamentos com plantas de 50 a 58 m², 2 quartos.\n\nEntregue em: 01/2022.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["3 andares", "18 unidades", "6 unidades por andar", "1 elevador"],
      lazer: [],
      lancamento: {
        construtora: "Machado", entrega: "Entregue (Janeiro/2022)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L082", titulo: "Rio 1233 · 3 a 4 quartos no Cazeca",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Cazeca", cidade: 'Uberlândia', condominioNome: "Rio 1233",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 4, suites: 0, banheiros: 0, vagas: 0, area: 118, areaMax: 241,
      fotos: [FOTO_LANC],
      descricao: "Rio 1233 é um empreendimento em obras da Urbanix Incorporadora no bairro Cazeca, Avenida Rio Branco, em Uberlândia. Apartamentos com plantas de 118 a 241 m², 3 a 4 quartos.\n\nPrevisão de entrega: 12/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["14 andares", "52 unidades", "4 unidades por andar", "2 elevadores", "Medidor de gás individual", "Previsão para ar-condicionado", "Projeto: Finotti Arquitetura / Ar.te Arquitetura"],
      lazer: [],
      lancamento: {
        construtora: "Urbanix", entrega: "Dezembro/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L083", titulo: "Mozaic · 3 quartos no Jardim Sul",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Jardim Sul", cidade: 'Uberlândia', condominioNome: "Mozaic",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 93, areaMax: 107,
      fotos: [FOTO_LANC],
      descricao: "Mozaic é um empreendimento pronto da Bild no bairro Jardim Sul, Avenida Landscape, em Uberlândia. Apartamentos com plantas de 93 a 107 m², 3 quartos.\n\nEntregue em: 07/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["26 andares", "152 unidades", "6 unidades por andar", "4 elevadores", "Aquecimento a gás", "Medidor de gás individual", "Previsão para ar-condicionado", "Projeto: Studio Bild"],
      lazer: [],
      lancamento: {
        construtora: "Bild", entrega: "Entregue (Julho/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L084", titulo: "Caribe · 3 quartos no Patrimônio",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Patrimônio", cidade: 'Uberlândia', condominioNome: "Caribe",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 101, areaMax: 236,
      fotos: [FOTO_LANC],
      descricao: "Caribe é um empreendimento pronto da Pacheco no bairro Patrimônio, Rua Tenente Rafael de Freitas, em Uberlândia. Apartamentos com plantas de 101 a 236 m², 3 quartos.\n\nEntregue em: 01/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["10 andares", "38 unidades", "4 unidades por andar", "2 elevadores", "Medidor de gás individual"],
      lazer: [],
      lancamento: {
        construtora: "Pacheco", entrega: "Entregue (Janeiro/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L085", titulo: "Âmbar Health Center · salas comerciais no Morada da Colina",
      tipo: "sala", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2026-12-01",
      bairro: "Morada da Colina", cidade: 'Uberlândia', condominioNome: "Âmbar Health Center",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, quartosMax: 0, suites: 0, banheiros: 0, vagas: 0, area: 27, areaMax: 57,
      fotos: [FOTO_LANC],
      descricao: "Âmbar Health Center é um empreendimento pronto da Bild no bairro Morada da Colina, Avenida dos Vinhedos, em Uberlândia. Salas comerciais com plantas de 27 a 57 m².\n\nEntregue em: 02/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["3 andares", "43 unidades", "15 unidades por andar", "2 elevadores", "Aquecimento a gás", "Medidor de gás individual", "Previsão para ar-condicionado", "Projeto: Soma Studio"],
      lazer: [],
      lancamento: {
        construtora: "Bild", entrega: "Entregue (Fevereiro/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L086", titulo: "Louis 1163 · 1 quarto no Umuarama",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2026-12-01",
      bairro: "Umuarama", cidade: 'Uberlândia', condominioNome: "Louis 1163",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 1, suites: 0, banheiros: 0, vagas: 0, area: 35, areaMax: 37,
      fotos: [FOTO_LANC],
      descricao: "Louis 1163 é um empreendimento em obras da Select no bairro Umuarama, Rua Doutor Luiz Antônio Waack, em Uberlândia. Apartamentos com plantas de 35 a 37 m², 1 quarto.\n\nPrevisão de entrega: 12/2028.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["14 andares", "84 unidades", "6 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Select", entrega: "Dezembro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L087", titulo: "Origon · 2 quartos no Shopping Park",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Shopping Park", cidade: 'Uberlândia', condominioNome: "Origon",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 51, areaMax: 87,
      fotos: [FOTO_LANC],
      descricao: "Origon é um empreendimento pronto da Vitta no bairro Shopping Park, Avenida Ana Carolina Machado, em Uberlândia. Apartamentos com plantas de 51 a 87 m², 2 quartos.\n\nEntregue em: 11/2024.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["15 andares", "248 unidades", "8 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Vitta", entrega: "Entregue (Novembro/2024)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L088", titulo: "Santorini · 3 a 4 quartos no Saraiva",
      tipo: "apartamento", categorias: ["novo",  "alto-padrao"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Saraiva", cidade: 'Uberlândia', condominioNome: "Santorini",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 4, suites: 0, banheiros: 0, vagas: 0, area: 171, areaMax: 171,
      fotos: [FOTO_LANC],
      descricao: "Santorini é um empreendimento pronto da Pacheco no bairro Saraiva, Rua Armando Lombardi, em Uberlândia. Apartamentos com plantas de 171 m², 3 a 4 quartos.\n\nEntregue em: 04/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["12 andares", "22 unidades", "2 unidades por andar", "2 elevadores", "Medidor de gás individual", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Pacheco", entrega: "Entregue (Abril/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L089", titulo: "Edge Nexus · 1 a 2 quartos no Jardim Sul",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Jardim Sul", cidade: 'Uberlândia', condominioNome: "Edge Nexus",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 31, areaMax: 67,
      fotos: [FOTO_LANC],
      descricao: "Edge Nexus é um empreendimento em obras da Manzan no bairro Jardim Sul, Avenida Landscape, em Uberlândia. Apartamentos com plantas de 31 a 67 m², 1 a 2 quartos.\n\nPrevisão de entrega: 07/2029.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["8 andares", "114 unidades", "8 unidades por andar", "3 elevadores", "Aquecimento a gás", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Manzan", entrega: "Julho/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L090", titulo: "Dhauss · 1 quarto no Saraiva",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2026-12-01",
      bairro: "Saraiva", cidade: 'Uberlândia', condominioNome: "Dhauss",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 1, suites: 0, banheiros: 0, vagas: 0, area: 43, areaMax: 44,
      fotos: [FOTO_LANC],
      descricao: "Dhauss é um empreendimento em obras da Pacheco no bairro Saraiva, Avenida Anselmo Alves dos Santos, em Uberlândia. Apartamentos com plantas de 43 a 44 m², 1 quarto.\n\nPrevisão de entrega: 08/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["14 andares", "26 unidades", "2 unidades por andar", "3 elevadores", "Medidor de gás individual", "Previsão para ar-condicionado", "Projeto: Deyler Tavares e AR.TE"],
      lazer: [],
      lancamento: {
        construtora: "Pacheco", entrega: "Agosto/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L091", titulo: "Antares · 3 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Antares",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 103, areaMax: 105,
      fotos: [FOTO_LANC],
      descricao: "Antares é um empreendimento pronto da Pacheco no bairro Santa Mônica, Avenida César Finotti, em Uberlândia. Apartamentos com plantas de 103 a 105 m², 3 quartos.\n\nEntregue em: 01/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["12 andares", "44 unidades", "4 unidades por andar", "2 elevadores", "Medidor de gás individual"],
      lazer: [],
      lancamento: {
        construtora: "Pacheco", entrega: "Entregue (Janeiro/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L092", titulo: "Jardim Mansour · 2 quartos no Residencial Fruta do Conde",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Residencial Fruta do Conde", cidade: 'Uberlândia', condominioNome: "Jardim Mansour",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 47, areaMax: 51,
      fotos: [FOTO_LANC],
      descricao: "Jardim Mansour é um empreendimento em obras da MOR no bairro Residencial Fruta do Conde, Rua Celso Eugenio da Silva, em Uberlândia. Apartamentos com plantas de 47 a 51 m², 2 quartos.\n\nPrevisão de entrega: 12/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["10 andares", "240 unidades", "4 unidades por andar", "1 elevador"],
      lazer: [],
      lancamento: {
        construtora: "MOR", entrega: "Dezembro/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L093", titulo: "Isaac 321 · 3 a 4 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Isaac 321",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 4, suites: 0, banheiros: 0, vagas: 0, area: 82, areaMax: 216,
      fotos: [FOTO_LANC],
      descricao: "Isaac 321 é um empreendimento pronto da Morais Construtora no bairro Santa Mônica, Rua Isaac de Oliveira, em Uberlândia. Apartamentos com plantas de 82 a 216 m², 3 a 4 quartos.\n\nEntregue em: 03/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["10 andares", "25 unidades", "3 unidades por andar", "2 elevadores", "Previsão para ar-condicionado", "Projeto: Duseujeitinho"],
      lazer: [],
      lancamento: {
        construtora: "Morais", entrega: "Entregue (Março/2026)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L094", titulo: "Union Vereda · 2 quartos no Jaraguá",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Jaraguá", cidade: 'Uberlândia', condominioNome: "Union Vereda",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 56, areaMax: 93,
      fotos: [FOTO_LANC],
      descricao: "Union Vereda é um empreendimento em obras da HLTS no bairro Jaraguá, Avenida Aspirante Mega, em Uberlândia. Apartamentos com plantas de 56 a 93 m², 2 quartos.\n\nPrevisão de entrega: 12/2028.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["10 andares", "220 unidades", "8 unidades por andar", "2 elevadores"],
      lazer: [],
      lancamento: {
        construtora: "HLTS", entrega: "Dezembro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L095", titulo: "Auten · 2 a 3 quartos no Jardim Sul",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Jardim Sul", cidade: 'Uberlândia', condominioNome: "Auten",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 68, areaMax: 81,
      fotos: [FOTO_LANC],
      descricao: "Auten é um empreendimento pronto da Bild no bairro Jardim Sul, Avenida Landscape, em Uberlândia. Apartamentos com plantas de 68 a 81 m², 2 a 3 quartos.\n\nEntregue em: 05/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["25 andares", "200 unidades", "8 unidades por andar", "4 elevadores", "Aquecimento a gás", "Medidor de gás individual", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Bild", entrega: "Entregue (Maio/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L096", titulo: "Dolce Vita · 3 quartos no Jardim Inconfidência",
      tipo: "apartamento", categorias: ["lancamento",  "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Jardim Inconfidência", cidade: 'Uberlândia', condominioNome: "Dolce Vita",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 134, areaMax: 190,
      fotos: [FOTO_LANC],
      descricao: "Dolce Vita é um empreendimento em obras da Persa no bairro Jardim Inconfidência, Avenida do Alferes, em Uberlândia. Apartamentos com plantas de 134 a 190 m², 3 quartos.\n\nEntregue em: 07/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["1 andares", "44 unidades", "44 unidades por andar", "Aquecimento a gás", "Medidor de gás individual", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Persa", entrega: "Julho/2026", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L097", titulo: "Actual House · 1 a 2 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Actual House",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 26, areaMax: 53,
      fotos: [FOTO_LANC],
      descricao: "Actual House é um empreendimento pronto da Opção no bairro Santa Mônica, Rua Antônio de Souza Franqueiro, em Uberlândia. Apartamentos com plantas de 26 a 53 m², 1 a 2 quartos.\n\nEntregue em: 09/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["9 andares", "157 unidades", "17 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Opção", entrega: "Entregue (Setembro/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L098", titulo: "Terraço Sky · 1 a 2 quartos no Centro",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Centro", cidade: 'Uberlândia', condominioNome: "Terraço Sky",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 40, areaMax: 70,
      fotos: [FOTO_LANC],
      descricao: "Terraço Sky é um empreendimento em obras da Realiza no bairro Centro, Rua Quintino Bocaiúva, em Uberlândia. Apartamentos com plantas de 40 a 70 m², 1 a 2 quartos.\n\nPrevisão de entrega: 04/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["20 andares", "160 unidades", "8 unidades por andar", "4 elevadores", "Projeto: Lins Galvão \\u0026 Aline Borges"],
      lazer: [],
      lancamento: {
        construtora: "Realiza", entrega: "Abril/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L099", titulo: "Lumina Finotti · 1 a 2 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Lumina Finotti",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 36, areaMax: 98,
      fotos: [FOTO_LANC],
      descricao: "Lumina Finotti é um empreendimento em obras da Resende Construtora no bairro Santa Mônica, AV CÉSAR FINOTTI, em Uberlândia. Apartamentos com plantas de 36 a 98 m², 1 a 2 quartos.\n\nPrevisão de entrega: 02/2028.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["10 andares", "36 unidades", "4 unidades por andar", "1 elevador", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Resende", entrega: "Fevereiro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L100", titulo: "Belvedere · 2 a 3 quartos no Tubalina",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Tubalina", cidade: 'Uberlândia', condominioNome: "Belvedere",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 70, areaMax: 166,
      fotos: [FOTO_LANC],
      descricao: "Belvedere é um empreendimento em obras da Manzan no bairro Tubalina, Rua Aniceto Pereira, em Uberlândia. Apartamentos com plantas de 70 a 166 m², 2 a 3 quartos.\n\nPrevisão de entrega: 07/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["13 andares", "104 unidades", "4 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Manzan", entrega: "Julho/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L101", titulo: "Santa Maria Lifestyle · 3 quartos no Saraiva",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Saraiva", cidade: 'Uberlândia', condominioNome: "Santa Maria Lifestyle",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 112, areaMax: 112,
      fotos: [FOTO_LANC],
      descricao: "Santa Maria Lifestyle é um empreendimento pronto da ZP empreendimentos no bairro Saraiva, Avenida José Zacharias Junqueira, em Uberlândia. Apartamentos com plantas de 112 m², 3 quartos.\n\nEntregue em: 03/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["16 andares", "56 unidades", "4 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "ZP", entrega: "Entregue (Março/2026)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L102", titulo: "Arysta · 2 quartos no Shopping Park",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Shopping Park", cidade: 'Uberlândia', condominioNome: "Arysta",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 51, areaMax: 95,
      fotos: [FOTO_LANC],
      descricao: "Arysta é um empreendimento em obras da Vitta no bairro Shopping Park, Rua Rita Pereira de Rezende, em Uberlândia. Apartamentos com plantas de 51 a 95 m², 2 quartos.\n\nEntregue em: 05/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["16 andares", "262 unidades", "8 unidades por andar", "2 elevadores", "Previsão para ar-condicionado", "Projeto: Soma Studio"],
      lazer: [],
      lancamento: {
        construtora: "Vitta", entrega: "Maio/2026", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L103", titulo: "Mauá · 3 quartos no Tabajaras",
      tipo: "apartamento", categorias: ["lancamento",  "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Tabajaras", cidade: 'Uberlândia', condominioNome: "Mauá",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 172, areaMax: 363,
      fotos: [FOTO_LANC],
      descricao: "Mauá é um empreendimento em obras da Persa no bairro Tabajaras, Rua Virgílio Melo Franco, em Uberlândia. Apartamentos com plantas de 172 a 363 m², 3 quartos.\n\nPrevisão de entrega: 07/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["13 andares", "26 unidades", "2 unidades por andar", "3 elevadores", "Aquecimento a gás", "Medidor de gás individual", "Projeto: Zero Ponto Quatro e Dalton Castro"],
      lazer: [],
      lancamento: {
        construtora: "Persa", entrega: "Julho/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L104", titulo: "Matiz · 1 a 2 quartos no Minas Gerais",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Minas Gerais", cidade: 'Uberlândia', condominioNome: "Matiz",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 42, areaMax: 77,
      fotos: [FOTO_LANC],
      descricao: "Matiz é um empreendimento em obras da Vitta no bairro Minas Gerais, Rua Ruth Rocha, em Uberlândia. Apartamentos com plantas de 42 a 77 m², 1 a 2 quartos.\n\nPrevisão de entrega: 07/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["15 andares", "128 unidades", "8 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Vitta", entrega: "Julho/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L105", titulo: "Melliê · 3 a 4 quartos no Jardim Karaíba",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Jardim Karaíba", cidade: 'Uberlândia', condominioNome: "Melliê",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 4, suites: 0, banheiros: 0, vagas: 0, area: 102, areaMax: 239,
      fotos: [FOTO_LANC],
      descricao: "Melliê é um empreendimento em obras da Bild no bairro Jardim Karaíba, Rua José Elias, em Uberlândia. Apartamentos com plantas de 102 a 239 m², 3 a 4 quartos.\n\nEntregue em: 08/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["27 andares", "159 unidades", "6 unidades por andar", "4 elevadores", "Aquecimento a gás", "Medidor de gás individual", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Bild", entrega: "Agosto/2026", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L106", titulo: "Jardim Sul · 2 quartos no Shopping Park",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Shopping Park", cidade: 'Uberlândia', condominioNome: "Jardim Sul",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 39, areaMax: 39,
      fotos: [FOTO_LANC],
      descricao: "Jardim Sul é um empreendimento em obras da Vitta no bairro Shopping Park, Rua Ari de Souza Neves, em Uberlândia. Apartamentos com plantas de 39 m², 2 quartos.\n\nPrevisão de entrega: 11/2028.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["3 andares", "303 unidades", "4 unidades por andar", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Vitta", entrega: "Novembro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L107", titulo: "Unilife · 1 a 2 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Unilife",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 35, areaMax: 61,
      fotos: [FOTO_LANC],
      descricao: "Unilife é um empreendimento pronto da Machado Incorporadora no bairro Santa Mônica, Rua Tomaz Falbo, em Uberlândia. Apartamentos com plantas de 35 a 61 m², 1 a 2 quartos.\n\nEntregue em: 07/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["8 andares", "35 unidades", "5 unidades por andar", "1 elevador"],
      lazer: [],
      lancamento: {
        construtora: "Machado", entrega: "Entregue (Julho/2026)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L108", titulo: "Granverse Garden · 3 quartos no Gávea",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Gávea", cidade: 'Uberlândia', condominioNome: "Granverse Garden",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 95, areaMax: 115,
      fotos: [FOTO_LANC],
      descricao: "Granverse Garden é um empreendimento pronto da Perplan no bairro Gávea, Rua GS, em Uberlândia. Apartamentos com plantas de 95 a 115 m², 3 quartos.\n\nEntregue em: 07/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["26 andares", "156 unidades", "6 unidades por andar", "4 elevadores", "Projeto: Rivaben, Núcleo \\u0026 Cris Matumoto"],
      lazer: [],
      lancamento: {
        construtora: "Perplan", entrega: "Entregue (Julho/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L109", titulo: "Skyline Vivamus · 1 a 2 quartos no Tibery",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Tibery", cidade: 'Uberlândia', condominioNome: "Skyline Vivamus",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 28, areaMax: 60,
      fotos: [FOTO_LANC],
      descricao: "Skyline Vivamus é um empreendimento em obras da Vivamus no bairro Tibery, Rua Chile, em Uberlândia. Apartamentos com plantas de 28 a 60 m², 1 a 2 quartos.\n\nPrevisão de entrega: 05/2028.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["20 andares", "120 unidades", "6 unidades por andar", "2 elevadores", "Medidor de gás individual", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Vivamus", entrega: "Maio/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L110", titulo: "Cittadella 57 · 3 quartos no Gávea",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Gávea", cidade: 'Uberlândia', condominioNome: "Cittadella 57",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 128, areaMax: 128,
      fotos: [FOTO_LANC],
      descricao: "Cittadella 57 é um empreendimento pronto da Inconew no bairro Gávea, Avenida Argemiro Evangelista Ferreira, em Uberlândia. Apartamentos com plantas de 128 m², 3 quartos.\n\nEntregue em: 01/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["2 andares", "57 unidades", "57 unidades por andar", "Aquecimento a gás", "Medidor de gás individual", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Inconew", entrega: "Entregue (Janeiro/2026)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L111", titulo: "Vista Galassi · salas comerciais no Patrimônio",
      tipo: "sala", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2026-12-01",
      bairro: "Patrimônio", cidade: 'Uberlândia', condominioNome: "Vista Galassi",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, quartosMax: 0, suites: 0, banheiros: 0, vagas: 0, area: 49, areaMax: 178,
      fotos: [FOTO_LANC],
      descricao: "Vista Galassi é um empreendimento em obras da Bild no bairro Patrimônio, Avenida Francisco Galassi, em Uberlândia. Salas comerciais com plantas de 49 a 178 m².\n\nPrevisão de entrega: 09/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["18 andares", "89 unidades", "6 unidades por andar", "4 elevadores", "Aquecimento a gás", "Medidor de gás individual", "Previsão para ar-condicionado", "Projeto: Alexandre Leite Arquitetos"],
      lazer: [],
      lancamento: {
        construtora: "Bild", entrega: "Setembro/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L112", titulo: "Neo Piazza · 1 a 2 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Neo Piazza",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 39, areaMax: 59,
      fotos: [FOTO_LANC],
      descricao: "Neo Piazza é um empreendimento em obras da Machado Incorporadora no bairro Santa Mônica, Rua Armando Tucci, em Uberlândia. Apartamentos com plantas de 39 a 59 m², 1 a 2 quartos.\n\nPrevisão de entrega: 09/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["9 andares", "40 unidades", "5 unidades por andar", "1 elevador", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Machado", entrega: "Setembro/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L113", titulo: "Alta Vista Liberdade · 4 quartos no Morada da Colina",
      tipo: "apartamento", categorias: ["novo",  "alto-padrao"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Morada da Colina", cidade: 'Uberlândia', condominioNome: "Alta Vista Liberdade",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 4, quartosMax: 4, suites: 0, banheiros: 0, vagas: 0, area: 354, areaMax: 354,
      fotos: [FOTO_LANC],
      descricao: "Alta Vista Liberdade é um empreendimento pronto da CS Franco no bairro Morada da Colina, Avenida Liberdade, em Uberlândia. Apartamentos com plantas de 354 m², 4 quartos.\n\nEntregue em: 10/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["32 andares", "32 unidades", "1 unidades por andar", "3 elevadores", "Aquecimento a gás", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "CS Franco", entrega: "Entregue (Outubro/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L114", titulo: "Lottus Residence · 2 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Lottus Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 51, areaMax: 55,
      fotos: [FOTO_LANC],
      descricao: "Lottus Residence é um empreendimento pronto da Machado Incorporadora no bairro Santa Mônica, Rua Antônio Zeferino de Paula, em Uberlândia. Apartamentos com plantas de 51 a 55 m², 2 quartos.\n\nEntregue em: 11/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["9 andares", "40 unidades", "5 unidades por andar", "1 elevador"],
      lazer: [],
      lancamento: {
        construtora: "Machado", entrega: "Entregue (Novembro/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L115", titulo: "Place+ Arbi · 2 quartos no Shopping Park",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Shopping Park", cidade: 'Uberlândia', condominioNome: "Place+ Arbi",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 48, areaMax: 55,
      fotos: [FOTO_LANC],
      descricao: "Place+ Arbi é um empreendimento em obras da HLTS no bairro Shopping Park, Avenida Sul Americana, em Uberlândia. Apartamentos com plantas de 48 a 55 m², 2 quartos.\n\nPrevisão de entrega: 12/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["11 andares", "288 unidades", "8 unidades por andar", "2 elevadores"],
      lazer: [],
      lancamento: {
        construtora: "HLTS", entrega: "Dezembro/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L116", titulo: "Vista da Gávea · 3 quartos no Loteamento Vale dos Vinhedos",
      tipo: "apartamento", categorias: ["lancamento",  "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Loteamento Vale dos Vinhedos", cidade: 'Uberlândia', condominioNome: "Vista da Gávea",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 137, areaMax: 137,
      fotos: [FOTO_LANC],
      descricao: "Vista da Gávea é um empreendimento em obras da BTM no bairro Loteamento Vale dos Vinhedos, Rua Marta Evangelista, em Uberlândia. Apartamentos com plantas de 137 m², 3 quartos.\n\nEntregue em: 09/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["13 andares", "24 unidades", "2 unidades por andar", "2 elevadores", "Medidor de gás individual", "Previsão para ar-condicionado", "Projeto: Deyler T. Prado \\u0026 Rivena Arquitetura"],
      lazer: [],
      lancamento: {
        construtora: "BTM", entrega: "Setembro/2026", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L117", titulo: "Miraggio Residence · 3 quartos no Nossa Senhora Aparecida",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Nossa Senhora Aparecida", cidade: 'Uberlândia', condominioNome: "Miraggio Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 91, areaMax: 97,
      fotos: [FOTO_LANC],
      descricao: "Miraggio Residence é um empreendimento pronto da Vertis no bairro Nossa Senhora Aparecida, Avenida Mato Grosso, em Uberlândia. Apartamentos com plantas de 91 a 97 m², 3 quartos.\n\nEntregue em: 10/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["10 andares", "40 unidades", "4 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Vertis", entrega: "Entregue (Outubro/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L118", titulo: "Titanium · 1 a 2 quartos no Tibery",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Tibery", cidade: 'Uberlândia', condominioNome: "Titanium",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 28, areaMax: 60,
      fotos: [FOTO_LANC],
      descricao: "Titanium é um empreendimento em obras da Vivamus no bairro Tibery, Rua Natal, em Uberlândia. Apartamentos com plantas de 28 a 60 m², 1 a 2 quartos.\n\nPrevisão de entrega: 06/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["17 andares", "102 unidades", "6 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Vivamus", entrega: "Junho/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L119", titulo: "Reserva Buritis · 2 quartos no Loteamento Residencial Pequis",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Loteamento Residencial Pequis", cidade: 'Uberlândia', condominioNome: "Reserva Buritis",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 41, areaMax: 41,
      fotos: [FOTO_LANC],
      descricao: "Reserva Buritis é um empreendimento pronto da Vitta no bairro Loteamento Residencial Pequis, Rua do Tapiti, em Uberlândia. Apartamentos com plantas de 41 m², 2 quartos.\n\nEntregue em: 06/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["3 andares", "8 unidades", "4 unidades por andar", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Vitta", entrega: "Entregue (Junho/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L120", titulo: "Innovatti Center · salas comerciais no Granja Marileusa",
      tipo: "sala", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2026-12-01",
      bairro: "Granja Marileusa", cidade: 'Uberlândia', condominioNome: "Innovatti Center",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, quartosMax: 0, suites: 0, banheiros: 0, vagas: 0, area: 23, areaMax: 432,
      fotos: [FOTO_LANC],
      descricao: "Innovatti Center é um empreendimento pronto da Altti no bairro Granja Marileusa, Avenida Maria Silva Garcia, em Uberlândia. Salas comerciais com plantas de 23 a 432 m².\n\nEntregue em: 06/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["2 andares", "51 unidades", "51 unidades por andar", "4 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Altti", entrega: "Entregue (Junho/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L121", titulo: "Axor · 2 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Axor",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 66, areaMax: 66,
      fotos: [FOTO_LANC],
      descricao: "Axor é um empreendimento em obras da IGM no bairro Santa Mônica, Avenida Doutor Jaime Ribeiro da Luz, em Uberlândia. Apartamentos com plantas de 66 m², 2 quartos.\n\nPrevisão de entrega: 06/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["10 andares", "40 unidades", "4 unidades por andar", "1 elevador"],
      lazer: [],
      lancamento: {
        construtora: "IGM", entrega: "Junho/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L122", titulo: "Bit 580 · 1 a 2 quartos no Martins",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Martins", cidade: 'Uberlândia', condominioNome: "Bit 580",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 38, areaMax: 217,
      fotos: [FOTO_LANC],
      descricao: "Bit 580 é um empreendimento em obras da L7 no bairro Martins, Avenida Estrela do Sul, em Uberlândia. Apartamentos com plantas de 38 a 217 m², 1 a 2 quartos.\n\nPrevisão de entrega: 03/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["13 andares", "117 unidades", "9 unidades por andar", "2 elevadores", "Medidor de gás individual", "Previsão para ar-condicionado", "Projeto: Márcio Rangel e SOHO"],
      lazer: [],
      lancamento: {
        construtora: "L7", entrega: "Março/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L123", titulo: "Nuage · 3 quartos no Morada da Colina",
      tipo: "apartamento", categorias: ["lancamento",  "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Morada da Colina", cidade: 'Uberlândia', condominioNome: "Nuage",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 161, areaMax: 402,
      fotos: [FOTO_LANC],
      descricao: "Nuage é um empreendimento em obras da Perplan no bairro Morada da Colina, Rua Otília Souza Oliveira, em Uberlândia. Apartamentos com plantas de 161 a 402 m², 3 quartos.\n\nPrevisão de entrega: 04/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["20 andares", "72 unidades", "4 unidades por andar", "3 elevadores", "Projeto: Königsberger Vannucchi"],
      lazer: [],
      lancamento: {
        construtora: "Perplan", entrega: "Abril/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L124", titulo: "Edge Landscape · 1 a 2 quartos no Jardim Sul",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Jardim Sul", cidade: 'Uberlândia', condominioNome: "Edge Landscape",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 39, areaMax: 65,
      fotos: [FOTO_LANC],
      descricao: "Edge Landscape é um empreendimento em obras da Manzan no bairro Jardim Sul, Avenida Nicomedes Alves dos Santos, em Uberlândia. Apartamentos com plantas de 39 a 65 m², 1 a 2 quartos.\n\nPrevisão de entrega: 05/2029.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["20 andares", "136 unidades", "8 unidades por andar", "3 elevadores", "Previsão para ar-condicionado", "Projeto: Rodrigo Manzan e Luan Vilela"],
      lazer: [],
      lancamento: {
        construtora: "Manzan", entrega: "Maio/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L125", titulo: "Prime Clube · 2 quartos no Granja Marileusa",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Granja Marileusa", cidade: 'Uberlândia', condominioNome: "Prime Clube",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 40, areaMax: 40,
      fotos: [FOTO_LANC],
      descricao: "Prime Clube é um empreendimento em obras da Realiza no bairro Granja Marileusa, Avenida A-01, Lote 01-A, Quadra 03, em Uberlândia. Apartamentos com plantas de 40 m², 2 quartos.\n\nPrevisão de entrega: 12/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["4 andares", "105 unidades", "8 unidades por andar"],
      lazer: [],
      lancamento: {
        construtora: "Realiza", entrega: "Dezembro/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L126", titulo: "Garden Sul · 2 quartos no Jardim Sul",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Jardim Sul", cidade: 'Uberlândia', condominioNome: "Garden Sul",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 52, areaMax: 82,
      fotos: [FOTO_LANC],
      descricao: "Garden Sul é um empreendimento em obras da Opção no bairro Jardim Sul, Rua Doralice Mendes Mariano, em Uberlândia. Apartamentos com plantas de 52 a 82 m², 2 quartos.\n\nPrevisão de entrega: 06/2028.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["15 andares", "256 unidades", "8 unidades por andar", "3 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Opção", entrega: "Junho/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L127", titulo: "Nápoles · 2 a 3 quartos no Saraiva",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Saraiva", cidade: 'Uberlândia', condominioNome: "Nápoles",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 71, areaMax: 99,
      fotos: [FOTO_LANC],
      descricao: "Nápoles é um empreendimento em obras da Pacheco Construtora no bairro Saraiva, Avenida José Zacharias Junqueira, em Uberlândia. Apartamentos com plantas de 71 a 99 m², 2 a 3 quartos.\n\nPrevisão de entrega: 10/2028.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["12 andares", "44 unidades", "4 unidades por andar", "2 elevadores", "Aquecimento a gás", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Pacheco", entrega: "Outubro/2028", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L128", titulo: "Antilhas Residence · studios e 1 quarto no Tibery",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2026-12-01",
      bairro: "Tibery", cidade: 'Uberlândia', condominioNome: "Antilhas Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 1, suites: 0, banheiros: 0, vagas: 0, area: 27, areaMax: 40,
      fotos: [FOTO_LANC],
      descricao: "Antilhas Residence é um empreendimento em obras da Persa no bairro Tibery, Rua Antilhas, em Uberlândia. Apartamentos com plantas de 27 a 40 m², studios e 1 quarto.\n\nPrevisão de entrega: 03/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["11 andares", "87 unidades", "8 unidades por andar", "2 elevadores", "Medidor de gás individual", "Previsão para ar-condicionado", "Projeto: Carlos Alberto"],
      lazer: [],
      lancamento: {
        construtora: "Persa", entrega: "Março/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L129", titulo: "Beaumont Finotti · 2 a 3 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Beaumont Finotti",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 72, areaMax: 133,
      fotos: [FOTO_LANC],
      descricao: "Beaumont Finotti é um empreendimento pronto da Machado Incorporadora no bairro Santa Mônica, Rua José Paes de Almeida, em Uberlândia. Apartamentos com plantas de 72 a 133 m², 2 a 3 quartos.\n\nEntregue em: 11/2022.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["10 andares", "36 unidades", "4 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Machado", entrega: "Entregue (Novembro/2022)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L130", titulo: "Soleil Résidence · 1 a 3 quartos no Gávea",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Gávea", cidade: 'Uberlândia', condominioNome: "Soleil Résidence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 52, areaMax: 200,
      fotos: [FOTO_LANC],
      descricao: "Soleil Résidence é um empreendimento em obras da Inconew no bairro Gávea, Rua GS, em Uberlândia. Apartamentos com plantas de 52 a 200 m², 1 a 3 quartos.\n\nPrevisão de entrega: 12/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["25 andares", "192 unidades", "8 unidades por andar", "4 elevadores", "Aquecimento a gás", "Medidor de gás individual", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Inconew", entrega: "Dezembro/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L131", titulo: "Vivant Residence · 2 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Vivant Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 2, suites: 0, banheiros: 0, vagas: 0, area: 67, areaMax: 69,
      fotos: [FOTO_LANC],
      descricao: "Vivant Residence é um empreendimento pronto da Machado Pacheco no bairro Santa Mônica, Praça Abib Attuch, em Uberlândia. Apartamentos com plantas de 67 a 69 m², 2 quartos.\n\nEntregue em: 01/2024.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["9 andares", "32 unidades", "4 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Pacheco", entrega: "Entregue (Janeiro/2024)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L132", titulo: "Luzz Altamira · 3 a 4 quartos no Morada da Colina",
      tipo: "apartamento", categorias: ["lancamento",  "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Morada da Colina", cidade: 'Uberlândia', condominioNome: "Luzz Altamira",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 4, suites: 0, banheiros: 0, vagas: 0, area: 143, areaMax: 292,
      fotos: [FOTO_LANC],
      descricao: "Luzz Altamira é um empreendimento em obras da Bild no bairro Morada da Colina, Avenida das Américas, em Uberlândia. Apartamentos com plantas de 143 a 292 m², 3 a 4 quartos.\n\nEntregue em: 10/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["24 andares", "88 unidades", "4 unidades por andar", "3 elevadores", "Aquecimento a gás", "Medidor de gás individual", "Previsão para ar-condicionado", "Projeto: Soma Studio"],
      lazer: [],
      lancamento: {
        construtora: "Bild", entrega: "Outubro/2026", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L133", titulo: "Live ZP Connect · 1 quarto no Saraiva",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["investir"], data: "2026-12-01",
      bairro: "Saraiva", cidade: 'Uberlândia', condominioNome: "Live ZP Connect",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 1, quartosMax: 1, suites: 0, banheiros: 0, vagas: 0, area: 33, areaMax: 34,
      fotos: [FOTO_LANC],
      descricao: "Live ZP Connect é um empreendimento pronto da ZP empreendimentos no bairro Saraiva, Avenida Alexandre Ribeiro Guimarães, em Uberlândia. Apartamentos com plantas de 33 a 34 m², 1 quarto.\n\nEntregue em: 12/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["14 andares", "78 unidades", "6 unidades por andar", "2 elevadores", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "ZP", entrega: "Entregue (Dezembro/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L134", titulo: "Saramago Residence · 3 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Saramago Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 86, areaMax: 90,
      fotos: [FOTO_LANC],
      descricao: "Saramago Residence é um empreendimento pronto da ATP no bairro Santa Mônica, Rua José Miguel Saramago, em Uberlândia. Apartamentos com plantas de 86 a 90 m², 3 quartos.\n\nEntregue em: 10/2025.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["9 andares", "27 unidades", "3 unidades por andar", "1 elevador", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "ATP", entrega: "Entregue (Outubro/2025)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L135", titulo: "Veneza Residence · 2 a 3 quartos no Laranjeiras",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Laranjeiras", cidade: 'Uberlândia', condominioNome: "Veneza Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 61, areaMax: 158,
      fotos: [FOTO_LANC],
      descricao: "Veneza Residence é um empreendimento em obras da Mais Empreendimentos no bairro Laranjeiras, Rua Escócia, em Uberlândia. Apartamentos com plantas de 61 a 158 m², 2 a 3 quartos.\n\nEntregue em: 12/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["9 andares", "32 unidades", "4 unidades por andar", "1 elevador", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Mais Empreendimentos", entrega: "Dezembro/2026", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L136", titulo: "Lote de 418 m² no Laranjeiras",
      tipo: "lote", categorias: ["lote"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Laranjeiras", cidade: 'Uberlândia', condominioNome: "",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, quartosMax: 0, suites: 0, banheiros: 0, vagas: 0, area: 418, areaMax: 418,
      fotos: [FOTO_LANC],
      descricao: "Lote de 418 m² à venda no bairro Laranjeiras, Avenida Vereador Carlito Cordeiro, em Uberlândia.\n\nTerreno oferecido diretamente pela Porto Seguro Incorporadora.\n\nFale comigo para receber o valor, a documentação e as condições de pagamento.",
      caracteristicas: ["Aquecimento a gás", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "Porto Seguro Incorporadora", entrega: "Disponível", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L137", titulo: "Lote de 406 m² no Reserva dos Ipês · Novo Mundo",
      tipo: "lote", categorias: ["lote"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Novo Mundo", cidade: 'Uberlândia', condominioNome: "Reserva dos Ipês",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 0, quartosMax: 0, suites: 0, banheiros: 0, vagas: 0, area: 406, areaMax: 406,
      fotos: [FOTO_LANC],
      descricao: "Lote de 406 m² à venda no bairro Novo Mundo, Avenida Victor Alves Pereira, em Uberlândia, no Reserva dos Ipês.\n\nTerreno oferecido diretamente pela Maxi Incorporadora.\n\nFale comigo para receber o valor, a documentação e as condições de pagamento.",
      caracteristicas: [],
      lazer: [],
      lancamento: {
        construtora: "Maxi", entrega: "Disponível", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L138", titulo: "Naiad · 2 a 3 quartos no Parque Sul Karaíba",
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Parque Sul Karaíba", cidade: 'Uberlândia', condominioNome: "Naiad",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, quartosMax: 3, suites: 0, banheiros: 0, vagas: 0, area: 67, areaMax: 88,
      fotos: [FOTO_LANC],
      descricao: "Naiad é um empreendimento em obras da ZP Empreendimentos no bairro Parque Sul Karaíba, Rua João Severiano Rodrigues da Cunha, em Uberlândia. Apartamentos com plantas de 67 a 88 m², 2 a 3 quartos.\n\nPrevisão de entrega: 12/2027.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["23 andares", "160 unidades", "8 unidades por andar", "4 elevadores", "Aquecimento a gás", "Previsão para ar-condicionado"],
      lazer: [],
      lancamento: {
        construtora: "ZP", entrega: "Dezembro/2027", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L139", titulo: "Garnet · 3 a 4 quartos no Jardim Colina",
      tipo: "apartamento", categorias: ["novo"], status: "pronto", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar",  "investir"], data: "2026-12-01",
      bairro: "Jardim Colina", cidade: 'Uberlândia', condominioNome: "Garnet",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, quartosMax: 4, suites: 0, banheiros: 0, vagas: 0, area: 117, areaMax: 225,
      fotos: [FOTO_LANC],
      descricao: "Garnet é um empreendimento pronto da Maxi no bairro Jardim Colina, Rua Maria da Conceição de Andrade, em Uberlândia. Apartamentos com plantas de 117 a 225 m², 3 a 4 quartos.\n\nEntregue em: 04/2026.\n\nFale comigo para receber a tabela de preços atualizada, o book, as plantas e a disponibilidade de unidades direto com a construtora.",
      caracteristicas: ["23 andares", "73 unidades", "4 unidades por andar", "3 elevadores", "Medidor de gás individual", "Previsão para ar-condicionado", "Projeto: Aline Borges Arquitetura"],
      lazer: [],
      lancamento: {
        construtora: "Maxi", entrega: "Entregue (Abril/2026)", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    }

  ];

  window.FF_ROTULOS = {
    categorias: { 'lancamento': 'Lançamento', 'novo': 'Pronto para morar', 'usado': 'Revenda', 'lote': 'Lote', 'alto-padrao': 'Alto padrão' },
    tipos: { 'apartamento': 'Apartamento', 'casa': 'Casa', 'casa-condominio': 'Casa em condomínio', 'cobertura': 'Cobertura', 'lote': 'Lote / Terreno', 'sala': 'Sala comercial' },
    status: { 'lancamento': 'Lançamento', 'em-obras': 'Em obras', 'pronto': 'Pronto' }
  };
})();
