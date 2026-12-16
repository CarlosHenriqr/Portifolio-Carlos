export type Language = "en" | "pt";

type ProjectCopy = { name: string; type: string; context: string; decision: string };
type JourneyCopy = { period: string; company: string; role: string; description: string };

export const journeyIds = ["essentiaGroup", "intelbras", "icamed"] as const;

export const navIds = ["sobre", "stack", "projetos", "jornada", "contato"] as const;

export const stack = [
  "Java",
  "Spring Boot",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express",
  "React",
  "Next.js",
  "PostgreSQL",
  "MySQL",
  "SQLite",
  "Firebase",
  "Docker",
  "Git / GitHub",
  "CI/CD",
  "Cloud"
];

export const projects = [
  {
    id: "taskio",
    tags: ["Full-Stack", "Authentication", "APIs", "Git"],
    href: "https://task-io-7d3.pages.dev/",
  },
  {
    id: "asset-management",
    tags: ["Full-Stack", "Security", "RBAC", "Relational Data"],
    href: undefined,
  },
  {
    id: "aura-weather",
    tags: ["Node.js", "Express", "PostgreSQL", "Prisma", "JWT"],
    href: "https://github.com/CarlosHenriqr/Aura-Weather",
  },
  {
    id: "cora-erp",
    tags: ["ERP", "Architecture", "Dashboards", "Integrations"],
    href: "https://www.techcora.com.br/",
  },
] as const satisfies readonly { id: string; tags: readonly string[]; href?: string }[];

type Fact = readonly [label: string, value: string];

export type PortfolioCopy = {
  nav: Record<(typeof navIds)[number], string>;
  navigationLabel: string;
  languageLabel: string;
  heroEyebrow: string;
  heroDescription: string;
  viewProjects: string;
  contactCta: string;
  photoAlt: string;
  facts: readonly Fact[];
  aboutTitle: string;
  aboutParagraphs: readonly [string, string];
  personalFacts: readonly Fact[];
  technologiesTitle: string;
  selectedWork: string;
  projectsTitle: string;
  projectsIntro: string;
  decision: string;
  projectCaseLabel: string;
  allRepositories: string;
  projects: Record<(typeof projects)[number]["id"], ProjectCopy>;
  journeyTitle: string;
  journey: Record<(typeof journeyIds)[number], JourneyCopy>;
  contactTitle: string;
  contactHeading: readonly [string, string];
  contactDescription: string;
  sendEmail: string;
};

export const portfolioContent = {
  en: {
    nav: {
      sobre: "About",
      stack: "Stack",
      projetos: "Projects",
      jornada: "Journey",
      contato: "Contact",
    },
    navigationLabel: "Main navigation",
    languageLabel: "Mudar idioma para português",
    heroEyebrow: "Back-end by day · Full-stack through projects",
    heroDescription:
      "Full-stack developer building internal systems, REST APIs and web solutions that turn business needs into secure, scalable products.",
    viewProjects: "View projects",
    contactCta: "Get in touch",
    photoAlt: "Carlos Henrique wearing a motorcycle helmet",
    facts: [
      ["Based", "Palhoça, SC, Brazil"],
      ["Focus", "Full-stack and REST APIs"],
      ["Now", "SVA · Intelbras"],
    ],
    aboutTitle: "About me",
    aboutParagraphs: [
      "I develop internal systems, REST APIs and web solutions focused on process optimization. My work spans Java, Spring Boot, Node.js, JavaScript, TypeScript, relational databases and service integration.",
      "I turn business requirements into functional, secure and scalable solutions. I also work with React, Firebase, Git, cloud deployment and full-stack architecture across professional and personal projects.",
    ],
    personalFacts: [
      ["Name", "Carlos Henrique Ramos"],
      ["Location", "Palhoça, SC, Brazil"],
      ["Languages", "Portuguese · English C1"],
    ],
    technologiesTitle: "Technologies",
    selectedWork: "Selected work",
    projectsTitle: "Projects",
    projectsIntro:
      "Products and platforms where I apply full-stack architecture, secure authentication, relational data modeling and service integrations.",
    decision: "Scope",
    projectCaseLabel: "Case",
    allRepositories: "View all repositories",
    journeyTitle: "Journey",
    contactTitle: "Contact",
    contactHeading: ["Have a problem to", "solve?"],
    contactDescription:
      "I am open to discussing development opportunities and projects where APIs, data and thoughtful implementation can make a difference.",
    sendEmail: "Send email",
    projects: {
      taskio: {
        name: "Taskio",
        type: "Freelance Platform for Tech Professionals",
        context:
          "A freelance platform that connects technology professionals and clients through smart matching based on each professional's stack and technical skills.",
        decision:
          "Full-stack architecture, authentication, data persistence, reusable components, API integration and Git-based version control.",
      },
      "asset-management": {
        name: "Asset Management System",
        type: "Internal Web Platform",
        context:
          "A full-stack platform for managing company assets with a structured, optimized relational data model.",
        decision:
          "Secure authentication, encryption and role-based access control protect data and operations.",
      },
      "aura-weather": {
        name: "Aura Weather",
        type: "REST API",
        context:
          "Centralizing weather data, favorite cities and alerts in an API consumed by a dashboard.",
        decision:
          "OpenWeatherMap integration, external response processing and structured endpoints for accurate, current weather data.",
      },
      "cora-erp": {
        name: "CORA ERP",
        type: "ERP · In development",
        context:
          "A modular ERP planned for Brazilian small and medium-sized businesses, covering sales, finance and inventory.",
        decision:
          "Fiscal integrations, dashboards and configurable workflows are organized as independent product modules.",
      },
    },
    journey: {
      essentiaGroup: {
        period: "Set 2026 — Present",
        company: "Essentia Group",
        role: "Junior Back-End Development · Digital",
        description:
          "I support and enhance B2B and B2C e-commerce platforms, helping maintain system stability and drive continuous improvement.",
      },
      intelbras: {
        period: "Mar 2025 — July 2026",
        company: "Intelbras",
        role: "Back-End Development Intern · SVA",
        description:
          "Internal applications, SQL-based data flows and corporate integrations. Led the concept and planning of FLASCAL, an Innovation and Knowledge Management Hub.",
      },
      icamed: {
        period: "Jan — Dec 2024",
        company: "ICAMED Clinic",
        role: "IT Technical Support Intern",
        description:
          "Technical support for healthcare clinics, diagnosing software, hardware, operating system and connectivity issues.",
      },
    },
  },
  pt: {
    nav: {
      sobre: "Sobre",
      stack: "Stack",
      projetos: "Projetos",
      jornada: "Jornada",
      contato: "Contato",
    },
    navigationLabel: "Navegação principal",
    languageLabel: "Switch language to English",
    heroEyebrow: "Back-end no dia a dia · Full-stack nos projetos",
    heroDescription:
      "Desenvolvedor full-stack que constrói sistemas internos, APIs REST e soluções web, transformando necessidades de negócio em produtos seguros e escaláveis.",
    viewProjects: "Ver projetos",
    contactCta: "Entrar em contato",
    photoAlt: "Carlos Henrique usando capacete de motociclista",
    facts: [
      ["Base", "Palhoça, SC, Brasil"],
      ["Foco", "Full-stack e APIs REST"],
      ["Agora", "SVA · Intelbras"],
    ],
    aboutTitle: "Sobre mim",
    aboutParagraphs: [
      "Desenvolvo sistemas internos, APIs REST e soluções web voltadas à otimização de processos. Minha atuação envolve Java, Spring Boot, Node.js, JavaScript, TypeScript, bancos relacionais e integração de serviços.",
      "Transformo necessidades de negócio em soluções funcionais, seguras e escaláveis. Também trabalho com React, Firebase, Git, implantação em nuvem e arquitetura full-stack em projetos profissionais e pessoais.",
    ],
    personalFacts: [
      ["Nome", "Carlos Henrique Ramos"],
      ["Local", "Palhoça, SC, Brasil"],
      ["Idiomas", "Português · Inglês C1"],
    ],
    technologiesTitle: "Tecnologias",
    selectedWork: "Trabalho selecionado",
    projectsTitle: "Projetos",
    projectsIntro:
      "Produtos e plataformas em que aplico arquitetura full-stack, autenticação segura, modelagem relacional e integração de serviços.",
    decision: "Escopo",
    projectCaseLabel: "Caso",
    allRepositories: "Ver todos os repositórios",
    journeyTitle: "Jornada",
    contactTitle: "Contato",
    contactHeading: ["Tem um problema para", "resolver?"],
    contactDescription:
      "Estou aberto a conversar sobre oportunidades de desenvolvimento e projetos em que APIs, dados e uma implementação cuidadosa façam diferença.",
    sendEmail: "Enviar e-mail",
    projects: {
      taskio: {
        name: "Taskio",
        type: "Plataforma Freelancer para Profissionais de Tecnologia",
        context:
          "Uma plataforma freelancer voltada a profissionais da área de tecnologia, conectando talentos e clientes por meio de matching inteligente baseado em currículo, stack e habilidades técnicas.",
        decision:
          "Arquitetura full-stack, autenticação, persistência, componentes reutilizáveis, integração de APIs e versionamento com Git.",
      },
      "asset-management": {
        name: "Sistema de Gestão de Ativos",
        type: "Plataforma Web Interna",
        context:
          "Uma plataforma full-stack para gestão de ativos com arquitetura relacional de dados estruturada e otimizada.",
        decision:
          "Autenticação segura, criptografia e controle de acesso por perfil protegem dados e operações.",
      },
      "aura-weather": {
        name: "Aura Weather",
        type: "API REST",
        context:
          "Centralizar dados climáticos, cidades favoritas e alertas em uma API consumida por um dashboard.",
        decision:
          "Integração OpenWeatherMap, processamento de respostas externas e endpoints estruturados para dados meteorológicos precisos e atuais.",
      },
      "cora-erp": {
        name: "CORA ERP",
        type: "ERP · Em desenvolvimento",
        context:
          "Um ERP modular planejado para pequenas e médias empresas brasileiras, abrangendo vendas, finanças e estoque.",
        decision:
          "Integrações fiscais, dashboards e fluxos configuráveis são organizados como módulos independentes do produto.",
      },
    },
    journey: {
      essentiaGroup: {
        period: "Set 2026 — Atual",
        company: "Essentia Group",
        role: "Desenvolvedor Back-End Júnior · Digital",
        description:
          "Atuo na sustentação e evolução de plataformas de e-commerce B2B e B2C, contribuindo para a estabilidade e melhoria contínua dos projetos.",
      },
      intelbras: {
        period: "Mar 2025 — Atual",
        company: "Intelbras",
        role: "Estagiário de Desenvolvimento Back-End · SVA",
        description:
          "Aplicações internas, fluxos de dados em SQL e integrações corporativas. Liderança na concepção e no planejamento do FLASCAL, Hub de Inovação e Gestão do Conhecimento.",
      },
      icamed: {
        period: "Jan — Dez 2024",
        company: "Clínica ICAMED",
        role: "Estagiário de Suporte Técnico em TI",
        description:
          "Suporte técnico em clínicas de saúde, diagnosticando problemas de software, hardware, sistemas operacionais e conectividade.",
      },
    },
  },
} satisfies Record<Language, PortfolioCopy>;

export const contactLinks = {
  email: "mailto:carloshenriqueramos41@gmail.com",
  github: "https://github.com/CarlosHenriqr",
  linkedin: "https://www.linkedin.com/in/carlos-henrique-ramosdev/",
} as const;
