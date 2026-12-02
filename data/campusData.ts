export interface Student {
  ra: string;
  name: string;
  course: string;
  classroom: string;
  classroomNodeId: string;
  semester: string;
  isVisitor?: boolean;
}

export interface ScheduleRule {
  summary: string;
  weekdays: { open: number; close: number }; // hours in 24h decimal, e.g., 21.5 = 21:30
  saturday?: { open: number; close: number };
  specialNotice?: string;
}

export interface StudyRoomInfo {
  title: string;
  slots: string[];
  bookingRule: string;
}

export interface RemoteChannel {
  label: string;
  value: string;
  type: "phone" | "whatsapp" | "email";
}

export interface Sector {
  id: string;
  name: string;
  shortName: string;
  iconName:
    | "FileCheck2"
    | "Headset"
    | "HeartHandshake"
    | "Compass"
    | "PackageSearch"
    | "Cross"
    | "BookOpen"
    | "Wallet"
    | "BookOpenCheck";
  locationRef: string;
  mapNodeId: string;
  schedule: ScheduleRule;
  description: string;
  services: string[];
  keywords: string[];
  isUrgent?: boolean;
  hasEventsSection?: boolean;
  studyRoomInfo?: StudyRoomInfo;
  remoteChannels?: RemoteChannel[];
  imageUrl?: string;
  quickTip: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  category: string;
  dateTime: string;
  location: string;
  mapNodeId: string;
  description: string;
  accentColor: string;
}

export interface MapNode {
  id: string;
  label: string;
  shortLabel: string;
  x: number;
  y: number;
  type: "entrance" | "plaza" | "block" | "sector" | "waypoint";
  isOriginOption?: boolean;
  sectorId?: string;
}

export interface MapEdge {
  from: string;
  to: string;
  distanceMeters: number;
}

export const STUDENTS_DB: Record<string, Student> = {
  "2026001": {
    ra: "2026001",
    name: "Yuri Matheus Lima Santos",
    course: "Engenharia de Computação",
    classroom: "Bloco C - Sala 204",
    classroomNodeId: "bloco-c",
    semester: "1º Período",
  },
  "2026002": {
    ra: "2026002",
    name: "Mayra Ester Carvalho Mendonça",
    course: "Engenharia de Software",
    classroom: "Bloco C - Sala 208",
    classroomNodeId: "bloco-c",
    semester: "1º Período",
  },
  "2026003": {
    ra: "2026003",
    name: "Ilan Mateus Sousa Mendes Lopes",
    course: "Análise e Desenvolvimento de Sistemas",
    classroom: "Bloco B - Sala 105",
    classroomNodeId: "bloco-b",
    semester: "1º Período",
  },
};

export const VISITOR_STUDENT: Student = {
  ra: "VISITANTE",
  name: "Calouro Visitante",
  course: "Boas-Vindas CEUMA",
  classroom: "Bloco C - Sala 101",
  classroomNodeId: "bloco-c",
  semester: "Modo Demonstração",
  isVisitor: true,
};

export const SECTORS: Sector[] = [
  {
    id: "central-matricula",
    name: "Central de Matrícula",
    shortName: "Matrícula",
    iconName: "FileCheck2",
    locationRef: "Próximo à Praça da Gratidão / Central de Atendimento",
    mapNodeId: "sector-matricula",
    imageUrl: "/images/central-matricula.jpg",
    remoteChannels: [
      {
        label: "E-mail institucional",
        value: "matricula.vestibular@ceuma.br",
        type: "email",
      },
      {
        label: "WhatsApp Oficial",
        value: "(98) 99178-1978",
        type: "whatsapp",
      },
    ],
    schedule: {
      summary: "Segunda a Sexta-feira, das 08h às 20h",
      weekdays: { open: 8, close: 20 },
      specialNotice:
        "Aviso importante: Fechamento para balanço interno a partir do dia 15 de cada mês.",
    },
    description:
      "Setor responsável por todo o processo de ingresso, regularização de vínculo acadêmico, bolsas estudantis e emissão do crachá institucional.",
    services: [
      "Resolução de questões relacionadas à matrícula e rematrícula",
      "Gestão e renovação de bolsas PROUNI e FIES",
      "Consulta de valores e financeiro ligados à matrícula",
      "Confecção de crachá de identificação (para curso ou estágio)",
    ],
    keywords: [
      "matricula",
      "matrícula",
      "prouni",
      "fies",
      "bolsa",
      "cracha",
      "crachá",
      "identificacao",
      "estagio",
      "estágio",
      "valores",
      "rematricula",
    ],
    quickTip:
      "Leve um documento oficial com foto e o número do seu RA para agilizar o pedido do crachá.",
  },
  {
    id: "cae",
    name: "Central de Atendimento ao Estudante (CAE)",
    shortName: "CAE",
    iconName: "Headset",
    locationRef: "Térreo da Central de Atendimento, ala oeste da Praça da Gratidão",
    mapNodeId: "sector-cae",
    imageUrl: "/images/central-atendimento.jpeg",
    remoteChannels: [
      {
        label: "Telefone",
        value: "4020-7525",
        type: "phone",
      },
      {
        label: "WhatsApp",
        value: "(61) 4042-5125",
        type: "whatsapp",
      },
    ],
    schedule: {
      summary:
        "Segunda a Sexta-feira, das 08h às 17h | Sábados específicos (Campus Renascença), das 08h às 13h",
      weekdays: { open: 8, close: 17 },
      saturday: { open: 8, close: 13 },
      specialNotice:
        "Atendimento aos sábados no Campus Renascença ocorre em datas específicas e exclusivamente mediante agendamento prévio.",
    },
    description:
      "Canal principal para solicitações administrativas, abertura de requerimentos acadêmicos e trâmites acadêmico-financeiros específicos.",
    services: [
      "Questões administrativas e acadêmicas gerais",
      "Pagamento e negociação de mensalidades",
      "Abertura de protocolos acadêmicos (histórico, declarações, trancamento)",
      "Trâmites acadêmico-financeiros específicos",
    ],
    keywords: [
      "cae",
      "atendimento",
      "aluno",
      "mensalidade",
      "protocolo",
      "historico",
      "histórico",
      "declaracao",
      "declaração",
      "administrativo",
      "agendamento",
      "renascenca",
    ],
    quickTip:
      "Precisa ir no sábado? Verifique antes no Portal do Aluno as datas disponíveis para agendamento prévio no Campus Renascença.",
  },
  {
    id: "financeiro",
    name: "Financeiro",
    shortName: "Financeiro",
    iconName: "Wallet",
    locationRef: "Central de Atendimento, ala leste próxima à Praça da Gratidão",
    mapNodeId: "sector-financeiro",
    imageUrl: "/images/financeiro.jpg",
    schedule: {
      summary: "Segunda a Sexta-feira, das 08h às 18h",
      weekdays: { open: 8, close: 18 },
    },
    description:
      "Setor dedicado a resolver qualquer questão voltada inteiramente à vida financeira do aluno, oferecendo suporte direto em cobranças e acordos.",
    services: [
      "Negociação de débitos e parcelamentos em aberto",
      "Emissão e atualização de boletos e carnês",
      "Solicitação e acompanhamento de reembolsos",
      "Formalização de acordos financeiros e esclarecimentos de cobranças",
    ],
    keywords: [
      "financeiro",
      "boleto",
      "boletos",
      "debito",
      "débito",
      "negociacao",
      "negociação",
      "acordo",
      "acordos",
      "reembolso",
      "cobranca",
      "cobrança",
      "pagamento",
      "parcelamento",
    ],
    quickTip:
      "Tenha em mãos seu RA e os comprovantes de pagamento caso precise contestar ou esclarecer alguma cobrança.",
  },
  {
    id: "coordenacao-curso",
    name: "Coordenação de Curso",
    shortName: "Coordenação",
    iconName: "BookOpenCheck",
    locationRef: "Pavilhão de Coordenações — entre Bloco B e Praça do Pensador",
    mapNodeId: "sector-coordenacao",
    imageUrl: "/images/coordenacao-curso.jpeg",
    schedule: {
      summary: "Segunda a Sexta-feira, das 08h às 20h",
      weekdays: { open: 8, close: 20 },
    },
    description:
      "Atendimento acadêmico direto com a coordenação para orientar sua trajetória formativa, matriz curricular e solicitações específicas do curso.",
    services: [
      "Orientação e trâmites de TCC (Trabalho de Conclusão de Curso)",
      "Análise e validação de horas complementares",
      "Pedidos de reingresso e aproveitamento de disciplinas",
      "Análise de regimes especiais e questões disciplinares",
      "Dúvidas específicas sobre grade curricular e andamento do curso",
    ],
    keywords: [
      "coordenacao",
      "coordenação",
      "coordenador",
      "tcc",
      "horas complementares",
      "atividades complementares",
      "reingresso",
      "regime especial",
      "disciplinar",
      "grade",
      "disciplina",
      "curso",
    ],
    quickTip:
      "Guarde os certificados em PDF das suas palestras e cursos extras para validar suas horas complementares com tranquilidade.",
  },
  {
    id: "nadd",
    name: "NADD (Núcleo de Apoio ao Docente e ao Discente)",
    shortName: "NADD",
    iconName: "HeartHandshake",
    locationRef: "Bloco B - Térreo, corredor próximo à Praça do Pensador",
    mapNodeId: "sector-nadd",
    imageUrl: "/images/nadd.jpeg",
    schedule: {
      summary: "Segunda a Sexta-feira, das 08h às 18h",
      weekdays: { open: 8, close: 18 },
    },
    description:
      "Núcleo dedicado ao acolhimento psicopedagógico, inclusão educacional e suporte contínuo à jornada de estudantes e professores.",
    services: [
      "Apoio institucional e psicopedagógico para alunos e professores",
      "Solicitação e verificação de adaptação de provas e avaliações para alunos neurodivergentes",
      "Acompanhamento acadêmico inclusivo e orientação de estudos",
    ],
    keywords: [
      "nadd",
      "psicopedagogico",
      "psicopedagógico",
      "neurodivergente",
      "adaptacao",
      "adaptação",
      "prova",
      "inclusao",
      "inclusão",
      "tdah",
      "tea",
      "autismo",
      "dislexia",
      "apoio",
    ],
    quickTip:
      "Para adaptação de avaliações, procure o NADD com antecedência levando laudo ou documentação pedagógica.",
  },
  {
    id: "posso-ajudar",
    name: 'Setor de Apoio ao Aluno ("Posso Ajudar?")',
    shortName: "Posso Ajudar?",
    iconName: "Compass",
    locationRef: "Quiosque Central na Praça da Gratidão (acesso principal)",
    mapNodeId: "sector-posso-ajudar",
    imageUrl: "/images/apoio-aluno.jpg",
    schedule: {
      summary: "Segunda a Sexta-feira, das 08h às 19h",
      weekdays: { open: 8, close: 19 },
      specialNotice:
        "Cadastro e suporte de reconhecimento facial disponíveis durante todo o horário de funcionamento (08h às 19h).",
    },
    description:
      "Ponto de acolhimento presencial para calouros e veteranos tirarem dúvidas de localização, realizarem o cadastro facial e conferirem a agenda do campus.",
    services: [
      "Orientação presencial para localização de setores, blocos e salas",
      "Informações sobre eventos que estão acontecendo ou vão acontecer no campus",
      "Cadastro e suporte de reconhecimento facial obrigatório (disponível das 08h às 19h)",
    ],
    keywords: [
      "posso ajudar",
      "ajuda",
      "cadastro facial",
      "reconhecimento facial",
      "facial",
      "biometria",
      "catraca",
      "entrada",
      "evento",
      "eventos",
      "onde fica",
      "sala",
      "localizacao",
      "calouro",
    ],
    hasEventsSection: true,
    quickTip:
      "Faça seu cadastro de reconhecimento facial logo na primeira semana entre 08h e 19h para liberar as catracas sem filas.",
  },
  {
    id: "achados-perdidos",
    name: "Achados e Perdidos",
    shortName: "Achados e Perdidos",
    iconName: "PackageSearch",
    locationRef: "Guarita de Apoio / Bloco A - Térreo",
    mapNodeId: "sector-achados",
    imageUrl: "/images/achados-e-perdidos.jpeg",
    schedule: {
      summary: "Segunda a Sexta-feira, das 08h às 20h",
      weekdays: { open: 8, close: 20 },
    },
    description:
      "Setor encarregado de receber, catalogar e devolver itens pessoais e documentos encontrados nas áreas comuns, salas e laboratórios da universidade.",
    services: [
      "Registro de ocorrência de objetos ou documentos perdidos",
      "Guarda segura de pertences encontrados nas dependências do campus",
      "Recuperação mediante comprovação de propriedade e documento com foto",
    ],
    keywords: [
      "achados",
      "perdidos",
      "perdi",
      "esqueci",
      "documento",
      "celular",
      "garrafa",
      "chave",
      "carteira",
      "mochila",
      "guarda",
    ],
    quickTip:
      "Informe o horário aproximado e o bloco onde o item foi visto pela última vez.",
  },
  {
    id: "pronto-atendimento",
    name: "Pronto Atendimento",
    shortName: "Pronto Atendimento",
    iconName: "Cross",
    locationRef: "Ala de Saúde - Próximo à Entrada Principal e Bloco D",
    mapNodeId: "sector-pronto",
    imageUrl: "/images/pronto-atendimento.jpg",
    schedule: {
      summary: "Segunda a Sexta-feira, das 07h às 22h | Sábado, das 08h às 13h",
      weekdays: { open: 7, close: 22 },
      saturday: { open: 8, close: 13 },
    },
    description:
      "Unidade de resposta rápida para intercorrências clínicas, suporte emocional em crise e atuação da brigada de segurança e prevenção contra incêndio.",
    services: [
      "Atendimento imediato para decorrências emergenciais de saúde",
      "Apoio psicológico emergencial e acolhimento de crise",
      "Primeiros socorros no campus",
      "Suporte de proteção e prevenção contra incêndio (Brigada CEUMA)",
    ],
    keywords: [
      "emergencia",
      "emergência",
      "saude",
      "saúde",
      "enfermaria",
      "medico",
      "médico",
      "primeiros socorros",
      "socorro",
      "psicologico",
      "psicológico",
      "incendio",
      "incêndio",
      "mal estar",
      "desmaio",
      "urgencia",
    ],
    isUrgent: true,
    quickTip:
      "Em caso de urgência grave dentro de sala, avise o professor ou qualquer colaborador para acionamento imediato.",
  },
  {
    id: "biblioteca",
    name: "Biblioteca Presidente José Sarney",
    shortName: "Biblioteca",
    iconName: "BookOpen",
    locationRef: "Edifício Central da Biblioteca - Ao lado da Praça do Pensador",
    mapNodeId: "sector-biblioteca",
    imageUrl: "/images/biblioteca.jpg",
    schedule: {
      summary: "Segunda a Sexta-feira, das 08h às 21h30 | Sábados, das 08h às 12h30",
      weekdays: { open: 8, close: 21.5 },
      saturday: { open: 8, close: 12.5 },
    },
    description:
      "Espaço climatizado para estudo individual e em grupo, pesquisa bibliográfica, acesso ao acervo físico e digital e regularização acadêmica.",
    services: [
      "Uso do espaço físico e agendamento de salas de estudo individuais ou em grupo",
      "Orientação para pesquisas e formatação de trabalhos acadêmicos (ABNT)",
      "Empréstimo, renovação e devolução de livros físicos",
      "Acesso ao acervo digital de artigos e e-books",
      "Emissão de declaração de Nada Consta",
    ],
    studyRoomInfo: {
      title: "Salas de Estudo — Turnos Disponíveis (Seg a Sex)",
      slots: [
        "08h–10h",
        "10h–12h",
        "12h–14h",
        "14h–16h",
        "16h–18h",
        "18h–20h",
        "20h–21h30",
      ],
      bookingRule:
        "Regra de Agendamento: O estudante deve agendar com pelo menos 1 hora de antecedência e pode permanecer na sala por até 2 horas.",
    },
    keywords: [
      "biblioteca",
      "presidente",
      "jose sarney",
      "josé sarney",
      "livro",
      "livros",
      "estudo",
      "sala de estudo",
      "salas de estudo",
      "agendamento",
      "emprestimo",
      "empréstimo",
      "renovacao",
      "renovação",
      "ebook",
      "e-book",
      "artigo",
      "abnt",
      "nada consta",
      "pesquisa",
    ],
    quickTip:
      "Agende sua sala de estudo com no mínimo 1 hora de antecedência para garantir o turno desejado.",
  },
];

export const CAMPUS_EVENTS: CampusEvent[] = [
  {
    id: "evt-acolhida",
    title: "Semana de Acolhida aos Calouros 2026",
    category: "Integração",
    dateTime: "Hoje • 18h30 às 20h30",
    location: "Praça da Gratidão",
    mapNodeId: "praca-gratidao",
    description:
      "Recepção oficial com apresentação dos coordenadores, música ao vivo, entrega de kits de boas-vindas e tour guiado.",
    accentColor: "from-blue-800 to-blue-600",
  },
  {
    id: "evt-workshop-abnt",
    title: "Oficina Prática: Sobrevivendo à ABNT e Pesquisa Digital",
    category: "Acadêmico",
    dateTime: "Amanhã • 14h00 às 16h00",
    location: "Biblioteca - Auditório de Estudos",
    mapNodeId: "sector-biblioteca",
    description:
      "Aprenda a formatar trabalhos acadêmicos sem estresse e descubra como acessar milhares de e-books gratuitos.",
    accentColor: "from-indigo-800 to-blue-700",
  },
  {
    id: "evt-tech-talk",
    title: "Encontro de Inovação & Ligas Acadêmicas",
    category: "Carreira & Tecnologia",
    dateTime: "Sexta-feira • 19h00 às 21h00",
    location: "Praça do Pensador",
    mapNodeId: "praca-pensador",
    description:
      "Conheça os projetos de extensão, empresas juniores e ligas acadêmicas abertas para inscrições de calouros.",
    accentColor: "from-amber-600 to-amber-500",
  },
];

export const MAP_NODES: MapNode[] = [
  // Entorno Frontal & Pórtico
  {
    id: "entrada-principal",
    label: "Entrada Principal (Pórtico)",
    shortLabel: "Pórtico Entrada",
    x: 145,
    y: 405,
    type: "entrance",
    isOriginOption: true,
  },
  {
    id: "hall-entrada",
    label: "Hall das Catracas",
    shortLabel: "Hall Principal",
    x: 185,
    y: 350,
    type: "waypoint",
  },

  // Edifício Frontal / Administrativo (Ala Térrea)
  {
    id: "sector-posso-ajudar",
    label: 'Apoio ao Aluno ("Posso Ajudar?")',
    shortLabel: "Posso Ajudar?",
    x: 235,
    y: 340,
    type: "sector",
    sectorId: "posso-ajudar",
  },
  {
    id: "sector-matricula",
    label: "Central de Matrícula",
    shortLabel: "Matrícula",
    x: 320,
    y: 335,
    type: "sector",
    sectorId: "central-matricula",
  },
  {
    id: "sector-cae",
    label: "Central de Atendimento (CAE)",
    shortLabel: "CAE",
    x: 405,
    y: 335,
    type: "sector",
    sectorId: "cae",
  },
  {
    id: "sector-financeiro",
    label: "Financeiro",
    shortLabel: "Financeiro",
    x: 485,
    y: 335,
    type: "sector",
    sectorId: "financeiro",
  },

  // Praça da Gratidão & Galerias Térreas
  {
    id: "praca-gratidao",
    label: "Praça da Gratidão",
    shortLabel: "Pç. Gratidão",
    x: 350,
    y: 250,
    type: "plaza",
    isOriginOption: true,
  },
  {
    id: "galeria-oeste",
    label: "Galeria Oeste",
    shortLabel: "Galeria Oeste",
    x: 205,
    y: 255,
    type: "waypoint",
  },
  {
    id: "sector-pronto",
    label: "Pronto Atendimento",
    shortLabel: "Pronto Atend.",
    x: 195,
    y: 292,
    type: "sector",
    sectorId: "pronto-atendimento",
  },
  {
    id: "sector-achados",
    label: "Achados e Perdidos",
    shortLabel: "Achados",
    x: 165,
    y: 230,
    type: "sector",
    sectorId: "achados-perdidos",
  },
  {
    id: "sector-nadd",
    label: "NADD",
    shortLabel: "NADD",
    x: 345,
    y: 185,
    type: "sector",
    sectorId: "nadd",
  },

  // Praça do Pensador & Biblioteca
  {
    id: "praca-pensador",
    label: "Praça do Pensador",
    shortLabel: "Pç. Pensador",
    x: 565,
    y: 245,
    type: "plaza",
    isOriginOption: true,
  },
  {
    id: "sector-biblioteca",
    label: "Biblioteca Central",
    shortLabel: "Biblioteca",
    x: 635,
    y: 315,
    type: "sector",
    sectorId: "biblioteca",
  },

  // Complexo de Blocos Acadêmicos (Formato em "U")
  {
    id: "bloco-a",
    label: "Bloco A (Direito & Humanas)",
    shortLabel: "Bloco A",
    x: 175,
    y: 125,
    type: "block",
    isOriginOption: true,
  },
  {
    id: "corredor-ab",
    label: "Passarela A-B",
    shortLabel: "Passarela A-B",
    x: 280,
    y: 118,
    type: "waypoint",
  },
  {
    id: "bloco-b",
    label: "Bloco B (Saúde & Apoio)",
    shortLabel: "Bloco B",
    x: 385,
    y: 118,
    type: "block",
    isOriginOption: true,
  },
  {
    id: "sector-coordenacao",
    label: "Coordenação de Curso",
    shortLabel: "Coordenação",
    x: 495,
    y: 132,
    type: "sector",
    sectorId: "coordenacao-curso",
  },
  {
    id: "bloco-c",
    label: "Bloco C (Engenharias & Tech)",
    shortLabel: "Bloco C",
    x: 610,
    y: 120,
    type: "block",
    isOriginOption: true,
  },
  {
    id: "bloco-d",
    label: "Bloco D (Laboratórios)",
    shortLabel: "Bloco D",
    x: 675,
    y: 215,
    type: "block",
    isOriginOption: true,
  },
];

export const MAP_EDGES: MapEdge[] = [
  // Pórtico -> Hall -> Ala Frontal Administrativa
  { from: "entrada-principal", to: "hall-entrada", distanceMeters: 25 },
  { from: "hall-entrada", to: "sector-posso-ajudar", distanceMeters: 20 },
  { from: "sector-posso-ajudar", to: "sector-matricula", distanceMeters: 35 },
  { from: "sector-matricula", to: "sector-cae", distanceMeters: 35 },
  { from: "sector-cae", to: "sector-financeiro", distanceMeters: 35 },

  // Circulação Hall / Ala Frontal -> Galeria Oeste & Praça da Gratidão
  { from: "hall-entrada", to: "sector-pronto", distanceMeters: 35 },
  { from: "sector-pronto", to: "galeria-oeste", distanceMeters: 25 },
  { from: "galeria-oeste", to: "sector-achados", distanceMeters: 25 },
  { from: "galeria-oeste", to: "praca-gratidao", distanceMeters: 55 },
  { from: "sector-posso-ajudar", to: "praca-gratidao", distanceMeters: 55 },
  { from: "sector-matricula", to: "praca-gratidao", distanceMeters: 45 },
  { from: "sector-cae", to: "praca-gratidao", distanceMeters: 45 },

  // Ala Financeiro -> Praça do Pensador & Biblioteca
  { from: "sector-financeiro", to: "praca-pensador", distanceMeters: 55 },
  { from: "sector-financeiro", to: "sector-biblioteca", distanceMeters: 65 },
  { from: "praca-gratidao", to: "praca-pensador", distanceMeters: 85 },
  { from: "praca-pensador", to: "sector-biblioteca", distanceMeters: 45 },

  // Praça da Gratidão -> NADD -> Blocos Acadêmicos (Formato em "U")
  { from: "praca-gratidao", to: "sector-nadd", distanceMeters: 40 },
  { from: "sector-nadd", to: "bloco-b", distanceMeters: 40 },
  { from: "galeria-oeste", to: "bloco-a", distanceMeters: 65 },
  { from: "sector-achados", to: "bloco-a", distanceMeters: 55 },

  // Passarelas Cobertas entre Blocos A, B, Coordenação, C e D
  { from: "bloco-a", to: "corredor-ab", distanceMeters: 55 },
  { from: "corredor-ab", to: "bloco-b", distanceMeters: 55 },
  { from: "bloco-b", to: "sector-coordenacao", distanceMeters: 50 },
  { from: "sector-coordenacao", to: "bloco-c", distanceMeters: 55 },
  { from: "sector-coordenacao", to: "praca-pensador", distanceMeters: 60 },
  { from: "bloco-c", to: "bloco-d", distanceMeters: 55 },
  { from: "praca-pensador", to: "bloco-d", distanceMeters: 55 },
  { from: "bloco-d", to: "sector-biblioteca", distanceMeters: 55 },
];

export interface RouteResult {
  pathIds: string[];
  totalMeters: number;
  estimatedMinutes: number;
}

/**
 * Computes the shortest walking path between two campus map nodes using Dijkstra's algorithm.
 */
export function findCampusRoute(originId: string, destinationId: string): RouteResult {
  if (originId === destinationId) {
    return { pathIds: [originId], totalMeters: 0, estimatedMinutes: 0 };
  }

  const adjacency: Record<string, { to: string; dist: number }[]> = {};
  for (const node of MAP_NODES) {
    adjacency[node.id] = [];
  }
  for (const edge of MAP_EDGES) {
    adjacency[edge.from]?.push({ to: edge.to, dist: edge.distanceMeters });
    adjacency[edge.to]?.push({ to: edge.from, dist: edge.distanceMeters });
  }

  const distances: Record<string, number> = {};
  const previous: Record<string, string | null> = {};
  const unvisited = new Set<string>();

  for (const node of MAP_NODES) {
    distances[node.id] = Infinity;
    previous[node.id] = null;
    unvisited.add(node.id);
  }
  distances[originId] = 0;

  while (unvisited.size > 0) {
    let current: string | null = null;
    let smallest = Infinity;
    for (const id of unvisited) {
      if (distances[id] < smallest) {
        smallest = distances[id];
        current = id;
      }
    }

    if (current === null || current === destinationId || smallest === Infinity) {
      break;
    }

    unvisited.delete(current);

    for (const neighbor of adjacency[current] || []) {
      if (!unvisited.has(neighbor.to)) continue;
      const alt = distances[current] + neighbor.dist;
      if (alt < distances[neighbor.to]) {
        distances[neighbor.to] = alt;
        previous[neighbor.to] = current;
      }
    }
  }

  const pathIds: string[] = [];
  let step: string | null = destinationId;
  while (step) {
    pathIds.unshift(step);
    step = previous[step];
  }

  const totalMeters =
    distances[destinationId] === Infinity ? 120 : Math.round(distances[destinationId]);
  const estimatedMinutes = Math.max(1, Math.round(totalMeters / 70));

  return {
    pathIds: pathIds.length > 1 ? pathIds : [originId, destinationId],
    totalMeters,
    estimatedMinutes,
  };
}

/**
 * Evaluates whether a sector is currently open based on local time (or simulated campus hours).
 */
export function getSectorOpenStatus(
  schedule: ScheduleRule,
  now: Date = new Date()
): { isOpen: boolean; label: string } {
  const day = now.getDay(); // 0 = Sun, 6 = Sat
  const hourDecimal = now.getHours() + now.getMinutes() / 60;

  if (day === 0) {
    return { isOpen: false, label: "Fechado (Domingo)" };
  }

  if (day === 6) {
    if (!schedule.saturday) {
      return { isOpen: false, label: "Fechado aos sábados" };
    }
    const open =
      hourDecimal >= schedule.saturday.open && hourDecimal < schedule.saturday.close;
    return open
      ? { isOpen: true, label: "Aberto agora" }
      : { isOpen: false, label: "Fechado no momento" };
  }

  const open =
    hourDecimal >= schedule.weekdays.open && hourDecimal < schedule.weekdays.close;
  return open
    ? { isOpen: true, label: "Aberto agora" }
    : { isOpen: false, label: "Fechado no momento" };
}
