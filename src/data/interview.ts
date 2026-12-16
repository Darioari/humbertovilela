export interface InterviewItem {
  number: string;
  question: string;
  paragraphs: string[];
}

export interface InterviewPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  location: string;
}

export const INTERVIEW_QA: InterviewItem[] = [
  {
    number: "01",
    question: "Como começou sua trajetória na Ortopedia e na cirurgia do ombro?",
    paragraphs: [
      "Minha formação começou na Universidade Federal do Triângulo Mineiro (UFTM), em Uberaba, onde realizei a residência em Ortopedia e Traumatologia.",
      "Após a residência, fui para a Escola Paulista de Medicina, em São Paulo, com o objetivo de aprofundar minha formação em cirurgia do ombro. Naquela época, o grupo de cirurgia do ombro era chefiado pelo Dr. Eduardo Carrera, contando também com o importante apoio e a participação do Dr. Marcelo Matsumoto. Foi um período de grande aprendizado, que teve papel fundamental na consolidação do meu interesse pela cirurgia do ombro e no direcionamento da minha trajetória profissional para essa área, que exige conhecimento anatômico aprofundado, precisão técnica e uma compreensão particular da biomecânica.",
      "Em 2000, tive também a oportunidade de passar um período em Belo Horizonte com o Dr. Glaydson Godinho, uma experiência que ampliou meus conhecimentos e contribuiu para complementar minha formação na especialidade.",
    ],
  },
  {
    number: "02",
    question: "Por que decidiu buscar formação em outros países?",
    paragraphs: [
      "Naquela época, a cirurgia do ombro no Brasil passava por um período de grande evolução e transformação. Havia muito interesse por novas técnicas, especialmente pela artroscopia, e era comum que os cirurgiões buscassem oportunidades de aperfeiçoamento fora do país. Entretanto, ainda eram poucos os centros estruturados de treinamento e formação específica em cirurgia do ombro.",
      "Sempre tive a preocupação de não limitar minha formação a uma única escola ou maneira de operar. Conhecer diferentes experiências, técnicas e conceitos para ampliar minha visão da especialidade e contribuir para minha formação como cirurgião.",
      "Em 2003, fui para Santiago, no Chile, onde fiz um fellowship no Hospital del Trabajador com o Dr. Eduardo Zamudio, discípulo de Watanabe, do Japão. Foi um período de grande aprendizado.",
      "No ano seguinte, estive nos Estados Unidos, passando pela Califórnia e pela Universidade de Princeton, em New Jersey, aprofundando meus conhecimentos em artroscopia do ombro.",
      "Essas experiências me ensinaram que não existe uma única maneira de fazer medicina. É importante conhecer diferentes técnicas, compreender seus fundamentos e saber aplicá-las adequadamente a cada paciente. Acredito que essa visão, construída a partir do contato com diferentes escolas e cirurgiões, teve uma influência importante na maneira como desenvolvi minha prática ao longo dos anos.",
    ],
  },
  {
    number: "03",
    question: "Como foram suas experiências nos Estados Unidos?",
    paragraphs: [
      "Nos Estados Unidos, tive a oportunidade de conhecer serviços com diferentes características e abordagens.",
      "Na Califórnia, estive no Tri-City Medical Center, em Oceanside, e no Southern California Orthopedic Institute, em Van Nuys. Também passei pela Universidade de Princeton, em New Jersey.",
      "Foi uma etapa particularmente importante para o desenvolvimento da minha experiência em artroscopia, que se tornou uma parte muito significativa da minha atividade cirúrgica.",
    ],
  },
  {
    number: "04",
    question: "Sua passagem pela França teve um significado especial?",
    paragraphs: [
      "Sem dúvida. Em 2009, fui para Lyon, na França, realizar um fellowship com o Dr. Gilles Walch, uma das grandes referências mundiais da cirurgia do ombro.",
      "A França teve um papel histórico muito importante no desenvolvimento da artroplastia reversa do ombro e da cirurgia de Latarjet, duas áreas fundamentais da nossa especialidade.",
      "Foi uma experiência de enorme crescimento técnico e científico, mas também pessoal. Fiz grandes amizades durante esse período, inclusive com colegas europeus e americanos, algumas das quais permanecem até hoje.",
    ],
  },
  {
    number: "05",
    question: "Experiência internacional e desenvolvimento científico",
    paragraphs: [
      "Em 2011 e 2012, a convite do Dr. Brent A. Ponce, tive a oportunidade de desenvolver uma atividade de pesquisa na Universidade do Alabama, nos Estados Unidos. Essa experiência permitiu aprofundar meus conhecimentos em pesquisa biomecânica e participar de um estudo experimental utilizando peças anatômicas cadavéricas. O trabalho, intitulado “Bicortical Anchors, a New Principle: Mechanical Study in Cadavers”, investigou um novo princípio de fixação de âncoras de sutura, contribuindo para ampliar minha experiência na área de pesquisa aplicada à cirurgia do ombro.",
      "Posteriormente, esse estudo recebeu o prêmio de Melhor Tema Livre no XX Congresso Latino-Americano de Ombro e Cotovelo (SLAHOC), realizado entre 9 e 11 de outubro de 2014, em Montevidéu, Uruguai.",
      "Como reconhecimento, recebi uma bolsa de estágio internacional oferecida pela DVSE (Sociedade Alemã de Cirurgia do Ombro) à Sociedade Latino-Americana de Cirurgia do Ombro, destinada aos autores dos dois melhores trabalhos científicos do congresso. O outro pesquisador premiado foi o Dr. Guilherme Grizi Mouraria, atualmente responsável pelo Grupo de Ombro da UNICAMP.",
      "Essa premiação proporcionou uma oportunidade particularmente importante para minha formação: visitar diferentes centros de referência em cirurgia do ombro na Alemanha e na Áustria, conhecer seus serviços, acompanhar atividades acadêmicas e trocar experiências com especialistas europeus.",
      "Na Áustria, estivemos na Universidade de Innsbruck, sob orientação do Dr. Wambacher. Na Alemanha, fomos recebidos por importantes nomes da cirurgia ortopédica e do ombro: Dr. Manfred Pfahler e Dr. Ernst Wiedemann, na Orthopedic Clinic Munich (OCM); Dr. Ulrich H. Brunner, no Hospital Agatharied, ao sul de Munique; Dr. Andreas B. Imhoff, na Universidade Técnica de Munique (TUM); Dr. Peter Müller, na Universidade Ludwig Maximilian de Munique; e, posteriormente, Dr. Frank Gohlke, em Bad Neustadt.",
      "Foi uma experiência marcante, não apenas pelo contato com diferentes escolas de cirurgia do ombro, mas também pela oportunidade de conhecer modelos de organização, pesquisa e formação profissional em alguns dos principais centros europeus da especialidade.",
    ],
  },
  {
    number: "06",
    question: "Você sempre manteve sua atividade profissional no Brasil durante essas experiências?",
    paragraphs: [
      "Sim, e considero isso um aspecto muito importante da minha trajetória.",
      "Mesmo durante os períodos de formação no exterior, procurei manter minha clínica privada em Ribeirão Preto. Nunca quis que a formação internacional fosse algo dissociado da realidade dos pacientes que atendia no Brasil.",
      "Acredito que o conhecimento adquirido em outros centros tem seu verdadeiro valor quando conseguimos incorporá-lo à nossa prática, respeitando as características e as necessidades de cada paciente.",
    ],
  },
  {
    number: "07",
    question: "Como surgiu sua experiência profissional em Portugal e na Espanha?",
    paragraphs: [
      "Durante a pandemia, após concluir meu mestrado na Universidade de São Paulo (USP), em Ribeirão Preto, surgiu a oportunidade de viver e trabalhar na Europa com minha família. Assim, entre 2021 e meados de 2025, iniciamos uma experiência que representou uma importante etapa da minha trajetória pessoal e profissional.",
      "Portugal foi o local onde desenvolvi minha atividade assistencial, principalmente no Hospital de Elvas, além de experiências no Hospital Garcia de Orta e no Hospital de Évora.",
      "Paralelamente ao trabalho em Portugal, tive a oportunidade de frequentar a Universidade da Extremadura, em Badajoz, na Espanha, participando de atividades acadêmicas e científicas e desenvolvendo projetos de pesquisa em colaboração com seus profissionais. Essa aproximação possibilitou a construção de uma relação acadêmica sólida, que permanece até hoje, com um forte vínculo colaborativo.",
    ],
  },
];

export const INTERVIEW_GALLERY: InterviewPhoto[] = [
  {
    id: "innsbruck-2014",
    src: "/images/entrevista/innsbruck-austria-2014.jpg",
    alt: "Dr. Humberto Vilela na Universidade de Innsbruck, Áustria",
    location: "Innsbruck, Áustria • 2014",
    caption:
      "Universidade de Innsbruck, Áustria — visita acadêmica sob orientação do Dr. Wambacher durante o estágio internacional promovido pela DVSE.",
  },
  {
    id: "tum-imhoff-2014",
    src: "/images/entrevista/tum-munique-imhoff-2014.jpg",
    alt: "Dr. Humberto Vilela ao lado do Dr. Andreas B. Imhoff e Dr. Guilherme Grizi Mouraria na TUM",
    location: "Munique, Alemanha • 2014",
    caption:
      "Dr. Humberto Vilela de Castro e Silva ao lado do Dr. Andreas B. Imhoff e do Dr. Guilherme Grizi Mouraria, durante visita acadêmica à Universidade Técnica de Munique (TUM), Alemanha, em 2014, como parte do estágio internacional promovido pela DVSE.",
  },
  {
    id: "alemanha-lenich-2014",
    src: "/images/entrevista/alemanha-lenich-2014.jpg",
    alt: "Dr. Humberto Vilela ao lado do Dr. Andreas Lenich e Dr. Guilherme Grizi Mouraria",
    location: "Alemanha • 2014",
    caption:
      "Dr. Humberto Vilela de Castro e Silva ao lado do Dr. Andreas Lenich e do Dr. Guilherme Grizi Mouraria, durante visita acadêmica à Alemanha, em 2014, como parte do estágio internacional promovido pela DVSE.",
  },
  {
    id: "bad-neustadt-gohlke-2014",
    src: "/images/entrevista/bad-neustadt-gohlke-2014.jpg",
    alt: "Dr. Humberto Vilela e Dr. Guilherme Grizi Mouraria ao lado do Dr. Frank Gohlke",
    location: "Bad Neustadt, Alemanha • 2014",
    caption:
      "Dr. Humberto Vilela de Castro e Silva e Dr. Guilherme Grizi Mouraria ao lado do Dr. Frank Gohlke, durante visita ao centro de referência em cirurgia do ombro em Bad Neustadt, Alemanha, em 2014.",
  },
  {
    id: "bad-neustadt-clinica-2014",
    src: "/images/entrevista/bad-neustadt-clinica-2014.jpg",
    alt: "Dr. Humberto Vilela em frente ao centro de referência em cirurgia do ombro em Bad Neustadt",
    location: "Bad Neustadt, Alemanha • 2014",
    caption:
      "Entrada da clínica de cirurgia do ombro (Klinik für Schulterchirurgie) em Bad Neustadt, Alemanha, durante a visita acadêmica promovida pela DVSE em 2014.",
  },
  {
    id: "bad-neustadt-complexo-2014",
    src: "/images/entrevista/bad-neustadt-complexo-2014.jpg",
    alt: "Vista aérea do complexo hospitalar em Bad Neustadt, Alemanha",
    location: "Bad Neustadt, Alemanha • 2014",
    caption:
      "Vista aérea do complexo hospitalar em Bad Neustadt, Alemanha, onde foi realizada a visita acadêmica como parte do estágio internacional promovido pela DVSE.",
  },
  {
    id: "chile-zamudio-2003",
    src: "/images/entrevista/chile-zamudio-equipe-2003.png",
    alt: "Dr. Humberto Vilela com a equipe do Dr. Zamudio no Hospital del Trabajador, Santiago, Chile",
    location: "Santiago, Chile • 2003",
    caption:
      "Dr. Humberto Vilela de Castro e Silva com a equipe do Dr. Zamudio, no bloco operatório do Hospital del Trabajador, em Santiago, Chile, durante experiência de intercâmbio profissional em 2003.",
  },
  {
    id: "chile-hospital-2003",
    src: "/images/entrevista/chile-hospital-trabajador-2003.png",
    alt: "Dr. Humberto Vilela em frente ao Hospital del Trabajador em Santiago, Chile",
    location: "Santiago, Chile • 2003",
    caption:
      "Registro em frente ao Hospital del Trabajador, em Santiago, Chile, durante o mesmo período de fellowship em 2003.",
  },
  {
    id: "franca-walch-2009",
    src: "/images/entrevista/franca-gilles-walch-2009.jpg",
    alt: "Dr. Humberto Vilela ao lado do Dr. Gilles Walch",
    location: "Lyon, França • 2009",
    caption:
      "Dr. Humberto Vilela de Castro e Silva ao lado do Dr. Gilles Walch, uma das grandes referências internacionais e pioneiro no desenvolvimento da cirurgia moderna do ombro, durante encontro profissional e intercâmbio de experiências na especialidade.",
  },
  {
    id: "eua-guanche",
    src: "/images/entrevista/eua-carlos-guanche.jpg",
    alt: "Dr. Humberto Vilela ao lado do Dr. Carlos Guanche nos Estados Unidos",
    location: "Califórnia, EUA • 2004",
    caption:
      "Dr. Humberto Vilela de Castro e Silva ao lado do Dr. Carlos Guanche, durante visita profissional nos Estados Unidos.",
  },
  {
    id: "eua-scoi",
    src: "/images/entrevista/eua-scoi-van-nuys.jpg",
    alt: "Dr. Humberto Vilela em frente ao Southern California Orthopedic Institute (SCOI)",
    location: "Van Nuys, Califórnia, EUA",
    caption:
      "Vista externa do Southern California Orthopedic Institute (SCOI), em Van Nuys, Califórnia, centro de referência internacional em cirurgia ortopédica, especialmente conhecido por sua contribuição ao desenvolvimento e aperfeiçoamento de diversas técnicas de artroscopia do ombro, com destaque para o trabalho do Dr. Stephen Snyder.",
  },
  {
    id: "eua-ponce-alabama",
    src: "/images/entrevista/eua-brent-ponce-alabama.png",
    alt: "Dr. Humberto Vilela ao lado do Dr. Brent A. Ponce em Birmingham, Alabama",
    location: "Birmingham, Alabama, EUA • 2011–2012",
    caption:
      "Dr. Humberto Vilela de Castro e Silva ao lado do Dr. Brent A. Ponce, durante uma das visitas a Birmingham, Alabama, Estados Unidos, no contexto das atividades de colaboração científica e intercâmbio acadêmico na área de cirurgia do ombro.",
  },
];
