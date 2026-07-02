// Translation dictionary — PT-BR / EN
const TRANSLATIONS = {
  pt: {
    boot: { loading: "CARREGANDO PORTFÓLIO...", press: "PRESSIONE START" },
    nav: {
      home: "HOME", about: "SOBRE", skills: "SKILLS", projects: "PROJETOS",
      experience: "XP", education: "EDUCAÇÃO", contact: "CONTATO"
    },
    hero: {
      eyebrow: "// NOVO JOGO",
      desc: "Estudante de Desenvolvimento de Software focado em arquitetura de soluções e automação de processos. Traduzo necessidades operacionais em sistemas eficientes e escaláveis.",
      btnProjects: "VER PROJETOS",
      btnContact: "INSERT COIN (CONTATO)",
      class: "CLASSE",
      classValue: "FULL-STACK DEV",
      location: "LOCAL"
    },
    typewriter: [
      "DESENVOLVEDOR FULL-STACK",
      "ANGULAR // NODE.JS // SQL",
      "ARQUITETO DE SOLUÇÕES",
      "SEMPRE APRENDENDO..."
    ],
    about: {
      title: "SOBRE MIM",
      text: "Estudante de Desenvolvimento de Software e Análise de Sistemas focado em arquitetura de soluções e automação de processos. Combinando bases técnicas com conhecimentos em Administração, trabalho na tradução de necessidades operacionais em sistemas eficientes e escaláveis. Procuro aplicar minha visão sistêmica para construir software que resolva problemas e gere valor real de negócio."
    },
    skills: {
      title: "INVENTÁRIO / SKILLS",
      frontend: "FRONT-END",
      backend: "BACK-END",
      cloud: "CLOUD & INFRA",
      db: "BANCO DE DADOS",
      methods: "METODOLOGIAS",
      arch: "Arquitetura de Software",
      soft: "SOFT SKILLS",
      problemSolving: "Resolução de Problemas",
      english: "Inglês Avançado"
    },
    projects: {
      title: "PROJETOS EM DESTAQUE",
      viewRepo: "VER NO GITHUB ▸",
      repoUnavailable: "REPO INDISPONÍVEL",
      card1: { kicker: "CLOUD ERP", desc: "Sistema de gestão empresarial na nuvem com dashboards dinâmicos para controle de inventário e resolução em tempo real de atritos operacionais. Porte mobile com Ionic e Android Studio para experiência multiplataforma." },
      card2: { kicker: "Saas Precificação", name: "LeapWise", desc: "O LeapWise é uma ferramenta de precificação para clínicas veterinárias. Ela ajuda o dono da clínica ou hospital a descobrir o preço justo para cobrar pelos serviços e produtos, levando em conta todos os custos (insumos, custos fixos, custos variáveis, margem de lucro desejada)." },
      card3: { kicker: "SISTEMA DE VENDAS", name: "Software de Vendas IMMB", desc: "Desenvolvido de ponta a ponta um sistema de venda local com arquitetura de banco de dados e painéis de controle próprios, aumentando a visibilidade financeira e o controle operacional da instituição." }
    },
    experience: {
      title: "QUEST LOG / EXPERIÊNCIA",
      present: "PRESENTE",
       job1: { title: "Engenheiro de Software", desc: "Trabalhei em conjunto com um amigo no desenvolvimento de um sistema de precificação para hospitais e clinicas veterinárias."},

      job2: { title: "Desenvolvedor Full-Stack", desc: "Projetei e desenvolvi o Software de Vendas IMMB de ponta a ponta utilizando Node.js, Angular, PostgreSQL e Tailwind CSS. Implementei a arquitetura da base de dados e dashboards, aumentando a visibilidade financeira e o controle operacional da instituição." },

      job3: { title: "Auxiliar de Produção", desc: "Trabalhei em ambiente corporativo de alta precisão. Desenvolvi forte disciplina operacional, cumprimento rigoroso de metas e foco na qualidade e conformidade dos processos." }
    },
    education: {
      title: "EDUCAÇÃO",
      inProgress: "EM CURSO",
      completed: "CONCLUÍDO",
      facens: "Foco em fundamentos de engenharia de software, arquitetura e desenvolvimento estruturado.",
      rocketseatTitle: "Bootcamp Full-Stack",
      rocketseat: "Especialização prática na construção de aplicações do zero à implementação no ecossistema web moderno.",
      przTitle: "Técnico em Administração",
      prz: "Base sólida em processos de negócio, fluxos operacionais e gestão corporativa.",
      ccbeuTitle: "Curso de Inglês",
      ccbeu: "Foco em conversação e compreensão de texto, estabelecendo a base para o domínio técnico avançado do idioma."
    },
    contact: {
      title: "CONTINUE? / CONTATO",
      lead: "Vamos conversar sobre o próximo projeto. Escolha uma opção abaixo:"
    },
    footer: {
      text: "Feito com café e muitos pixels por Luan Makoto",
      hint: "Pressione ESC a qualquer momento para nada acontecer. 8-bit forever."
    }
  },

  en: {
    boot: { loading: "LOADING PORTFOLIO...", press: "PRESS START" },
    nav: {
      home: "HOME", about: "ABOUT", skills: "SKILLS", projects: "PROJECTS",
      experience: "XP", education: "EDUCATION", contact: "CONTACT"
    },
    hero: {
      eyebrow: "// NEW GAME",
      desc: "Software Development student focused on solution architecture and process automation. I translate operational needs into efficient, scalable systems.",
      btnProjects: "VIEW PROJECTS",
      btnContact: "INSERT COIN (CONTACT)",
      class: "CLASS",
      classValue: "FULL-STACK DEV",
      location: "LOCATION"
    },
    typewriter: [
      "FULL-STACK DEVELOPER",
      "ANGULAR // NODE.JS // SQL",
      "SOLUTIONS ARCHITECT",
      "ALWAYS LEARNING..."
    ],
    about: {
      title: "ABOUT ME",
      text: "Software Development and Systems Analysis student focused on solution architecture and process automation. Combining technical foundations with a background in Business Administration, I work on translating operational needs into efficient, scalable systems. I aim to apply my systemic view to build software that resolves bottlenecks and generates real business value."
    },
    skills: {
      title: "INVENTORY / SKILLS",
      frontend: "FRONT-END",
      backend: "BACK-END",
      cloud: "CLOUD & INFRA",
      db: "DATABASES",
      methods: "METHODOLOGIES",
      arch: "Software Architecture",
      soft: "SOFT SKILLS",
      problemSolving: "Problem Solving",
      english: "Advanced English"
    },
    projects: {
      title: "FEATURED PROJECTS",
      viewRepo: "VIEW ON GITHUB ▸",
      repoUnavailable: "REPO UNAVAILABLE",
      card1: { kicker: "CLOUD ERP", desc: "Cloud-based business management system with dynamic dashboards for inventory control and real-time resolution of operational bottlenecks. Ported to mobile with Ionic and Android Studio for a cross-platform experience." },
      card2: { kicker: "Pricing SaaS", name: "LeapWise", desc: "LeapWise is a pricing tool for veterinary clinics. It helps clinic or hospital owners find the fair price to charge for their services and products, taking into account all costs (supplies, fixed costs, variable costs, desired profit margin)." },
      card3: { kicker: "SALES SYSTEM", name: "IMMB Sales Software", desc: "Built end-to-end as a local sales system with a custom database architecture and control panels, increasing financial visibility and operational control for the institution." }
    },
    experience: {
      title: "QUEST LOG / EXPERIENCE",
      present: "PRESENT",
      job1: { title: "Software Engineer", desc: "Worked together with a friend on the development of a pricing system for hospitals and veterinary clinics." },
      job2: { title: "Full-Stack Developer", desc: "Designed and built the IMMB Sales Software end-to-end using Node.js, Angular, PostgreSQL and Tailwind CSS. Implemented the database architecture and dashboards, increasing financial visibility and operational control for the institution." },
      job3: { title: "Production Assistant", desc: "Worked in a high-precision corporate environment. Developed strong operational discipline, rigorous compliance with targets, and a focus on process quality and conformity." }
    },
    education: {
      title: "EDUCATION",
      inProgress: "IN PROGRESS",
      completed: "COMPLETED",
      facens: "Focus on software engineering fundamentals, architecture and structured development.",
      rocketseatTitle: "Full-Stack Bootcamp",
      rocketseat: "Hands-on specialization building applications from scratch to deployment in the modern web ecosystem.",
      przTitle: "Business Administration Technician",
      prz: "Solid foundation in business processes, operational workflows and corporate management.",
      ccbeuTitle: "English Course",
      ccbeu: "Focus on conversation and reading comprehension, building the foundation for advanced technical fluency."
    },
    contact: {
      title: "CONTINUE? / CONTACT",
      lead: "Let's talk about the next project. Pick an option below:"
    },
    footer: {
      text: "Made with coffee and lots of pixels by Luan Makoto",
      hint: "Press ESC at any time for nothing to happen. 8-bit forever."
    }
  }
};

function t(lang, key){
  return key.split('.').reduce((obj, part) => (obj ? obj[part] : undefined), TRANSLATIONS[lang]);
}
