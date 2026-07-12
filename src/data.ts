import { Service, ReikiLevel, Testimonial, Benefit, Differentiator } from "./types";

export const WHATSAPP_NUMBER = "5555997028768"; // (55) 9702-8768 format corrected to international
export const INSTAGRAM_URL = "https://www.instagram.com/crisluzeamor/";
export const LOCATION_ADDRESS = "Santa Maria, Rua Rio Grande do Norte, Bairro Pinheiro Machado, RS";
export const PROFESSIONAL_NAME = "Cris Pires";

export const getWhatsAppUrl = (text: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
};

export const differentiatorsList: Differentiator[] = [
  {
    id: "diff-1",
    title: "Atendimento Humanizado",
    description: "Cada sessão é adaptada especificamente ao seu momento emocional e energético.",
    iconName: "Heart",
  },
  {
    id: "diff-2",
    title: "Ambiente Acolhedor",
    description: "Espaço planejado com cromoterapia, aroma e purificação energética constante.",
    iconName: "Compass",
  },
  {
    id: "diff-3",
    title: "Terapias Integrativas",
    description: "União harmônica de técnicas comprovadas para corpo, mente e essência espiritual.",
    iconName: "Sparkles",
  },
  {
    id: "diff-4",
    title: "Foco no Equilíbrio",
    description: "Métodos dedicados a restabelecer o seu fluxo de energia vital e aliviar tensões.",
    iconName: "Activity",
  },
  {
    id: "diff-5",
    title: "Formações Certificadas",
    description: "Ensino tradicional do Reiki Usui com apostila detalhada e sintonização individual.",
    iconName: "GraduationCap",
  },
];

export const servicesList: Service[] = [
  {
    id: "reiki",
    title: "Reiki",
    categoryLabel: "Cura Energética",
    category: "Reiki",
    description: "Técnica energética que auxilia no equilíbrio dos centros de energia, promovendo relaxamento, harmonia interior, bem-estar emocional e sensação de paz.",
    duration: "60 min",
    iconName: "HandsIcon", // Custom visual or Sparkles
  },
  {
    id: "leitura-cartas",
    title: "Leitura de Cartas",
    categoryLabel: "Espiritualidade",
    category: "Cartas",
    description: "Atendimento intuitivo com cartas para orientação espiritual, clareza emocional e direcionamento em questões pessoais, afetivas, profissionais e energéticas.",
    duration: "60 min",
    iconName: "Layers",
  },
  {
    id: "consulta-espiritual",
    title: "Consulta Espiritual",
    categoryLabel: "Orientação",
    category: "Espiritual",
    description: "Momento de escuta, acolhimento e orientação espiritual para auxiliar em processos de autoconhecimento, tomada de decisões e fortalecimento interior.",
    duration: "75 min",
    iconName: "Compass",
  },
  {
    id: "limpeza-residencial",
    title: "Limpeza Energética Residencial",
    categoryLabel: "Harmonização de Ambientes",
    category: "Limpeza",
    description: "Prática voltada à harmonização energética de lares, auxiliando na renovação do ambiente, remoção de cargas densas e criação de uma atmosfera mais leve e equilibrada.",
    duration: "Atendimento sob medida",
    iconName: "Home",
  },
  {
    id: "limpeza-empresarial",
    title: "Limpeza Energética Empresarial",
    categoryLabel: "Sucesso & Fluidez",
    category: "Limpeza",
    description: "Atendimento energético para espaços comerciais e empresas, buscando promover harmonia no ambiente, fluidez, equilíbrio coletivo e melhora na energia do local.",
    duration: "Atendimento sob medida",
    iconName: "Briefcase",
  },
  {
    id: "barras-access",
    title: "Barras de Access",
    categoryLabel: "Expansão de Consciência",
    category: "Access",
    description: "Técnica terapêutica com toques suaves em pontos específicos da cabeça, auxiliando no relaxamento profundo, liberação de padrões limitantes e expansão de consciência.",
    duration: "60 min",
    iconName: "BrainCircuit",
  },
  {
    id: "massagem-terapeutica",
    title: "Massagem Terapêutica",
    categoryLabel: "Físico & Muscular",
    category: "Massagem",
    description: "Massagem voltada ao relaxamento muscular, alívio de tensões, equilíbrio corporal e sensação de bem-estar físico e emocional.",
    duration: "60 min",
    iconName: "Activity",
  },
  {
    id: "massagem-modeladora",
    title: "Massagem Modeladora",
    categoryLabel: "Estética & Bem-Estar",
    category: "Massagem",
    description: "Técnica manual com movimentos firmes e ritmados, auxiliando na modelagem corporal, ativação da circulação e melhora da aparência da pele.",
    duration: "50 min",
    iconName: "Sparkles",
  },
  {
    id: "massagem-relaxante",
    title: "Massagem Relaxante",
    categoryLabel: "Relaxamento Corporal",
    category: "Massagem",
    description: "Experiência terapêutica de relaxamento profundo, ideal para aliviar estresse, reduzir tensões e proporcionar leveza ao corpo e à mente.",
    duration: "60 min",
    iconName: "Smile",
  },
];

export const reikiLevelsList: ReikiLevel[] = [
  {
    id: "nivel-1",
    level: "Nível 1",
    title: "Shoden - Iniciação aos fundamentos do Reiki e autocura",
    tagline: "O despertar do curador interior",
    description: "O nível do despertar da energia cósmica em nós. Perfeito para iniciantes, o nível Shoden é o primeiro passo para aprender a canalizar a energia vital universal. É focado integralmente na autocura, no equilíbrio dos próprios chakras e na percepção sutil das vibrações. Você aprenderá os rituais práticos de autoaplicação diária e como levar alívio, paz e harmonia para seus familiares, plantas e animais de estimação.",
    duration: "1 dia de imersão (Presencial / Online)",
    syllabus: [
      "História e origem do Reiki Tradicional Usui",
      "Os 5 princípios do Reiki (Gokai) para o dia a dia",
      "Conceito e ciência da energia vital universal",
      "Chakras e campo eletromagnético humano",
      "Prática detalhada de autoaplicação de Reiki",
      "Como aplicar em familiares, plantas e animais de estimação",
      "Preparação, centramento e proteção energética do praticante",
      "Sintonização/Iniciação sagrada no Nível 1",
      "Material didático completo e certificado profissional",
    ],
  },
  {
    id: "nivel-2",
    level: "Nível 2",
    title: "Okuden - Aprofundamento e símbolos sagrados",
    tagline: "Transpondo as barreiras de tempo e espaço",
    description: "O nível do aprofundamento mental e emocional. Sob a regência do nível Okuden, o fluxo energético é amplificado consideravelmente com a revelação dos primeiros símbolos sagrados do Reiki Tradicional Usui. O praticante ganha a extraordinária capacidade de enviar Reiki à distância, transcendendo distâncias físicas ou temporais (passado e futuro), propiciando a harmonização de traumas de infância, equilíbrio de ansiedades crônicas e blindagem energética pessoal.",
    duration: "1 dia de imersão (Presencial / Online)",
    syllabus: [
      "Revisão e compartilhamento de experiências do Nível 1",
      "Aprofundamento da percepção e sintonização energética",
      "Os 3 Símbolos Sagrados do Reiki e suas aplicações práticas",
      "Método e preparação para aplicação em consultório ou em terceiros",
      "Envio de Reiki à distância (Técnica do Caderno, Foto e Boneco)",
      "Tratamento de traumas e processos emocionais profundos",
      "Blindagem e harmonização de ambientes residenciais e comerciais",
      "Bases éticas para terapeuta Reikiano iniciante",
      "Sintonização sagrada no Nível 2",
      "Material e certificado de Reiki Nível 2",
    ],
  },
  {
    id: "nivel-3a",
    level: "Nível 3",
    title: "Shinpiden - Mestria pessoal e símbolos avançados",
    tagline: "Cura coletiva e expansão da consciência",
    description: "O nível de maestria pessoal e espiritualidade ativa. No Shinpiden, você recebe o símbolo do Mestre (Símbolo 4) e passa por uma grande expansão no seu potencial curativo. É um nível voltado à cura coletiva e planetária, técnicas refinadas de cirurgia energética psicossomática para remover bloqueios crônicos profundos e harmonização quântica de grandes grupos. Uma verdadeira ponte para quem busca a ascensão espiritual de sua consciência energética.",
    duration: "1 ou 2 dias de imersão",
    syllabus: [
      "O Símbolo Sagrado do Mestre (Símbolo 4)",
      "Expansão integral da consciência energética e quântica",
      "Técnicas avançadas de sintonização com a intuição e alta vibração",
      "Cura planetária e envio de Reiki para grupos e causas coletivas",
      "Técnicas de cirurgia energética psíquica e desprogramação",
      "Meditações guiadas de alta frequência com mandalas de cristais",
      "O caminho de responsabilidade do mestre de si mesmo",
      "Iniciação sagrada do Nível 3A",
      "Apostila ampliada e certificado oficial",
    ],
  },
  {
    id: "nivel-3b",
    level: "Mestrado",
    title: "Mestre Reiki - Formação completa para ensinar Reiki",
    tagline: "O sagrado sacerdócio de ensinar e iniciar",
    description: "A formação definitiva para o mestre formador de novos agentes de harmonia. Este sacerdócio do Reiki é projetado exclusivamente para os reikianos que sentem o chamado sincero de ensinar e sintonizar outras pessoas. Você aprenderá detalhadamente os rituais sagrados de iniciação para todos os níveis, as nuances éticas e pedagógicas do ensino do Reiki, como ministrar aulas présenciais ou online e como guiar novos terapeutas no caminho da luz espiritual.",
    duration: "2 dias de curso intensivo",
    syllabus: [
      "Preparação integral para se tornar Mestre Habilitado em Reiki",
      "A ciência teórica e ritualística das iniciações sagradas",
      "Como estruturar e planejar turmas e formações de todos os níveis",
      "A didática espiritual e ética do instrutor Mestre Reikiano",
      "Simulações práticas de rituais de sintonização de alunos",
      "Gestão de energia e neutralidade meditativa de ensino",
      "Práticas avançadas com a mandala de sintonização cósmica",
      "Iniciação sagrada de Mestre (Nível 3B)",
      "Acesso aos slides de apoio, documentos e certificado profissional de Mestre",
    ],
  },
];

export const benefitsList: Benefit[] = [
  {
    id: "ben-1",
    title: "Relaxamento Profundo",
    description: "Auxilia na redução das ondas de agitação física e promove um profundo relaxamento das tensões musculares do dia a dia.",
    iconName: "Moon",
  },
  {
    id: "ben-2",
    title: "Equilíbrio Emocional",
    description: "Contribui para amenizar episódios de flutuações de humor, trazendo estabilidade e resiliência pessoal diante de desafios.",
    iconName: "HeartHandshake",
  },
  {
    id: "ben-3",
    title: "Clareza Mental",
    description: "Auxilia no alívio do fluxo acelerado de pensamentos, favorecendo tomadas de decisão focadas e centradas.",
    iconName: "Eye",
  },
  {
    id: "ben-4",
    title: "Harmonização Energética",
    description: "Nutre e desobstrui o fluxo energético dos chakras, restaurando a sensação natural de vigor e vitalidade celular.",
    iconName: "Sun",
  },
  {
    id: "ben-5",
    title: "Espaço para Autoconhecimento",
    description: "Proporciona uma jornada segura para se conectar com sua essência genuína e reconhecer sua própria força interna.",
    iconName: "Compass",
  },
  {
    id: "ben-6",
    title: "Paz e Leveza Interior",
    description: "Proporciona uma envolvente e duradoura sensação de contentamento, serenidade e tranquilidade existencial.",
    iconName: "Leaf",
  },
  {
    id: "ben-7",
    title: "Redução do Estresse",
    description: "Funciona como um refúgio acolhedor que ajuda a reduzir o cansaço mental sistemático gerada pelas rotinas urbanas.",
    iconName: "ShieldCheck",
  },
  {
    id: "ben-8",
    title: "Reconexão Espiritual",
    description: "Facilita o alinhamento íntimo com seu propósito de alma e com a sabedoria da sabedoria universal superior.",
    iconName: "FlowerOfLife", // represented elegantly
  },
];

export const testimonialsList: Testimonial[] = [
  {
    id: "test-1",
    name: "Mariana Souza",
    role: "Cliente de Reiki & Massagem",
    content: "Minha sessão de Reiki com a Cris foi uma experiência transformadora. Desde o primeiro instante em que entrei, me senti profundamente acolhida, respeitada e em plena paz. Saí me sentindo leve como há anos não sentia, com a mente serena e uma clareza revigorante.",
    rating: 5,
    initials: "MS",
  },
  {
    id: "test-2",
    name: "Juliana Mendes",
    role: "Empresária e Cliente de Limpeza Energética",
    content: "O atendimento de Limpeza Energética trouxe uma leveza instantânea tanto para minha casa quanto para minha energia pessoal. A atmosfera do lar mudou por completo: as plantas reviveram, o sono da minha família melhorou e sinto que a prosperidade voltou a fluir livremente.",
    rating: 5,
    initials: "JM",
  },
  {
    id: "test-3",
    name: "Ricardo Fonseca",
    role: "Aluno da Formação em Reiki Usui",
    content: "Concluí todos os três níveis de formação em Reiki com a Cris Pires e posso afirmar que foi o melhor investimento que fiz na minha caminhada de autoconhecimento. A didática dela é completa, sensível, séria e muito profunda. Recomendo de olhos fechados!",
    rating: 5,
    initials: "RF",
  },
  {
    id: "test-4",
    name: "Gabriela Vasconcellos",
    role: "Cliente de Barras de Access",
    content: "As sessões de Barras de Access com a Cris abriram portas na minha mente que eu nem sabia que estavam fechadas. Consegui me libertar de padrões repetitivos e crenças limitantes sobre carreira. Sinto uma libertação indescritível e duradoura.",
    rating: 5,
    initials: "GV",
  },
];
