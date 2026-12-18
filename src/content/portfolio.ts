export type Language = "en" | "pt";

type ProjectCopy = { name: string; type: string; context: string; challenge: string; decision: string };
type JourneyCopy = { period: string; company: string; role: string; description: string };

export const journeyIds = ["essentiaGroup", "intelbras", "icamed"] as const;

export const navIds = ["sobre", "stack", "projetos", "jornada", "contato"] as const;

export const stack = [
  "PHP",
  "JavaScript",
  "TypeScript",
  "AI Agents",
  "Codex Skills & Plugins",
  "Claude Code",
  "Java",
  "Spring Boot",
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
    id: "cstack",
    tags: ["Codex", "Claude Code", "25 skills", "SessionStart hook", "Model routing"],
    href: undefined,
  },
  {
    id: "taskio",
    tags: [
      "Node.js",
      "TypeScript",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "JWT",
      "Zod",
      "React",
      "Vite",
      "Tailwind CSS 4",
      "TanStack Query",
      "Cloudflare Pages",
      "Render",
    ],
    href: "https://task-io-7d3.pages.dev/",
  },
  {
    id: "asset-management",
    tags: ["PHP", "MySQL", "CSRF", "CSV", "Layered architecture"],
    href: undefined,
  },
  {
    id: "aura-weather",
    tags: ["Node.js", "Express", "PostgreSQL", "Prisma", "JWT", "Zod", "OpenWeatherMap"],
    href: "https://github.com/CarlosHenriqr/Aura-Weather",
  },
  {
    id: "cora-erp",
    tags: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Multi-tenant",
      "RBAC",
      "Monorepo",
      "Docker",
      "Swagger",
    ],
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
  challenge: string;
  decision: string;
  projectCaseLabel: string;
  viewProject: string;
  previousProject: string;
  nextProject: string;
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
    heroEyebrow: "Junior developer · PHP and JavaScript/TypeScript",
    heroDescription:
      "Junior developer at Essentia Group, working with PHP and JavaScript/TypeScript. I am studying AI agents, skills and plugins, and building cstack for Codex and Claude Code.",
    viewProjects: "View projects",
    contactCta: "Get in touch",
    photoAlt: "Carlos Henrique wearing a motorcycle helmet",
    facts: [
      ["Based", "Palhoça, SC, Brazil"],
      ["Focus", "PHP · JavaScript · TypeScript"],
      ["Now", "Essentia Group · cstack"],
    ],
    aboutTitle: "About me",
    aboutParagraphs: [
      "I am a junior developer at Essentia Group, working with PHP and JavaScript/TypeScript. I contribute to the development and maintenance of e-commerce platforms.",
      "Alongside my work, I am studying AI agents, skills and plugins. cstack is my own plugin for Codex and Claude Code, and a featured project in this portfolio.",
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
      "A selection of personal and professional work, including cstack, my plugin for Codex and Claude Code.",
    challenge: "Challenge",
    decision: "Technical decision",
    projectCaseLabel: "Personal project",
    viewProject: "View project",
    previousProject: "Previous project",
    nextProject: "Next project",
    allRepositories: "View all repositories",
    journeyTitle: "Journey",
    contactTitle: "Contact",
    contactHeading: ["Have a problem to", "solve?"],
    contactDescription:
      "I am open to discussing development opportunities and projects where APIs, data and thoughtful implementation can make a difference.",
    sendEmail: "Send email",
    projects: {
      cstack: {
        name: "cstack",
        type: "Coding agent plugin · v0.15.6 · Private repository",
        context:
          "The private my-skills repository packages my coding workflow into 25 skills, installable on Codex and Claude Code. Its orchestrator routes each session to a playbook for investigation, design, implementation, review, cleanup or Jira delivery. It also includes delegated agents, role-based model configuration and invariant checks.",
        challenge:
          "After each upgrade, the SessionStart hook needs approval again. If routing is silently lost, another plugin may take over or the session may continue without cstack.",
        decision:
          "Make routing visible in the first response. Define 1.0 around a reliable install, configuration, routing, delegation and upgrade flow across both hosts, with the catalog frozen during RC.",
      },
      taskio: {
        name: "Taskio",
        type: "Freelance platform · TCC project",
        context:
          "A platform connecting freelancers and companies through job posts, applications, matching, notifications, reviews and plans. I built the front end and back end in separate repositories, with access and refresh tokens, email password recovery and avatar storage.",
        challenge:
          "Paid plans must not distort the technical evaluation used to match candidates and jobs.",
        decision:
          "Keep matchScore purely technical; apply plan boosts only to rankScore for ordering and highlighting. Add an application cooldown after cancellation or rejection.",
      },
      "asset-management": {
        name: "Asset Management System",
        type: "Asset management · Web system",
        context:
          "A PHP and MySQL system replacing loose spreadsheets with asset records, assigned owners and cost centers. Includes session login, full CRUD, search with pagination, CSV export and asset photos.",
        challenge:
          "Validate photo uploads by their real file type, enforce size limits and prevent orphaned files when an asset is deleted.",
        decision:
          "Build without a framework using Controllers, Repositories, Services and Support layers, including Router, Auth, Session and CSRF protection. Detect MIME from file contents, generate random filenames and delete photos with their asset.",
      },
      "aura-weather": {
        name: "Aura Weather",
        type: "Weather dashboard · REST API",
        context:
          "Backend API for current conditions, five-day and hourly forecasts, weather details such as sunrise and pressure, city alerts, favorites with weather for all saved cities, and account authentication. Integrated with OpenWeatherMap.",
        challenge:
          "Protect accounts and validate untrusted inputs in a public API.",
        decision:
          "Use 15-minute access tokens and seven-day refresh tokens, bcrypt, Zod, input sanitization, Helmet and rate limits on login and registration. Separate controllers, services and repositories.",
      },
      "cora-erp": {
        name: "CORA ERP",
        type: "Multi-tenant ERP · In development",
        context:
          "ERP for micro and small businesses, initially specialized for beverage shops. Implemented modules include authentication and permissions, customers, suppliers, catalog, auditable inventory, transactional POS, finance, cash register, reports, and a clinic package with scheduling and provider payouts. The project is in development and validation, including real-client pilots. Automated billing, fiscal and payment integrations, MFA and multiple branches remain in development.",
        challenge:
          "Keep each company's data isolated and prevent inventory and financial records from diverging.",
        decision:
          "Derive companyId from authenticated identity, apply action-level RBAC, change stock only through auditable movements, and complete each sale in one idempotent transaction.",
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
        period: "Mar 2025 — Jul 2026",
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
    heroEyebrow: "Desenvolvedor júnior · PHP e JavaScript/TypeScript",
    heroDescription:
      "Desenvolvedor júnior na Essentia Group, trabalhando com PHP e JavaScript/TypeScript. Estudo agentes de IA, skills e plugins, e desenvolvo o cstack para Codex e Claude Code.",
    viewProjects: "Ver projetos",
    contactCta: "Entrar em contato",
    photoAlt: "Carlos Henrique usando capacete de motociclista",
    facts: [
      ["Base", "Palhoça, SC, Brasil"],
      ["Foco", "PHP · JavaScript · TypeScript"],
      ["Agora", "Essentia Group · cstack"],
    ],
    aboutTitle: "Sobre mim",
    aboutParagraphs: [
      "Sou desenvolvedor júnior na Essentia Group, trabalhando com PHP e JavaScript/TypeScript. Contribuo para o desenvolvimento e a manutenção de plataformas de e-commerce.",
      "Paralelamente, estudo agentes de IA, skills e plugins. O cstack é meu plugin para Codex e Claude Code e um dos projetos em destaque neste portfólio.",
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
      "Uma seleção de projetos pessoais e profissionais, incluindo o cstack, meu plugin para Codex e Claude Code.",
    challenge: "Desafio",
    decision: "Decisão técnica",
    projectCaseLabel: "Projeto autoral",
    viewProject: "Ver projeto",
    previousProject: "Projeto anterior",
    nextProject: "Próximo projeto",
    allRepositories: "Ver todos os repositórios",
    journeyTitle: "Jornada",
    contactTitle: "Contato",
    contactHeading: ["Tem um problema para", "resolver?"],
    contactDescription:
      "Estou aberto a conversar sobre oportunidades de desenvolvimento e projetos em que APIs, dados e uma implementação cuidadosa façam diferença.",
    sendEmail: "Enviar e-mail",
    projects: {
      cstack: {
        name: "cstack",
        type: "Plugin de agente de código · v0.15.6 · Repositório privado",
        context:
          "O repositório privado my-skills empacota meu fluxo de trabalho em 25 skills instaláveis no Codex e no Claude Code. O orquestrador classifica cada sessão e encaminha a tarefa para um playbook de investigação, desenho, implementação, revisão, limpeza ou entrega no Jira. Também inclui agentes delegados, configuração de modelos por papel e checks de invariantes.",
        challenge:
          "Após cada atualização, o hook SessionStart precisa ser aprovado novamente. Se o roteamento se perder sem aviso, outro plugin pode assumir ou a sessão pode seguir sem o cstack.",
        decision:
          "Tornar o roteamento visível na primeira resposta. Definir a versão 1.0 pela confiabilidade do fluxo de instalação, configuração, roteamento, delegação e atualização nos dois hosts, congelando o catálogo durante a RC.",
      },
      taskio: {
        name: "Taskio",
        type: "Plataforma freelancer · Projeto de TCC",
        context:
          "Plataforma que conecta freelancers e empresas por meio de vagas, candidaturas, matching, notificações, avaliações e planos. Desenvolvi front-end e back-end em repositórios separados, com access e refresh tokens, recuperação de senha por e-mail e armazenamento de avatares.",
        challenge:
          "Os planos pagos não podem distorcer a avaliação técnica usada para combinar candidatos e vagas.",
        decision:
          "Manter o matchScore puramente técnico e aplicar o boost dos planos apenas no rankScore, usado para ordenação e destaque. Adicionar cooldown para novas candidaturas após cancelamento ou recusa.",
      },
      "asset-management": {
        name: "Sistema de Gestão de Ativos",
        type: "Gestão de patrimônio · Sistema web",
        context:
          "Sistema em PHP e MySQL que substitui planilhas soltas por registros de ativos, responsáveis e centros de custo. Inclui login por sessão, CRUD, busca paginada, exportação CSV e fotos dos ativos.",
        challenge:
          "Validar o tipo real das fotos, limitar o tamanho e evitar arquivos órfãos ao excluir um ativo.",
        decision:
          "Desenvolver sem framework, com camadas de Controllers, Repositories, Services e Support, incluindo Router, Auth, Session e proteção CSRF. Detectar MIME pelo conteúdo, gerar nomes aleatórios e excluir as fotos junto com o ativo.",
      },
      "aura-weather": {
        name: "Aura Weather",
        type: "Dashboard climático · API REST",
        context:
          "API backend para clima atual, previsão de cinco dias e por hora, detalhes como nascer do sol e pressão, alertas por cidade, favoritas com clima de todas de uma vez e autenticação. Integrada à OpenWeatherMap.",
        challenge:
          "Proteger contas e validar entradas não confiáveis em uma API pública.",
        decision:
          "Usar access tokens de 15 minutos e refresh tokens de sete dias, bcrypt, Zod, sanitização de entradas, Helmet e rate limit em login e cadastro. Separar controllers, services e repositories.",
      },
      "cora-erp": {
        name: "CORA ERP",
        type: "ERP multiempresa · Em desenvolvimento",
        context:
          "ERP para micro e pequenas empresas, inicialmente especializado em adegas. Já implementei autenticação e permissões, clientes, fornecedores, catálogo, estoque auditável, PDV transacional, financeiro, caixa, relatórios e pacote para clínicas com agenda e repasses. O projeto segue em desenvolvimento e validação, incluindo pilotos com clientes reais. Cobrança automática, integrações fiscais e de pagamento, MFA e múltiplas filiais também seguem em desenvolvimento.",
        challenge:
          "Isolar os dados de cada empresa e evitar divergências entre estoque e financeiro.",
        decision:
          "Obter companyId da identidade autenticada, aplicar RBAC por ação, alterar estoque apenas por movimentações auditáveis e concluir cada venda em uma transação idempotente.",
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
        period: "Mar 2025 — Jul 2026",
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
