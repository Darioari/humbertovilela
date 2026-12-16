export interface Pathology {
  slug: string;
  title: string;
  shortTitle: string;
  summary: string;
  icd10?: string;
  symptoms: string[];
  causes: string[];
  conservativeTreatment: string;
  surgicalTreatment: string;
  recoveryHighlight: string;
  faqs: { question: string; answer: string }[];
}

export interface TimelineItem {
  id: string;
  period: string;
  country: string;
  countryCode: string;
  title: string;
  institution: string;
  mentor?: string;
  description: string;
  highlight?: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  location: string;
  year: string;
  title: string;
  caption: string;
}

export interface ScientificPublication {
  id: string;
  year: string;
  journal: string;
  title: string;
  authors: string;
  affiliation: string;
  summary: string;
  pdfPath: string;
}

export const DOCTOR_INFO = {
  name: "Dr. Humberto Vilela de Castro e Silva",
  shortName: "Dr. Humberto Vilela",
  specialty:
    "Ortopedia e Traumatologia • Especialista em Cirurgia do Ombro e Cotovelo",
  crm: "CRM-SP 92937",
  rqe: "RQE 56611",
  societies: "Membro Titular SBOT e SBCOC",
  sbcocCommission:
    "Membro da Comissão de Relações Internacionais da SBCOC (Gestão 2026)",
  city: "Ribeirão Preto, SP",
  siteUrl: "https://www.humbertovilela.com",
  whatsappNumber: "5516997421502",
  whatsappDisplay: "(16) 99742-1502",
  whatsappUrl:
    "https://wa.me/5516997421502?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta%20com%20o%20Dr.%20Humberto%20Vilela.",
  phoneDisplay: "(16) 3621-8541",
  phoneHref: "tel:+551636218541",
  clinicName: "Clínica Vivant — Edifício Le Monde Avenue",
  addressStreet: "Rua Paschoal Bardaro, 1075 — Salas 191 e 192 (19º andar)",
  addressNeighborhood: "Jardim Botânico, Ribeirão Preto — SP",
  addressCep: "CEP 14021-655",
  hours: "Segunda a Sexta-feira, das 08h às 18h (com agendamento prévio)",
  instagramHandle: "@drhumbertovilela",
  instagramUrl: "https://www.instagram.com/drhumbertovilela",
  facebookUrl: "https://www.facebook.com/share/1DvhfKjo3B/?mibextid=wwXIfr",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Rua+Paschoal+Bardaro+1075+Ribeirao+Preto+SP&output=embed",
  mapsLink:
    "https://maps.google.com/?q=Rua+Paschoal+Bardaro,+1075,+Jardim+Botanico,+Ribeirao+Preto+-+SP",
};

export const AUTHORITY_PILLARS = [
  {
    metric: "+25 Anos",
    label: "de experiência em ortopedia e traumatologia",
  },
  {
    metric: "5 Países",
    label: "de vivência clínica e acadêmica (EUA, França, Alemanha, Áustria, Chile, Portugal e Espanha)",
  },
  {
    metric: "Prêmio SLAHOC / DVSE",
    label: "de pesquisa biomecânica internacional",
  },
  {
    metric: "Mestre pela USP",
    label: "Ribeirão Preto & Especialista EPM/UNIFESP",
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    number: "01",
    title: "Diagnóstico Criterioso",
    description:
      "Exame físico detalhado aliado à análise minuciosa das imagens — tratando o paciente, e não apenas o laudo da ressonância.",
  },
  {
    number: "02",
    title: "Tratamento Individualizado",
    description:
      "Prioridade para a reabilitação fisioterapêutica e métodos conservadores sempre que houver segurança e potencial de recuperação.",
  },
  {
    number: "03",
    title: "Alta Precisão Cirúrgica",
    description:
      "Quando a cirurgia é necessária, domínio de técnicas minimamente invasivas (artroscopia) e reconstrutivas de padrão internacional.",
  },
];

export const PATHOLOGIES: Pathology[] = [
  {
    slug: "manguito-rotador",
    title: "Lesões do Manguito Rotador",
    shortTitle: "Manguito Rotador",
    summary:
      "Rupturas parciais ou totais dos tendões que estabilizam o ombro, causando dor noturna e perda de força.",
    icd10: "M75.1",
    symptoms: [
      "Dor no ombro que piora à noite, especialmente ao deitar sobre o lado afetado",
      "Dificuldade ou fraqueza para elevar o braço acima da cabeça",
      "Dor irradiada para a face lateral do braço ao vestir-se ou pegar objetos",
      "Estalos ou sensação de perda de força progressiva",
    ],
    causes: [
      "Desgaste degenerativo natural dos tendões com o passar dos anos",
      "Impacto subacromial repetitivo em atividades esportivas ou laborais",
      "Traumas agudos, como quedas sobre o braço estendido ou levantamento súbito de peso",
    ],
    conservativeTreatment:
      "Grande parte das tendinopatias e rupturas parciais — e mesmo algumas rupturas selecionadas — responde muito bem à fisioterapia direcionada para reequilíbrio muscular da escápula e do manguito, controle analgésico e ajuste de carga. Saber quando não operar evita cirurgias desnecessárias.",
    surgicalTreatment:
      "Quando há indicação precisa (rupturas completas sintomáticas, falha do tratamento conservador ou lesões traumáticas agudas), realiza-se o reparo artroscópico minimamente invasivo por vídeo, reinserindo o tendão ao osso com âncoras.",
    recoveryHighlight:
      "Protocolo de reabilitação progressivo e individualizado, respeitando a biologia da cicatrização tendínea.",
    faqs: [
      {
        question: "Toda ruptura do manguito rotador precisa de cirurgia?",
        answer:
          "Não. Muitos pacientes com rupturas parciais ou degenerativas alcançam alívio completo da dor e recuperação funcional com fisioterapia bem conduzida.",
      },
      {
        question: "Como é feita a cirurgia do manguito rotador?",
        answer:
          "Na maioria dos casos é realizada por artroscopia do ombro, técnica minimamente invasiva por vídeo através de microincisões.",
      },
    ],
  },
  {
    slug: "luxacao-instabilidade-latarjet",
    title: "Luxação e Instabilidade (Cirurgia de Latarjet)",
    shortTitle: "Luxação e Instabilidade",
    summary:
      "Tratamento para ombros que \"saem do lugar\", aplicando técnicas consolidadas na escola francesa.",
    icd10: "M24.4 / S43.0",
    symptoms: [
      "Sensação de que o ombro vai sair do lugar em determinados movimentos (apreensão)",
      "Episódios recorrentes de luxação (deslocamento completo) ou subluxação",
      "Insegurança para praticar esportes de arremesso, contato ou natação",
      "Dor residual após trauma ou deslocamento prévio",
    ],
    causes: [
      "Trauma inicial com lesão do lábio glenoidal (lesão de Bankart)",
      "Frouxidão ligamentar constitucional associada a microtraumas",
      "Perda óssea da glenoide ou da cabeça do úmero (Hill-Sachs) após múltiplos episódios",
    ],
    conservativeTreatment:
      "Em casos selecionados sem lesões estruturais graves ou em instabilidades multidirecionais, o fortalecimento específico dos estabilizadores dinâmicos e o controle proprioceptivo podem restaurar a estabilidade.",
    surgicalTreatment:
      "Para instabilidades recorrentes, realizamos o reparo artroscópico de Bankart ou a Cirurgia de Latarjet — técnica de referência da escola francesa (Lyon, Dr. Gilles Walch) indicada especialmente quando há perda óssea ou alta demanda esportiva.",
    recoveryHighlight:
      "Retorno seguro às atividades esportivas após consolidação e ganho completo de força e amplitude.",
    faqs: [
      {
        question: "O que é a Cirurgia de Latarjet?",
        answer:
          "É um procedimento reconstrutivo que transfere um pequeno fragmento ósseo (processo coracoide) com seus tendões para a borda da glenoide, criando uma barreira óssea e muscular altamente eficaz contra novas luxações.",
      },
    ],
  },
  {
    slug: "artrose-protese-ombro",
    title: "Artrose e Prótese do Ombro (Artroplastia)",
    shortTitle: "Artrose e Prótese",
    summary:
      "Desgaste articular avançado tratado com próteses anatômicas ou reversas para devolver mobilidade sem dor.",
    icd10: "M19.0",
    symptoms: [
      "Dor profunda e contínua na articulação do ombro, inclusive em repouso",
      "Rigidez articular progressiva com limitação para pentear o cabelo ou alcançar as costas",
      "Crepitação (sensação de atrito ou \"areia\") ao movimentar o braço",
      "Perda gradual de autonomia para atividades cotidianas",
    ],
    causes: [
      "Artrose primária (desgaste natural da cartilagem)",
      "Artropatia do manguito rotador (desgaste secundário a lesões antigas não reparadas)",
      "Sequelas de fraturas complexas do úmero proximal ou necrose avascular",
    ],
    conservativeTreatment:
      "Nos estágios iniciais e moderados, o manejo inclui fisioterapia para manutenção da mobilidade, analgesia direcionada e infiltrações articulares guiadas para melhorar a qualidade de vida.",
    surgicalTreatment:
      "Nos casos avançados com dor limitante, a Artroplastia do Ombro substitui as superfícies desgastadas por implantes de alta precisão — Prótese Anatômica (quando o manguito está íntegro) ou Prótese Reversa (conceito consolidado em Lyon, França, ideal para artropatia do manguito).",
    recoveryHighlight:
      "Alívio expressivo da dor crônica e retomada da independência nos movimentos do dia a dia.",
    faqs: [
      {
        question: "Qual a diferença entre prótese anatômica e reversa?",
        answer:
          "A prótese anatômica reproduz a anatomia natural quando os tendões do manguito estão preservados. A prótese reversa inverte a biomecânica articular, permitindo que o músculo deltoide eleve o braço mesmo na ausência do manguito rotador.",
      },
    ],
  },
  {
    slug: "tendinite-calcaria-bursite",
    title: "Tendinite Calcária e Bursite",
    shortTitle: "Tendinite e Bursite",
    summary:
      "Processos inflamatórios agudos ou crônicos tratados com foco no alívio rápido e recuperação funcional.",
    icd10: "M75.3 / M75.5",
    symptoms: [
      "Dor intensa de início súbito (especialmente na fase de reabsorção da calcificação)",
      "Sensibilidade ao elevar o braço lateralmente ou realizar movimentos repetitivos",
      "Desconforto noturno que dificulta o sono",
    ],
    causes: [
      "Deposição de cristais de cálcio no interior dos tendões do manguito rotador",
      "Sobrecarga mecânica, postura inadequada e atrito subacromial",
    ],
    conservativeTreatment:
      "A grande maioria dos casos resolve-se sem cirurgia, combinando analgesia adequada, fisioterapia especializada, terapia por ondas de choque ou barbotagem/infiltração guiada por ultrassom.",
    surgicalTreatment:
      "Reservada apenas para quadros refratários ao tratamento clínico bem conduzido, realizando a remoção artroscópica do depósito calcário e descompressão quando necessária.",
    recoveryHighlight:
      "Foco no controle rápido da crise dolorosa e retorno precoce às atividades habituais.",
    faqs: [
      {
        question: "A tendinite calcária sempre precisa de cirurgia para retirar o cálcio?",
        answer:
          "Não. Muitas calcificações são reabsorvidas naturalmente pelo organismo e respondem muito bem ao tratamento conservador e medidas guiadas.",
      },
    ],
  },
  {
    slug: "capsulite-adesiva-ombro-congelado",
    title: "Capsulite Adesiva (Ombro Congelado)",
    shortTitle: "Ombro Congelado",
    summary:
      "Rigidez progressiva e dor intensa conduzidas com protocolos específicos para cada fase da doença.",
    icd10: "M75.0",
    symptoms: [
      "Dor intensa e difusa no ombro, frequentemente pior à noite (fase inflamatória)",
      "Perda progressiva dos movimentos ativos e passivos (ombro \"travado\")",
      "Dificuldade para abotoar roupas, alcançar prateleiras ou dirigir",
    ],
    causes: [
      "Inflamação e espessamento da cápsula articular (muitas vezes sem causa aparente)",
      "Maior associação com diabetes mellitus, alterações da tireoide e imobilizações prévias",
    ],
    conservativeTreatment:
      "O tratamento respeita rigorosamente a fase da doença: controle da dor e bloqueios/infiltrações articulares na fase aguda, seguidos de reabilitação fisioterapêutica gradual e sem agressividade excessiva na fase de rigidez.",
    surgicalTreatment:
      "Em casos raros que não evoluem adequadamente após tratamento conservador completo, indica-se a liberação capsular artroscópica minimamente invasiva.",
    recoveryHighlight:
      "Acompanhamento próximo para atravessar as fases inflamatória, de rigidez e descongelamento com menos sofrimento.",
    faqs: [
      {
        question: "Forçar o braço na fisioterapia ajuda no ombro congelado?",
        answer:
          "Na fase inflamatória inicial, forçar além do limite pode piorar a dor e a inflamação. O protocolo deve ser ajustado para cada estágio.",
      },
    ],
  },
  {
    slug: "lesoes-biceps-slap-esportivas",
    title: "Lesões do Bíceps e Esportivas (SLAP)",
    shortTitle: "Bíceps e Esportivas (SLAP)",
    summary:
      "Sobrecargas em praticantes de musculação, crossfit, tênis, natação e beach tennis.",
    icd10: "S43.4 / M75.2",
    symptoms: [
      "Dor profunda na região anterior ou superior do ombro durante treinos e saques",
      "Estalos dolorosos ao arremessar ou realizar movimentos acima da cabeça",
      "Perda de rendimento esportivo e fadiga precoce do braço",
    ],
    causes: [
      "Tração repetitiva da inserção do cabo longo do bíceps no lábio superior (lesão SLAP)",
      "Desequilíbrio escapular e sobrecarga em esportes de raquete, natação, crossfit e musculação",
    ],
    conservativeTreatment:
      "Ajuste biomecânico do gesto esportivo, fortalecimento escapular e do manguito rotador, além de controle inflamatório direcionado.",
    surgicalTreatment:
      "Quando há falha do tratamento conservador em atletas ou lesões instáveis do bíceps, realizam-se procedimentos artroscópicos como reparo labral ou tenodese do bíceps.",
    recoveryHighlight:
      "Estratégia focada na preservação da performance e retorno seguro ao esporte.",
    faqs: [
      {
        question: "Praticantes de beach tennis e musculação precisam parar definitivamente?",
        answer:
          "Não. Com diagnóstico preciso e correção dos desequilíbrios musculares, o objetivo é o retorno seguro ao esporte.",
      },
    ],
  },
  {
    slug: "fraturas-clavicula-umero-proximal",
    title: "Fraturas da Clavícula e Úmero Proximal",
    shortTitle: "Fraturas (Clavícula e Úmero)",
    summary:
      "Condução clínica ou cirúrgica de traumas e quedas.",
    icd10: "S42.0 / S42.2",
    symptoms: [
      "Dor aguda e incapacidade de movimentar o braço após queda ou trauma",
      "Edema, hematoma ou deformidade visível na região da clavícula ou ombro",
    ],
    causes: [
      "Quedas sobre o ombro ou braço estendido",
      "Acidentes ciclísticos, motociclísticos ou esportivos",
    ],
    conservativeTreatment:
      "Muitas fraturas sem desvio significativo ou com bom alinhamento consolidam perfeitamente com imobilização adequada (tipoia) e acompanhamento radiográfico seriado.",
    surgicalTreatment:
      "Fraturas desviadas, encurtadas ou com comprometimento articular são tratadas cirurgicamente com fixação anatômica (placas bloqueadas, parafusos ou prótese em casos selecionados) para permitir mobilização precoce.",
    recoveryHighlight:
      "Decisão baseada em critérios anatômicos, demanda funcional e idade do paciente.",
    faqs: [
      {
        question: "Toda fratura de clavícula precisa de placa e parafusos?",
        answer:
          "Não. A indicação depende do grau de desvio, encurtamento e perfil do paciente; muitas fraturas consolidam bem apenas com imobilização.",
      },
    ],
  },
];

export const TECHNICAL_PROCEDURES = [
  "Artroscopia do Ombro (cirurgia minimamente invasiva por vídeo)",
  "Artroplastia Reversa e Anatômica",
  "Cirurgia de Latarjet",
  "Tratamento Conservador e Infiltrações Guiadas",
];

export const INTERNATIONAL_TIMELINE: TimelineItem[] = [
  {
    id: "brasil",
    period: "Base Sólida no Brasil",
    country: "Brasil",
    countryCode: "BR",
    title: "Formação Acadêmica e Residência de Excelência",
    institution: "FAMERP • UFTM • EPM/UNIFESP • Hospital Ortopédico (BH) • USP Ribeirão Preto",
    description:
      "Graduação na FAMERP (São José do Rio Preto), Residência em Ortopedia na UFTM (Uberaba), Especialização em Cirurgia do Ombro e Cotovelo na Escola Paulista de Medicina (EPM/UNIFESP, 2000) com os Drs. Eduardo Carrera e Marcelo Matsumoto, complementação no Hospital Ortopédico de Belo Horizonte com o Dr. Glaydson Godinho e Mestrado pela USP Ribeirão Preto.",
  },
  {
    id: "chile",
    period: "2003",
    country: "Chile",
    countryCode: "CL",
    title: "Fellowship em Artroscopia do Ombro",
    institution: "Hospital del Trabajador — Santiago",
    mentor: "Dr. Eduardo Zamudio (discípulo do Prof. Watanabe, pioneiro mundial da artroscopia)",
    description:
      "Fellowship intensivo em cirurgia artroscópica reconstrutiva em um dos principais centros de traumatologia da América Latina.",
  },
  {
    id: "eua-2004",
    period: "Fellowships & Observerships",
    country: "Estados Unidos",
    countryCode: "US",
    title: "Fellowships e Observerships na Califórnia e New Jersey",
    institution:
      "Tri-City Hospital (Dr. James Esch) • SCOI (Southern California Orthopedic Institute) • Princeton University",
    description:
      "Fellowship na Califórnia no Tri-City Hospital com o Dr. James Esch, visitas curtas (observership) no Southern California Orthopedic Institute (SCOI) e passagem acadêmica em New Jersey (Princeton University) — estágios de observação e atualização científica, sem prática médica assistencial nos EUA.",
  },
  {
    id: "franca",
    period: "2009",
    country: "França",
    countryCode: "FR",
    title: "Fellowship com Referência Mundial em Ombro",
    institution: "Centre Orthopédique Santy — Lyon",
    mentor:
      "Dr. Gilles Walch (referência internacional em cirurgia de artroplastia reversa e cirurgia de Latarjet)",
    description:
      "Fellowship com vivência direta na escola francesa de cirurgia do ombro, referência global em instabilidade glenoumeral e próteses.",
  },
  {
    id: "alabama",
    period: "2011–2012",
    country: "Estados Unidos",
    countryCode: "US",
    title: "Pesquisa Biomecânica na Universidade do Alabama (UAB)",
    institution: "University of Alabama at Birmingham (UAB)",
    mentor:
      "Dr. Brent A. Ponce — Chairperson AO Sports, ex-professor UAB (University of Alabama at Birmingham) e atual professor da Medical University of South Carolina (MUSC)",
    highlight: "Prêmio de Melhor Tema Livre — XX Congresso SLAHOC (2014)",
    description:
      'Estudo biomecânico em cadáveres ("Bicortical Anchors, a New Principle") a convite do Dr. Brent A. Ponce, Chairperson AO Sports, ex-professor da UAB (University of Alabama at Birmingham) e atual professor da Medical University of South Carolina (MUSC), sendo o estudo premiado internacionalmente no Congresso Latino-Americano de Cirurgia do Ombro e Cotovelo em Montevidéu em 2014.',
  },
  {
    id: "alemanha-austria",
    period: "2014",
    country: "Alemanha & Áustria",
    countryCode: "DE / AT",
    title: "Bolsa Internacional DVSE",
    institution: "Univ. de Innsbruck, TUM e LMU (Munique), OCM e Bad Neustadt",
    mentor: "Dr. Andreas Imhoff e Dr. Frank Gohlke",
    highlight: "Bolsa da Sociedade Alemã de Cirurgia do Ombro e Cotovelo (DVSE)",
    description:
      "Visita acadêmica aos principais centros europeus de cirurgia do ombro e cotovelo na Alemanha e Áustria.",
  },
  {
    id: "portugal-espanha",
    period: "2021–2025",
    country: "Portugal & Espanha",
    countryCode: "PT / ES",
    title: "Atuação Assistencial e Pesquisa Científica Europeia",
    institution: "Hospitais de Elvas, Garcia de Orta e Évora (PT) • Univ. da Extremadura, Badajoz (ES)",
    description:
      "Medicina assistencial em hospitais de Portugal e pesquisa científica contínua com a Universidade da Extremadura (Espanha), mantendo conexão online constante com o consultório em Ribeirão Preto para discussão de casos e orientação clínica.",
  },
];

export const SCIENTIFIC_PUBLICATIONS: ScientificPublication[] = [
  {
    id: "periprosthetic-fractures-rtsa-2025",
    year: "2025",
    journal: "International Journal of Orthopaedics Research • Vol. 7, Issue 1",
    title:
      "Comminuted Periprosthetic Fractures in an Elderly Patient, challenges in management surgical planning: A case report",
    authors:
      "Dr. Humberto Vilela de Castro e Silva, Dr. Joaquim Barbas Pires, Dr. José Ignacio Pérez Chavez",
    affiliation: "Hospital de Elvas, Unidade Local de Saúde do Alto Alentejo — Portugal",
    summary:
      "Relato de caso e revisão técnica sobre revisão de artroplastia reversa do ombro com haste longa cimentada em fratura periprotética cominutiva complexa.",
    pdfPath: "/artigos/artigo-revisao-reversa-2025.pdf",
  },
  {
    id: "quadrilateral-space-syndrome-suprascapular",
    year: "Artigo Científico",
    journal: "International Journal of Orthopaedics Research",
    title:
      "Quadrilateral space syndrome and acute suprascapular neuropathy: Diagnosis and surgical treatment",
    authors:
      "Humberto Vilela de Castro e Silva, José Filipe Salreta, Felipe de Souza Serenza, Anamaria S Oliveira, Pradeep Albert",
    affiliation:
      "Hospital Ordem Terceira (Lisboa), Hospital Garcia de Orta (Almada), USP Ribeirão Preto (Brasil) & Orlando College of Osteopathic Medicine (EUA)",
    summary:
      "Diagnóstico clínico, por ressonância e eletroneuromiografia, e tratamento artroscópico da associação rara entre síndrome do espaço quadrilateral e neuropatia aguda do nervo supraescapular.",
    pdfPath: "/artigos/quadrilateral-space-syndrome-suprascapular-neuropathy.pdf",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "walch",
    image: "/images/entrevista/franca-gilles-walch-2009.jpg",
    location: "Lyon, França",
    year: "2009",
    title: "Ao lado do Dr. Gilles Walch",
    caption:
      "Fellowship em Lyon com o Dr. Gilles Walch, referência mundial em cirurgia de Latarjet e artroplastia reversa do ombro.",
  },
  {
    id: "imhoff",
    image: "/images/entrevista/tum-munique-imhoff-2014.jpg",
    location: "Munique, Alemanha",
    year: "2014",
    title: "Com o Prof. Dr. Andreas B. Imhoff",
    caption:
      "Visita acadêmica pela Bolsa Internacional DVSE na Universidade Técnica de Munique (TUM), ao lado do Dr. Andreas B. Imhoff e do Dr. Guilherme Grizi Mouraria.",
  },
  {
    id: "ponce",
    image: "/images/entrevista/eua-brent-ponce-alabama.png",
    location: "Birmingham, Alabama, EUA",
    year: "2011–2012",
    title: "Pesquisa com o Dr. Brent A. Ponce",
    caption:
      "Estudo biomecânico na Universidade do Alabama (UAB) que conquistou o Prêmio de Melhor Tema Livre no XX Congresso SLAHOC (2014).",
  },
  {
    id: "gohlke",
    image: "/images/entrevista/bad-neustadt-gohlke-2014.jpg",
    location: "Bad Neustadt, Alemanha",
    year: "2014",
    title: "Ao lado do Dr. Frank Gohlke",
    caption:
      "Intercâmbio cirúrgico em artroplastia e reconstrução complexa do ombro durante o programa DVSE.",
  },
  {
    id: "innsbruck",
    image: "/images/entrevista/innsbruck-austria-2014.jpg",
    location: "Innsbruck, Áustria",
    year: "2014",
    title: "Universidade de Innsbruck",
    caption:
      "Visita acadêmica na Áustria sob orientação do Dr. Wambacher durante o estágio internacional promovido pela DVSE.",
  },
  {
    id: "lenich",
    image: "/images/entrevista/alemanha-lenich-2014.jpg",
    location: "Alemanha",
    year: "2014",
    title: "Ao lado do Dr. Andreas Lenich",
    caption:
      "Visita acadêmica na Alemanha ao lado do Dr. Andreas Lenich e do Dr. Guilherme Grizi Mouraria pelo programa DVSE.",
  },
  {
    id: "scoi",
    image: "/images/entrevista/eua-scoi-van-nuys.jpg",
    location: "Van Nuys, Califórnia, EUA",
    year: "2004",
    title: "Southern California Orthopedic Institute (SCOI)",
    caption:
      "Observership em artroscopia do ombro na Califórnia, centro de referência conhecido pelo trabalho do Dr. Stephen Snyder.",
  },
  {
    id: "guanche",
    image: "/images/entrevista/eua-carlos-guanche.jpg",
    location: "Califórnia, EUA",
    year: "2004",
    title: "Ao lado do Dr. Carlos Guanche",
    caption:
      "Visita profissional nos Estados Unidos durante o aperfeiçoamento em artroscopia do ombro.",
  },
  {
    id: "chile",
    image: "/images/entrevista/chile-zamudio-equipe-2003.png",
    location: "Santiago, Chile",
    year: "2003",
    title: "Equipe do Dr. Zamudio — Hospital del Trabajador",
    caption:
      "Fellowship no bloco operatório do Hospital del Trabajador com o Dr. Eduardo Zamudio, discípulo do Prof. Watanabe.",
  },
  {
    id: "chile-fachada",
    image: "/images/entrevista/chile-hospital-trabajador-2003.png",
    location: "Santiago, Chile",
    year: "2003",
    title: "Hospital del Trabajador — Santiago",
    caption:
      "Registro em frente ao Hospital del Trabajador durante o período de intercâmbio profissional no Chile.",
  },
];

export const CONSULTATION_STEPS = [
  {
    step: "01",
    title: "Agendamento Ágil",
    description:
      "Contato direto via WhatsApp com a equipe do consultório em Ribeirão Preto para escolha do melhor horário e orientações prévias.",
  },
  {
    step: "02",
    title: "Avaliação Clínica Detalhada",
    description:
      "Escuta atenta da sua história, rotina, prática esportiva e limitações, seguida de exame físico específico do ombro.",
  },
  {
    step: "03",
    title: "Análise de Exames e Diagnóstico",
    description:
      "Avaliação criteriosa de radiografias, ultrassons ou ressonâncias — levando em conta o paciente, e não apenas o laudo.",
  },
  {
    step: "04",
    title: "Plano de Tratamento Sob Medida",
    description:
      "Definição transparente entre reabilitação conservadora ou cirurgia minimamente invasiva, com acompanhamento próximo até a recuperação plena.",
  },
];

export const HOME_FAQS = [
  {
    question: "Toda ruptura de tendão (manguito rotador) precisa de cirurgia?",
    answer:
      "Não. Com o amadurecimento clínico, sabe-se que nem toda alteração vista na ressonância magnética exige cirurgia. Muitos casos de ruptura parcial ou degenerativa respondem excelentemente à fisioterapia bem conduzida, fortalecimento específico e controle da dor. A cirurgia é reservada para os casos com indicação precisa.",
  },
  {
    question: "O que devo levar na minha primeira consulta?",
    answer:
      "Traga todos os exames de imagem relacionados ao ombro que você já tenha feito — inclusive exames mais antigos, pois a comparação evolutiva é muito valiosa — além dos laudos, relatórios médicos prévios e uma lista dos medicamentos que utiliza regularmente.",
  },
  {
    question: "Como funciona a artroscopia do ombro?",
    answer:
      "A artroscopia é uma cirurgia minimamente invasiva realizada por vídeo através de microincisões (geralmente menores que 1 cm). Por meio de uma microcâmera de alta definição e instrumentos delicados, é possível reparar tendões, estabilizar o ombro e tratar lesões internas com menor agressão aos tecidos e recuperação mais confortável.",
  },
  {
    question: "Sinto dor no ombro à noite ao deitar. O que pode ser?",
    answer:
      "A dor noturna, especialmente ao deitar sobre o braço ou durante a madrugada, é um sintoma clássico de alterações do manguito rotador (tendinite ou ruptura), bursite subacromial, tendinite calcária ou fase inicial da capsulite adesiva. Uma avaliação clínica presencial permite identificar a causa exata.",
  },
  {
    question: "O consultório atende convênios ou reembolso?",
    answer:
      "Para garantir consultas sem pressa, escuta detalhada e análise minuciosa dos seus exames, o atendimento em consultório segue modelo particular com emissão de nota fiscal completa para solicitação de reembolso junto ao seu plano de saúde, quando aplicável. Nossa equipe orienta você pelo WhatsApp antes mesmo do agendamento.",
  },
];
