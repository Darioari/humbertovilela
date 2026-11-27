export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Reabilitação" | "Doenças do Ombro" | "Conduta Médica";
  dateISO: string;
  dateDisplay: string;
  readTime: string;
  image: string;
  featured?: boolean;
  sections: BlogSection[];
}

export const BLOG_CATEGORIES = [
  "Todos os Artigos",
  "Reabilitação",
  "Doenças do Ombro",
  "Conduta Médica",
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "reabilitacao-pos-operatoria-do-ombro",
    title: "Reabilitação do Ombro: A Importância da Fisioterapia Pós-Operatória",
    excerpt:
      "O ombro possui a maior liberdade de movimento do corpo humano, mas está sujeito à rigidez rápida após cirurgias. Entenda o protocolo integrado com exercícios iniciais.",
    category: "Reabilitação",
    dateISO: "2023-12-06",
    dateDisplay: "6 de dezembro de 2023",
    readTime: "6 min",
    image: "/images/blog/artigo-1.jpg",
    featured: true,
    sections: [
      {
        heading: "Equilíbrio entre mobilidade e estabilidade",
        paragraphs: [
          "Uma das principais orientações do cirurgião ortopedista para um paciente que passa por uma cirurgia no ombro é a fisioterapia. O ombro é uma estrutura capaz de realizar movimentos de mais de 180 graus em alguns planos, graças à coordenação das várias articulações que o compõem, possuindo a maior amplitude de movimento do corpo humano.",
          "Por outro lado, essa mesma articulação está sujeita à rápida instalação de rigidez e atrofia muscular no período pós-operatório. Trata-se de um complexo articular que precisa equilibrar constantemente duas forças aparentemente opostas: mobilidade e estabilidade.",
        ],
      },
      {
        heading: "Prevenção da capsulite adesiva e trabalho integrado",
        paragraphs: [
          "Com o objetivo de prevenir a instalação de uma capsulite adesiva (ombro congelado) — que pode ocorrer poucas semanas após a cirurgia — e promover uma recuperação mais segura, adotamos um programa que conta desde o início com a participação efetiva do fisioterapeuta.",
          "As informações compartilhadas pelo médico sobre o ato cirúrgico e o retorno contínuo do fisioterapeuta sobre a evolução do paciente contribuem diretamente para o sucesso do tratamento.",
        ],
      },
      {
        heading: "Pêndulo Circular (Exercícios de Codman)",
        paragraphs: [
          "Incline-se para a frente cerca de 90° na cintura, apoiando a mão do lado saudável sobre uma mesa firme. Balance suavemente o corpo em padrão circular para mover o braço operado no sentido horário 10 vezes e depois no sentido anti-horário 10 vezes.",
          "Mantenha o braço totalmente relaxado durante o exercício — o movimento deve nascer do tronco e ocorrer de forma pendular na articulação do ombro, formando círculos de 30 a 60 cm, em 3 sessões diárias (sempre conforme liberação médica).",
        ],
      },
      {
        heading: "Elevação assistida, rotação interna e caminhada na parede",
        paragraphs: [
          "Na elevação anterior assistida (deitado ou sentado), entrelace as mãos e eleve os braços juntos acima da cabeça mantendo os cotovelos estendidos por 10 a 20 segundos, progredindo gradualmente tendo a dor como limite.",
          "Na rotação interna assistida, utilize a outra mão ou uma toalha para levar suavemente a mão do lado operado atrás das costas. Já no exercício de caminhada na parede (ativo, em fases mais avançadas), deslize os dedos pela parede até onde for confortável, mantendo de 10 a 20 segundos.",
        ],
      },
    ],
  },
  {
    slug: "tendinite-calcaria-do-ombro",
    title: "Tendinite Calcária do Ombro: Causas, Fases e Tratamentos",
    excerpt:
      "Caracterizada pelo depósito de sais de cálcio nos tendões do manguito rotador, pode variar de quadros assintomáticos a dores agudas intensas.",
    category: "Doenças do Ombro",
    dateISO: "2023-12-05",
    dateDisplay: "5 de dezembro de 2023",
    readTime: "5 min",
    image: "/images/blog/artigo-2.jpg",
    sections: [
      {
        heading: "O que é a tendinite calcária",
        paragraphs: [
          "A tendinite calcária no ombro é caracterizada pelo depósito de sais de cálcio (hidroxiapatita) nos tendões do manguito rotador, sendo o tendão supraespinal o mais frequentemente acometido. É mais comum em mulheres entre 30 e 50 anos e, em cerca de 35% a 45% dos casos, o paciente não sente nenhum sintoma.",
          "Existe uma predisposição individual para o desenvolvimento desses depósitos, associada a uma alteração vascular e química local no interior do tendão.",
        ],
      },
      {
        heading: "Fase aguda vs. fase crônica",
        paragraphs: [
          "Os sintomas variam conforme a fase da calcificação. Na fase aguda (reabsorção), o paciente pode apresentar dor forte, de localização difusa, frequentemente irradiada para a região lateral do braço (inserção do deltoide), com limitação dos movimentos pela dor.",
          "Já na fase crônica, os sinais costumam lembrar os da Síndrome do Impacto do Ombro, com incômodo ao elevar o braço ou deitar sobre o lado afetado.",
        ],
      },
      {
        heading: "Diagnóstico e opções de tratamento",
        paragraphs: [
          "O diagnóstico inicial é feito com radiografia (Raio-X), enquanto a ressonância magnética ajuda a descartar rupturas associadas e avaliar a relação exata do cálcio com a espessura do tendão.",
          "O tratamento depende da clínica: na maioria dos casos envolve analgésicos, crioterapia, repouso relativo e fisioterapia. Na fase aguda de reabsorção, a aspiração guiada do depósito pode trazer alívio rápido. A cirurgia por artroscopia fica reservada para casos crônicos refratários.",
        ],
      },
    ],
  },
  {
    slug: "sindrome-do-impacto-e-bursite",
    title: "Síndrome do Impacto do Ombro e Bursite Subacromial",
    excerpt:
      "Entenda por que ocorre a compressão dos tendões do manguito rotador sob o acrômio, seus sintomas noturnos típicos e como tratar sem cirurgia.",
    category: "Doenças do Ombro",
    dateISO: "2023-12-04",
    dateDisplay: "4 de dezembro de 2023",
    readTime: "5 min",
    image: "/images/blog/artigo-3.jpg",
    sections: [
      {
        heading: "O que é e como ocorre a síndrome do impacto",
        paragraphs: [
          "Termo descrito pelo Dr. Charles Neer na década de 1970, a síndrome do impacto designa o conjunto de alterações decorrentes do atrito entre o tubérculo maior do úmero e o acrômio, comprimindo os tendões do manguito rotador (sobretudo o supraespinal) e a bursa subacromial.",
          "Quando esse espaço subacromial está reduzido, a compressão repetitiva pode gerar inflamação da bursa (bursite), desgaste e até ruptura tendínea ao longo do tempo.",
        ],
      },
      {
        heading: "Principais causas e formatos do acrômio",
        paragraphs: [
          "A anatomia do acrômio (classificado em reto tipo I, curvo tipo II e ganchoso tipo III) influencia diretamente o espaço disponível para o deslizamento dos tendões. Além disso, atividades repetitivas com as mãos acima da cabeça aumentam o risco de sobrecarga.",
        ],
      },
      {
        heading: "Sintomas característicos e tratamento",
        paragraphs: [
          "O sintoma mais marcante é a dor no ombro que piora à noite ao deitar e durante movimentos de elevação do braço, muitas vezes irradiando para a face lateral do braço.",
          "Nas fases iniciais, o tratamento com fisioterapia direcionada, reequilíbrio escapular e correção de gestos laborais ou esportivos apresenta excelentes resultados duradouros. Infiltrações ou artroscopia são consideradas apenas em estágios avançados ou refratários.",
        ],
      },
    ],
  },
  {
    slug: "artrose-acromio-clavicular",
    title: "Artrose Acrômio-Clavicular: Dor na Ponta da Clavícula",
    excerpt:
      "O desgaste na articulação entre a clavícula e o acrômio é causa frequente de dor localizada ao realizar esforços ou dormir sobre o ombro.",
    category: "Doenças do Ombro",
    dateISO: "2023-12-03",
    dateDisplay: "3 de dezembro de 2023",
    readTime: "4 min",
    image: "/images/blog/artigo-4.jpg",
    sections: [
      {
        heading: "O que é a artrose acrômio-clavicular",
        paragraphs: [
          "A artrose acrômio-clavicular é um processo degenerativo (desgaste da cartilagem) na articulação situada na ponta externa da clavícula, justamente onde ela se encontra com o acrômio.",
        ],
      },
      {
        heading: "Causas e sintomas típicos",
        paragraphs: [
          "Pode decorrer do envelhecimento natural, de sobrecargas esportivas intensas com os membros superiores (como tênis, vôlei e musculação) ou de traumas prévios na região. Não raro, aparece associada a lesões do manguito rotador.",
          "Manifesta-se por dor bem localizada na ponta da clavícula, que piora ao cruzar o braço à frente do corpo, durante esforços e ao dormir sobre o ombro.",
        ],
      },
      {
        heading: "Tratamento clínico e artroscópico",
        paragraphs: [
          "O manejo inicial é quase sempre clínico, combinando ajustes de carga, medicação, fisioterapia e, quando indicado, infiltrações articulares.",
          "Nos casos em que a dor permanece limitante apesar do tratamento conservador bem conduzido, a ressecção artroscópica minimamente invasiva da extremidade distal da clavícula oferece alívio consistente e rápida recuperação.",
        ],
      },
    ],
  },
  {
    slug: "capsulite-adesiva-ombro-congelado",
    title: "Capsulite Adesiva (Ombro Congelado): As 3 Fases da Doença",
    excerpt:
      "Dor intensa seguida de rigidez progressiva do ombro. Conheça as fases de inflamação, congelamento e descongelamento e os fatores de risco.",
    category: "Doenças do Ombro",
    dateISO: "2023-12-02",
    dateDisplay: "2 de dezembro de 2023",
    readTime: "5 min",
    image: "/images/blog/artigo-5.jpg",
    sections: [
      {
        heading: "As três fases do ombro congelado",
        paragraphs: [
          "A capsulite adesiva é uma inflamação da cápsula articular do ombro que evolui em três etapas: inflamação (dor intensa, inclusive noturna), congelamento (espessamento da cápsula com perda acentuada dos movimentos) e descongelamento (recuperação gradual da elasticidade e mobilidade).",
          "Atividades simples como abotoar roupas, alcançar prateleiras ou pegar a carteira no bolso de trás tornam-se difíceis durante a fase de rigidez.",
        ],
      },
      {
        heading: "Fatores associados e diagnóstico",
        paragraphs: [
          "Embora muitos casos surjam sem causa aparente, pacientes com diabetes apresentam risco até 4 vezes maior de desenvolver capsulite adesiva. Alterações da tireoide, imobilizações prolongadas e traumas prévios também estão relacionados.",
          "O diagnóstico é fundamentalmente clínico, por meio de história detalhada e exame físico específico, utilizando radiografias e ressonância magnética para descartar outras lesões.",
        ],
      },
    ],
  },
  {
    slug: "quando-operar-e-quando-nao-operar",
    title: "Quando Operar — e Quando Não Operar — uma Lesão do Ombro",
    excerpt:
      "Nem toda alteração vista na ressonância magnética exige centro cirúrgico. Entenda como a conduta individualizada evita procedimentos desnecessários.",
    category: "Conduta Médica",
    dateISO: "2023-12-01",
    dateDisplay: "1 de dezembro de 2023",
    readTime: "4 min",
    image: "/images/blog/artigo-6.jpg",
    sections: [
      {
        heading: "Tratando o paciente, não apenas o exame",
        paragraphs: [
          "Com o avanço da ressonância magnética, tornou-se comum que pacientes cheguem ao consultório preocupados com termos técnicos descritos no laudo. Porém, alterações tendíneas podem estar presentes mesmo em pessoas sem dor ou com excelente potencial de recuperação sem cirurgia.",
          "Por isso, a decisão terapêutica começa pela escuta da história clínica, avaliação da rotina, demanda esportiva e exame físico detalhado.",
        ],
      },
      {
        heading: "Critério médico e precisão técnica",
        paragraphs: [
          "Saber quando operar, como operar e, principalmente, quando não operar faz parte da verdadeira excelência médica. Sempre que o tratamento conservador e a reabilitação oferecem segurança e eficácia, eles são priorizados.",
          "Quando a cirurgia é realmente necessária, o domínio de técnicas minimamente invasivas (artroscopia) e reconstrutivas permite restaurar a função com precisão e previsibilidade.",
        ],
      },
    ],
  },
];
