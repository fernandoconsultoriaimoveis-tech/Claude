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
        construtora: 'Perplan Incorporação', entrega: 'A definir', obra: null,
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
      tipo: "apartamento", categorias: ["lancamento"], status: "lancamento", situacao: '',
      destaque: true, exclusivo: false, finalidade: ["morar", "investir"], data: "2026-03-03",
      bairro: "Granja Marileusa", cidade: 'Uberlândia', condominioNome: "Almaaz",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 2, suites: 1, banheiros: 2, vagas: 1, area: 69,
      fotos: [FOTO_LANC],
      descricao: "Almaaz é um lançamento da Vivamus Empreendimentos no bairro Granja Marileusa, Alameda dos Potiguaras, em Uberlândia. Apartamentos com plantas de 69 e 73 m², 2 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 69 m² · 2 quartos (1 suíte) · 1 vaga; 73 m² · 2 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Espaço delivery", "Bicicletário"],
      lazer: ["Lobby", "Delivery", "Conveniência", "Bicicletário", "Car wash", "Coworking", "Sala de reunião", "Espaço gourmet com churrasqueira", "Playground", "Piscina com prainha e deck", "Salão de festa", "Espaço family com piscina e churrasqueira", "Academia", "Sala de jogos"],
      lancamento: {
        construtora: "Vivamus Empreendimentos", entrega: "Dezembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L004", titulo: "Egeo Residence · 3 quartos no Santa Mônica",
      tipo: "apartamento", categorias: ["lancamento"], status: "lancamento", situacao: '',
      destaque: true, exclusivo: false, finalidade: ["morar", "investir"], data: "2026-02-02",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Egeo Residence",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 1, banheiros: 2, vagas: 2, area: 75,
      fotos: [FOTO_LANC],
      descricao: "Egeo Residence é um lançamento da ATP no bairro Santa Mônica, Av. Profa. Juvenília dos Santos, em Uberlândia. Apartamentos com plantas de 75 m², 3 quartos.\n\nPrevisão de entrega: 10/2027.\n\nOpções disponíveis: 75 m² · 3 quartos (1 suíte) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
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
      tipo: "apartamento", categorias: ["lancamento"], status: "lancamento", situacao: '',
      destaque: true, exclusivo: false, finalidade: ["morar", "investir"], data: "2026-01-01",
      bairro: "Osvaldo Rezende", cidade: 'Uberlândia', condominioNome: "Libri One",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 1, banheiros: 2, vagas: 2, area: 94,
      fotos: [FOTO_LANC],
      descricao: "Libri One é um lançamento da Libri Incorporadora no bairro Osvaldo Rezende, R. Poços de Caldas, em Uberlândia. Apartamentos com plantas de 94 m², 3 quartos.\n\nPrevisão de entrega: 12/2030.\n\nOpções disponíveis: 94 m² · 3 quartos (1 suíte) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado", "Infra para ar-condicionado", "Varanda gourmet com churrasqueira"],
      lazer: ["Churrasqueira", "Sala de joggos", "Playground", "Academia", "Mini market", "Brinquedoteca", "Cinema", "Espaço gourmet", "Salão de festas", "Salão de festas", "Playground", "Coworking", "Pet care", "Pet place"],
      lancamento: {
        construtora: "Libri Incorporadora", entrega: "Dezembro/2030", obra: null,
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
        construtora: "Vitta Residencial", entrega: "Dezembro/2030", obra: null,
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
      quartos: 3, suites: 1, banheiros: 2, vagas: 1, area: 57,
      fotos: [FOTO_LANC],
      descricao: "Union Vista é um empreendimento em obras da HLTS no bairro Grand Ville, Alameda dos Mandarins, em Uberlândia. Apartamentos com plantas de 57 a 93 m², 2 e 3 quartos.\n\nPrevisão de entrega: 09/2029.\n\nOpções disponíveis: 57 m² · 2 quartos; 58 m² · 2 quartos; 93 m² · 3 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Bicicletário", "Condomínio fechado"],
      lazer: ["Piscina adulto", "Piscina infantil", "Playground", "Bicicletário", "Fitness", "Quadra", "Pista de caminhada", "Espaço para eventos", "Quiosque", "Praça de convivência"],
      lancamento: {
        construtora: "HLTS", entrega: "Setembro/2029", obra: null,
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
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 150,
      fotos: ['assets/img/lanc/bossa-home-design-1.webp'] /* imagem oficial: site da Realiza Construtora */,
      descricao: "Bossa Home Design é um empreendimento em obras da Realiza Construtora no bairro Granja Marileusa, Avenida Lapa do Lobo, em Uberlândia. Casas com plantas de 150 m², 3 quartos.\n\nPrevisão de entrega: 12/2027.\n\nOpções disponíveis: 150 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Condomínio fechado"],
      lazer: ["Fitness", "Churrasqueira", "Sport bar"],
      lancamento: {
        construtora: "Realiza Construtora", entrega: "Dezembro/2027", obra: null,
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
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-09-09",
      bairro: "Santa Mônica", cidade: 'Uberlândia', condominioNome: "Arbre",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 1, banheiros: 2, vagas: 2, area: 83,
      fotos: [FOTO_LANC],
      descricao: "Arbre é um empreendimento em obras da Manzan no bairro Santa Mônica, Rua Cecílio Jorge, em Uberlândia. Apartamentos com plantas de 83 a 106 m², 3 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 83 m² · 3 quartos (1 suíte) · 2 vagas; 105 m² · 3 quartos (1 suíte) · 1 vaga; 106 m² · 3 quartos (1 suíte) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Pet place", "Bicicletário", "Condomínio fechado"],
      lazer: ["Bicicletário", "Espaço pet", "Ferramentaria", "Delivery room", "Academia", "Brinquedoteca", "Rooftop gourmet", "Churrasqueira", "Mesa de sinuca", "Lareira", "Espaço do Vinho", "Pergolado", "Redário", "Lareira grill"],
      lancamento: {
        construtora: "Manzan", entrega: "Dezembro/2029", obra: null,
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
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-09-09",
      bairro: "Jardim Sul", cidade: 'Uberlândia', condominioNome: "Chess",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 2, banheiros: 2, vagas: 2, area: 77,
      fotos: [FOTO_LANC],
      descricao: "Chess é um empreendimento em obras da Brasal Incorporações no bairro Jardim Sul, Alameda Pastor José Domingos de Oliveira, em Uberlândia. Apartamentos com plantas de 77 a 103 m², 2 e 3 quartos.\n\nPrevisão de entrega: 09/2029.\n\nOpções disponíveis: 77 m² · 2 quartos (1 suíte) · 1 vaga; 86 m² · 2 quartos (2 suítes) · 2 vagas; 103 m² · 3 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Bicicletário", "Condomínio fechado"],
      lazer: ["Piscina adulto", "Piscina infantil", "Espaço beleza", "Coworking", "Horta", "Bicicletário", "Playground", "Espaço gourmet", "Academia", "Sauna"],
      lancamento: {
        construtora: "Brasal Incorporações", entrega: "Setembro/2029", obra: null,
        condicoes: 'Tabela e condições de pagamento direto com a construtora. Consulte valores atualizados pelo WhatsApp.',
        plantas: []
      }
    },
    {
      ref: "L018", titulo: "Duo · 3 quartos no Jardim Karaíba",
      tipo: "apartamento", categorias: ["lancamento", "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-09-09",
      bairro: "Jardim Karaíba", cidade: 'Uberlândia', condominioNome: "Duo",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 4, area: 185,
      fotos: [FOTO_LANC],
      descricao: "Duo é um empreendimento em obras da Brasal Incorporações no bairro Jardim Karaíba, R. José Elias, em Uberlândia. Apartamentos com plantas de 185 e 225 m², 3 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 185 m² · 3 quartos (3 suítes) · 3 vagas; 225 m² · 3 quartos (3 suítes) · 4 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado", "Alto padrão de acabamento"],
      lazer: ["Piscina adulto", "Piscina infantil", "Playground", "Sauna", "Churrasqueira", "Espaço kids", "Espaço gourmet", "Salão de festas", "Academia"],
      lancamento: {
        construtora: "Brasal Incorporações", entrega: "Dezembro/2029", obra: null,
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
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 150,
      fotos: [FOTO_LANC],
      descricao: "Oliveiros Residencial é um empreendimento em obras da Porto Seguro Incorporadora no bairro Martins, Rua Francisco Sales, em Uberlândia. Apartamentos com plantas de 150 e 243 m², 3 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 150 m² · 3 quartos (1 suíte) · 2 vagas; 243 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Bicicletário", "Condomínio fechado", "Alto padrão de acabamento"],
      lazer: ["Salão de festas", "Cinema", "Academia", "Brinquedoteca", "Sala de reuniões", "Sala de jogos", "Salão de beleza", "Bicicletário", "Garagem térreo", "Deck", "Solarium", "Sauna", "Piscina adulto", "Piscina infantil"],
      lancamento: {
        construtora: "Porto Seguro Incorporadora", entrega: "Dezembro/2029", obra: null,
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
      quartos: 5, suites: 5, banheiros: 5, vagas: 4, area: 277,
      fotos: [FOTO_LANC],
      descricao: "Ópera Haus é um empreendimento em obras da Bild, Léo Romano Arquitetura, Daniel Dillenburg no bairro Gávea, Av. Paulo Gracindo, em Uberlândia. Apartamentos com plantas de 277 a 564 m², 3 a 5 quartos.\n\nPrevisão de entrega: 12/2028.\n\nOpções disponíveis: 277 m² · 3 quartos (3 suítes) · 2 vagas; 281 m² · 4 quartos (4 suítes) · 3 vagas; 564 m² · 5 quartos (5 suítes) · 4 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Torre única", "Ampla área de lazer", "Condomínio fechado", "Alto padrão de acabamento", "Perto de shopping"],
      lazer: ["Quadra de Tênis", "Apoio Quadra de Tênis", "Recanto do Descanso", "Quadra de Beach Tennis", "Lounge de Esportes", "Vestiários", "Espaço Kids", "Lavabos", "Fitness", "Deck exercícios", "Sala de massagem", "Sauna", "Piscina Raia", "Deck molhado"],
      lancamento: {
        construtora: "Bild, Léo Romano Arquitetura, Daniel Dillenburg", entrega: "Dezembro/2028", obra: null,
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
      quartos: 2, suites: 0, banheiros: 1, vagas: 1, area: 27,
      fotos: [FOTO_LANC],
      descricao: "Orbit é um empreendimento em obras da Bild no bairro Centro, R. Ten. Virmondes, em Uberlândia. Apartamentos com plantas de 27 a 48 m², studio a 2 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 27 m² · studio; 30 m² · 1 quarto; 48 m² · 2 quartos · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Coworking", "Condomínio fechado", "Wi-fi nas áreas comuns", "Infra para ar-condicionado"],
      lazer: ["Lavanderia", "Coworking", "Lounge", "Lobby", "Restaurante", "Fitness", "Espaço gourmet", "Terraço"],
      lancamento: {
        construtora: "Bild", entrega: "Dezembro/2029", obra: null,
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
      quartos: 2, suites: 0, banheiros: 1, vagas: 1, area: 47,
      fotos: [FOTO_LANC],
      descricao: "Place Oáses é um empreendimento em obras da HLTS no bairro Chácaras Tubalina e Quartel, R. Padre Humberto Araújo Braga, em Uberlândia. Apartamentos com plantas de 47 e 53 m², 2 quartos.\n\nPrevisão de entrega: 12/2030.\n\nOpções disponíveis: 47 m² · 2 quartos; 53 m² · 2 quartos · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Bicicletário"],
      lazer: ["Playground", "Piscina adulto", "Piscina infantil", "Bicicletário", "Fitness", "Quadra", "Pista de caminhada", "Espaço eventos", "Quiosque", "Praça de convivência"],
      lancamento: {
        construtora: "HLTS", entrega: "Dezembro/2030", obra: null,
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
      quartos: 2, suites: 1, banheiros: 2, vagas: 1, area: 53,
      fotos: [FOTO_LANC],
      descricao: "Unique Lídice é um empreendimento em obras da Opção no bairro Centro, Avenida João Pessoa, em Uberlândia. Apartamentos com plantas de 53 e 57 m², 2 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 53 m² · 2 quartos (1 suíte) · 1 vaga; 57 m² · 2 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Torre única", "Ampla área de lazer", "Varanda gourmet com churrasqueira"],
      lazer: ["Piscina aquecida", "Rooftop", "Espaço gourmet", "Churrasqueira", "Salão de festas", "Spaço fitness"],
      lancamento: {
        construtora: "Opção", entrega: "Dezembro/2029", obra: null,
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
      quartos: 2, suites: 1, banheiros: 2, vagas: 1, area: 61,
      fotos: [FOTO_LANC],
      descricao: "Arsen Sabiá é um empreendimento em obras da L7 no bairro Tibery, Rua Paris, em Uberlândia. Apartamentos com plantas de 61 m², 2 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 61 m² · 2 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Torre única", "Ampla área de lazer", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: [],
      lancamento: {
        construtora: "L7", entrega: "Dezembro/2029", obra: null,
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
        construtora: "Conrad Duarte Incorporadora", entrega: "Dezembro/2028", obra: null,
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
      quartos: 2, suites: 1, banheiros: 2, vagas: 1, area: 51,
      fotos: [FOTO_LANC],
      descricao: "Jardim Sul é um empreendimento em obras da Opção no bairro Jardim Sul, Rua Doralice Mendes Mariano, em Uberlândia. Apartamentos com plantas de 51 e 56 m², 2 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 51 m² · 2 quartos (1 suíte) · 1 vaga; 56 m² · 2 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Piscina", "Playground", "Salão de festas", "Espaço gourmet", "Churrasqueira", "Espaço multiuso"],
      lancamento: {
        construtora: "Opção", entrega: "Dezembro/2029", obra: null,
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
        construtora: "Brasal Incorporações", entrega: "Dezembro/2029", obra: null,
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
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 77,
      fotos: [FOTO_LANC],
      descricao: "Liwo é um empreendimento em obras da Maxi Construtora no bairro Jardim Karaíba, Rua João Severiano Rodrigues da Cunha, em Uberlândia. Apartamentos com plantas de 77 a 102 m², 2 e 3 quartos.\n\nPrevisão de entrega: 10/2028.\n\nOpções disponíveis: 77 m² · 2 quartos (2 suítes) · 2 vagas; 91 m² · 3 quartos (1 suíte) · 2 vagas; 102 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Torre única", "Ampla área de lazer", "Coworking", "Bicicletário", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Salão de eventos", "Academia", "Sauna com deck e piscina", "Espaço gourmet", "Playground", "Brinquedoteca", "Bicicletário", "Lounge de jogos", "Coworking", "Quadra de pickleball"],
      lancamento: {
        construtora: "Maxi Construtora", entrega: "Outubro/2028", obra: null,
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
      quartos: 2, suites: 1, banheiros: 2, vagas: 1, area: 52,
      fotos: [FOTO_LANC],
      descricao: "Recanto Verde II é um empreendimento em obras da Opção no bairro Novo Mundo, Rua Alfredo Bosi, em Uberlândia. Apartamentos com plantas de 52 e 56 m², 2 quartos.\n\nPrevisão de entrega: 09/2029.\n\nOpções disponíveis: 52 m² · 2 quartos (1 suíte) · 1 vaga; 56 m² · 2 quartos (1 suíte) · 1 vaga.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado"],
      lazer: ["Piscina", "Salão de festas", "Playground", "Espaço multiuso", "Espaço gourmet", "Churrasqueira"],
      lancamento: {
        construtora: "Opção", entrega: "Setembro/2029", obra: null,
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
      tipo: "apartamento", categorias: ["lancamento", "alto-padrao"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-02-01",
      bairro: "Jardim Sul", cidade: 'Uberlândia', condominioNome: "Íris",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 3, area: 147,
      fotos: [FOTO_LANC],
      descricao: "Íris é um empreendimento em obras da Brasal Incorporações no bairro Jardim Sul, Alameda Pastor Edimar Vicente dos Santos, em Uberlândia. Apartamentos com plantas de 147 e 196 m², 3 quartos.\n\nPrevisão de entrega: 12/2028.\n\nOpções disponíveis: 147 m² · 3 quartos (3 suítes) · 2 vagas; 196 m² · 3 quartos (3 suítes) · 3 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Bicicletário", "Condomínio fechado", "Alto padrão de acabamento", "Varanda gourmet com churrasqueira"],
      lazer: ["Lobby", "Bicicletário", "Sala de reunião", "Coworking", "Cinema", "Sala de jogos", "Espaço gourmet", "Espaço funcional", "Academia", "Espaço kids", "Espaço massagem", "Sauna", "Salão de festas", "Espaço family"],
      lancamento: {
        construtora: "Brasal Incorporações", entrega: "Dezembro/2028", obra: null,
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
      tipo: "apartamento", categorias: ["lancamento"], status: "em-obras", situacao: '',
      destaque: false, exclusivo: false, finalidade: ["morar", "investir"], data: "2025-01-01",
      bairro: "Lidice", cidade: 'Uberlândia', condominioNome: "Addagio Lídice",
      preco: 0, condominio: 0, iptu: 0,
      quartos: 3, suites: 3, banheiros: 3, vagas: 3, area: 134,
      fotos: [FOTO_LANC],
      descricao: "Addagio Lídice é um empreendimento em obras da Perplan no bairro Lidice, R. Jamil Tannús, em Uberlândia. Apartamentos com plantas de 134 e 137 m², 3 quartos.\n\nPrevisão de entrega: 12/2031.\n\nOpções disponíveis: 134 m² · 3 quartos (3 suítes) · 3 vagas; 137 m² · 3 quartos (3 suítes) · 3 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Espaço Delivery", "Praça", "Espelhos d’água", "Lobby social", "Brinquedoteca", "Playground", "Family Club", "churrasqueira", "Playground", "Spa", "Salão de festas", "Pub", "Jogos gourmet", "Fitness"],
      lancamento: {
        construtora: "Perplan", entrega: "Dezembro/2031", obra: null,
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
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 160,
      fotos: [FOTO_LANC],
      descricao: "Atto é um empreendimento em obras da Machado no bairro Gávea, R. da Carioca, em Uberlândia. Apartamentos com plantas de 160 m², 3 quartos.\n\nPrevisão de entrega: 12/2029.\n\nOpções disponíveis: 160 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Bicicletário", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Piscina com raia", "Solarium", "Lounge club", "Academia", "Brinquedoteca", "Salão de festas", "Bicicletário"],
      lancamento: {
        construtora: "Machado", entrega: "Dezembro/2029", obra: null,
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
      quartos: 2, suites: 2, banheiros: 2, vagas: 2, area: 64,
      fotos: [FOTO_LANC],
      descricao: "Elisios Residence é um empreendimento em obras da Libri Incorporadora no bairro Presidente Roosevelt, Rua Moacir Lopes de Carvalho, em Uberlândia. Apartamentos com plantas de 64 e 76 m², 2 quartos.\n\nPrevisão de entrega: 12/2031.\n\nOpções disponíveis: 64 m² · 2 quartos (1 suíte) · 1 vaga; 76 m² · 2 quartos (2 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Piscina adulto", "Piscina infantil", "Deck", "Quadra", "Zen plaza", "Playground", "Salão de festas"],
      lancamento: {
        construtora: "Libri Incorporadora", entrega: "Dezembro/2031", obra: null,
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
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 116,
      fotos: [FOTO_LANC],
      descricao: "Harbor é um empreendimento em obras da Machado no bairro Patrimônio, R. Arpoador, em Uberlândia. Apartamentos com plantas de 116 m², 3 quartos.\n\nPrevisão de entrega: 12/2028.\n\nOpções disponíveis: 116 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Bicicletário", "Condomínio fechado"],
      lazer: ["Boteco carioca", "Salão de festas", "Espaço pet", "Piscina climatizada", "Mini parque aquático", "Espaço gourmet", "Espaço fitness", "Mini pomar", "Deck", "Brinquedoteca", "Coworking", "Espaço grill", "Bicicletário", "Espaço Beleza"],
      lancamento: {
        construtora: "Machado", entrega: "Dezembro/2028", obra: null,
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
      quartos: 3, suites: 3, banheiros: 3, vagas: 3, area: 111,
      fotos: [FOTO_LANC],
      descricao: "Mirah é um empreendimento em obras da ZP Empreendimentos no bairro Altamira, R. Jamil Tannús, em Uberlândia. Apartamentos com plantas de 111 a 135 m², 3 quartos.\n\nPrevisão de entrega: 08/2029.\n\nOpções disponíveis: 111 m² · 3 quartos (3 suítes) · 2 vagas; 130 m² · 3 quartos (3 suítes) · 2 vagas; 135 m² · 3 quartos (3 suítes) · 3 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Pet place", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Academia", "Espaço gourmet", "Pet place", "Piscina adulto", "Piscina infantil", "Playground", "Salão de festas"],
      lancamento: {
        construtora: "ZP Empreendimentos", entrega: "Agosto/2029", obra: null,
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
      quartos: 2, suites: 2, banheiros: 2, vagas: 2, area: 77,
      fotos: [FOTO_LANC],
      descricao: "Piatra é um empreendimento em obras da Alexandre Leite Arquitetura, Persa Incorporações no bairro Lidice, Rua Carajás, em Uberlândia. Apartamentos com plantas de 77 a 128 m², 2 quartos.\n\nPrevisão de entrega: 12/2028.\n\nOpções disponíveis: 77 m² · 2 quartos (1 suíte) · 1 vaga; 78 m² · 2 quartos (1 suíte) · 1 vaga; 128 m² · 2 quartos (2 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Pet place", "Bicicletário", "Condomínio fechado", "Varanda gourmet com churrasqueira"],
      lazer: ["Academia", "Bicicletário", "Brinquedoteca", "Espaço poliesportivo", "Espaço fogo", "Espaço gourmet", "Pet place", "Piscina adulto", "Playground", "Quadra de beach tennis", "Salão de festas", "Sauna úmida", "Lobby", "Deck"],
      lancamento: {
        construtora: "Alexandre Leite Arquitetura, Persa Incorporações", entrega: "Dezembro/2028", obra: null,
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
      quartos: 3, suites: 3, banheiros: 3, vagas: 2, area: 164,
      fotos: [FOTO_LANC],
      descricao: "Tramonto é um empreendimento em obras da Maxi Construtora no bairro Gávea, Rua Marlene Colesanti, em Uberlândia. Apartamentos com plantas de 164 m², 3 quartos.\n\nPrevisão de entrega: 12/2030.\n\nOpções disponíveis: 164 m² · 3 quartos (3 suítes) · 2 vagas.\n\nFale comigo para receber a tabela de preços atualizada, as plantas, a disponibilidade de unidades e as condições de pagamento direto com a construtora.",
      caracteristicas: ["Ampla área de lazer", "Coworking", "Pet place", "Condomínio fechado", "Alto padrão de acabamento"],
      lazer: ["Academia", "Brinquedoteca", "Coworking", "Espaço gourmet", "Sala de jogos", "Pet place", "Piscina adulto", "Piscina infanil"],
      lancamento: {
        construtora: "Maxi Construtora", entrega: "Dezembro/2030", obra: null,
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
