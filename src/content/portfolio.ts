export type Language = "en" | "pt";

type ProjectCopy = {
  name: string;
  type: string;
  summary: string;
  context: string;
  challenge: string;
  decision: string;
  images?: readonly { alt: string; caption: string }[];
};

type JourneyCopy = {
  period: string;
  company: string;
  role: string;
  highlights: readonly string[];
};

export const journeyIds = ["essentiaGroup", "intelbras", "icamed"] as const;

export const navIds = ["projetos", "sobre", "stack", "jornada", "contato"] as const;

export const stackGroups = [
  { id: "languages", items: ["PHP", "TypeScript", "JavaScript", "SQL"] },
  { id: "backend", items: ["Node.js", "NestJS", "Express", "Prisma", "REST APIs"] },
  { id: "frontend", items: ["React", "Next.js", "Tailwind CSS", "TanStack Query"] },
  { id: "data", items: ["PostgreSQL", "MySQL", "Supabase"] },
  { id: "ai", items: ["AI Agents", "Skills & Plugins", "Agent Orchestration"] },
  { id: "tooling", items: ["Docker", "Git / GitHub", "CI/CD", "Cloudflare"] },
] as const;

export type Technology = (typeof stackGroups)[number]["items"][number];

export const projects = [
  {
    id: "cstack",
    tags: ["Codex", "Claude Code", "27 skills", "SessionStart hook", "Model routing"],
    href: "https://cstack-two.vercel.app/",
    repo: "https://github.com/CarlosHenriqr/cstack",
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
    tags: [
      "React",
      "Node.js",
      "Express",
      "Prisma",
      "PostgreSQL",
      "Vite",
      "JWT",
      "Zod",
      "OpenWeatherMap",
    ],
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
] as const satisfies readonly {
  id: string;
  tags: readonly string[];
  href?: string;
  repo?: string;
}[];

export type ProjectId = (typeof projects)[number]["id"];

/** Shown on the home page, the first one as the lead. */
export const featuredProjects = ["cstack", "taskio", "cora-erp"] as const satisfies ProjectId[];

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
  aboutLead: string;
  aboutParagraphs: readonly string[];
  personalFacts: readonly Fact[];
  technologiesTitle: string;
  stackGroups: Record<(typeof stackGroups)[number]["id"], string>;
  projectsTitle: string;
  projectsIntro: string;
  challenge: string;
  decision: string;
  privateProject: string;
  viewProject: string;
  viewRepository: string;
  readCase: string;
  allProjects: string;
  nextProject: string;
  allRepositories: string;
  projects: Record<ProjectId, ProjectCopy>;
  journeyTitle: string;
  brazil: string;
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
      jornada: "Experience",
      contato: "Contact",
    },
    navigationLabel: "Main navigation",
    languageLabel: "Mudar idioma para português",
    heroEyebrow: "Full-stack developer · PHP and JavaScript/TypeScript",
    heroDescription:
      "At Essentia Group, I maintain and evolve e-commerce systems, from microservices to ERP integrations. On my own, I build cstack, a plugin for Codex and Claude Code.",
    viewProjects: "View projects",
    contactCta: "Get in touch",
    photoAlt: "Portrait of Carlos Henrique",
    facts: [
      ["Based", "Florianópolis, SC, Brazil"],
      ["Focus", "PHP · JavaScript · TypeScript"],
      ["Now", "Essentia Group · cstack"],
    ],
    aboutTitle: "About me",
    aboutLead:
      "I have worked in technology since 2024. I started in IT support, looking after the systems of three clinics, moved to back-end development at Intelbras, and today I maintain and evolve e-commerce systems at Essentia Group.",
    aboutParagraphs: [
      "Outside work, I study AI engineering and apply it in my own projects, with agents, skills and orchestration.",
      "Born and raised in Florianópolis, in southern Brazil, I am fun to be around and ambitious about what I build.",
    ],
    personalFacts: [
      ["Education", "Systems Analysis and Development, SENAC"],
      ["Languages", "Portuguese and English (C1)"],
      ["Based in", "Florianópolis, SC, Brazil"],
    ],
    technologiesTitle: "Technologies",
    stackGroups: {
      languages: "Languages",
      backend: "Back end",
      frontend: "Front end",
      data: "Databases",
      ai: "AI Engineering",
      tooling: "Infrastructure and tools",
    },
    projectsTitle: "Projects",
    projectsIntro:
      "Web systems, APIs and AI tools. For each one, I explain the challenge and the technical decision I made.",
    challenge: "Challenge",
    decision: "Technical decision",
    privateProject: "The code for this project is not public.",
    viewProject: "View project",
    viewRepository: "View repository",
    readCase: "Read the case",
    allProjects: "All projects",
    nextProject: "Next project",
    allRepositories: "View all repositories",
    journeyTitle: "Experience",
    brazil: "Brazil",
    contactTitle: "Contact",
    contactHeading: ["Have a problem to", "solve?"],
    contactDescription:
      "I am open to development opportunities and projects involving APIs, integrations and AI agents. Send me a message.",
    sendEmail: "Send email",
    projects: {
      cstack: {
        name: "cstack",
        type: "Coding agent plugin · v0.16.3 · Public repository",
        summary:
          "My coding workflow packaged as 27 skills for Codex and Claude Code, with an orchestrator that routes each session to the right playbook.",
        context:
          "The public cstack repository packages my coding workflow into 27 skills, installable on Codex and Claude Code. Its orchestrator routes each session to a playbook for investigation, design, implementation, review, cleanup or Jira delivery. It also includes delegated agents, role-based model configuration and invariant checks.",
        challenge:
          "After each upgrade, the SessionStart hook needs approval again. If routing is silently lost, another plugin may take over or the session may continue without cstack.",
        decision:
          "Make routing visible in the first response. Define 1.0 around a reliable install, configuration, routing, delegation and upgrade flow across both hosts, with the catalog frozen during RC.",
      },
      taskio: {
        name: "Taskio",
        type: "Freelance platform · Final-year project",
        images: [
          {
            alt: "Taskio job search: open jobs with budget, required skills and how well each one matches the freelancer.",
            caption: "Each job shows how well it matches the freelancer’s skills.",
          },
          {
            alt: "Taskio freelancer dashboard: applications sent, work in progress, average rating, activity over the year and recommended jobs.",
            caption: "Freelancer: applications, ratings and recommended jobs.",
          },
          {
            alt: "Taskio job page seen by the company: budget, requirements, required technologies, completion status and candidates.",
            caption: "Company: job details, required skills and candidates.",
          },
        ],
        summary:
          "A platform connecting freelancers and companies, with job posts, applications, matching, reviews and plans.",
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
        summary:
          "A PHP and MySQL system that replaces loose spreadsheets with asset records, owners and cost centers.",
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
        images: [
          {
            alt: "Aura Weather showing Florianópolis: 25 degrees with drizzle, humidity and rain alerts, hourly and five-day forecasts, wind, sun, humidity and pressure.",
            caption: "The background photo and the light follow the city and its weather.",
          },
        ],
        summary:
          "A weather dashboard with a React front end and its own REST API, with forecasts, city alerts and favorites.",
        context:
          "A weather dashboard with a React front end and its own REST API, integrated with OpenWeatherMap. It shows current conditions, hourly and five-day forecasts and city alerts over a real photo of the place. People with an account can save their favorite cities.",
        challenge: "Protect accounts and validate untrusted inputs in a public API.",
        decision:
          "Use 15-minute access tokens and seven-day refresh tokens, bcrypt, Zod, input sanitization, Helmet and rate limits on login and registration. Separate controllers, services and repositories.",
      },
      "cora-erp": {
        name: "CORA ERP",
        type: "Multi-tenant ERP · In development",
        summary:
          "An ERP for micro and small businesses covering inventory, point of sale, finance and reports, with isolated data per company.",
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
        period: "Sep 2026 — Present",
        company: "Essentia Group",
        role: "Junior Back-End Developer · Digital",
        highlights: [
          "I improve existing payment gateway integrations for credit card, boleto and Pix.",
          "I provide production support for the microservices behind online sales.",
          "I maintain the ERP integrations, using PHP and JavaScript/TypeScript.",
        ],
      },
      intelbras: {
        period: "Mar 2025 — Jul 2026",
        company: "Intelbras",
        role: "Back-End Development Intern · SVA",
        highlights: [
          "Worked from the ground up on the creation and implementation of a hub where sales executives put together commercial proposals for large companies, banks and the Brazilian government.",
          "Led the concept and planning of FLASCAL, a knowledge hub designed to modernize training for new employees.",
          "Developed SQL data flows and integrations between internal applications.",
        ],
      },
      icamed: {
        period: "Jan — Dec 2024",
        company: "ICAMED Clinic",
        role: "IT Technical Support Intern",
        highlights: [
          "Supported around 100 people across 3 clinics, from front desk staff to doctors.",
          "Looked after the infrastructure and internal systems, solving software, hardware and network issues.",
        ],
      },
    },
  },
  pt: {
    nav: {
      sobre: "Sobre",
      stack: "Stack",
      projetos: "Projetos",
      jornada: "Experiência",
      contato: "Contato",
    },
    navigationLabel: "Navegação principal",
    languageLabel: "Switch language to English",
    heroEyebrow: "Desenvolvedor full stack · PHP e JavaScript/TypeScript",
    heroDescription:
      "Na Essentia Group, mantenho e evoluo sistemas de e-commerce, de microsserviços a integrações com o ERP. Por conta própria, desenvolvo o cstack, um plugin para Codex e Claude Code.",
    viewProjects: "Ver projetos",
    contactCta: "Entrar em contato",
    photoAlt: "Retrato de Carlos Henrique",
    facts: [
      ["Base", "Florianópolis, SC, Brasil"],
      ["Foco", "PHP · JavaScript · TypeScript"],
      ["Agora", "Essentia Group · cstack"],
    ],
    aboutTitle: "Sobre mim",
    aboutLead:
      "Trabalho com tecnologia desde 2024. Comecei no suporte de TI, cuidando dos sistemas de três clínicas, passei pelo desenvolvimento back-end na Intelbras e hoje mantenho e evoluo sistemas de e-commerce na Essentia Group.",
    aboutParagraphs: [
      "Fora do trabalho, estudo engenharia de IA e aplico nos meus próprios projetos, com agentes, skills e orquestração.",
      "Nascido e criado em Florianópolis, sou divertido no dia a dia e ambicioso com o que construo.",
    ],
    personalFacts: [
      ["Formação", "Análise e Desenvolvimento de Sistemas, SENAC"],
      ["Idiomas", "Português e inglês (C1)"],
      ["Onde moro", "Florianópolis, SC, Brasil"],
    ],
    technologiesTitle: "Tecnologias",
    stackGroups: {
      languages: "Linguagens",
      backend: "Back-end",
      frontend: "Front-end",
      data: "Bancos de dados",
      ai: "AI Engineering",
      tooling: "Infraestrutura e ferramentas",
    },
    projectsTitle: "Projetos",
    projectsIntro:
      "Sistemas web, APIs e ferramentas de IA. Em cada um, conto o desafio e a decisão técnica que tomei.",
    challenge: "Desafio",
    decision: "Decisão técnica",
    privateProject: "O código deste projeto não é público.",
    viewProject: "Ver projeto",
    viewRepository: "Ver repositório",
    readCase: "Ler o caso",
    allProjects: "Todos os projetos",
    nextProject: "Próximo projeto",
    allRepositories: "Ver todos os repositórios",
    journeyTitle: "Experiência",
    brazil: "Brasil",
    contactTitle: "Contato",
    contactHeading: ["Tem um problema para", "resolver?"],
    contactDescription:
      "Estou aberto a oportunidades de desenvolvimento e a projetos com APIs, integrações e agentes de IA. Me mande uma mensagem.",
    sendEmail: "Enviar e-mail",
    projects: {
      cstack: {
        name: "cstack",
        type: "Plugin de agente de código · v0.16.3 · Repositório público",
        summary:
          "Meu fluxo de trabalho empacotado em 27 skills para Codex e Claude Code, com um orquestrador que leva cada sessão ao playbook certo.",
        context:
          "O repositório público cstack empacota meu fluxo de trabalho em 27 skills instaláveis no Codex e no Claude Code. O orquestrador classifica cada sessão e encaminha a tarefa para um playbook de investigação, desenho, implementação, revisão, limpeza ou entrega no Jira. Também inclui agentes delegados, configuração de modelos por papel e checks de invariantes.",
        challenge:
          "Após cada atualização, o hook SessionStart precisa ser aprovado novamente. Se o roteamento se perder sem aviso, outro plugin pode assumir ou a sessão pode seguir sem o cstack.",
        decision:
          "Tornar o roteamento visível na primeira resposta. Definir a versão 1.0 pela confiabilidade do fluxo de instalação, configuração, roteamento, delegação e atualização nos dois hosts, congelando o catálogo durante a RC.",
      },
      taskio: {
        name: "Taskio",
        type: "Plataforma freelancer · Projeto de TCC",
        images: [
          {
            alt: "Busca de projetos do Taskio: vagas abertas com orçamento, habilidades exigidas e a compatibilidade de cada uma com o freelancer.",
            caption: "Cada vaga mostra a compatibilidade com as habilidades do freelancer.",
          },
          {
            alt: "Dashboard do freelancer no Taskio: candidaturas enviadas, serviços em andamento, avaliação média, atividade no ano e projetos recomendados.",
            caption: "Freelancer: candidaturas, avaliações e vagas recomendadas.",
          },
          {
            alt: "Página de uma vaga vista pela empresa no Taskio: orçamento, requisitos, tecnologias obrigatórias, conclusão do projeto e candidatos.",
            caption: "Empresa: detalhes da vaga, tecnologias exigidas e candidatos.",
          },
        ],
        summary:
          "Plataforma que conecta freelancers e empresas, com vagas, candidaturas, matching, avaliações e planos.",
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
        summary:
          "Sistema em PHP e MySQL que troca planilhas soltas por registros de ativos, responsáveis e centros de custo.",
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
        images: [
          {
            alt: "Aura Weather mostrando Florianópolis: 25 graus com garoa, alertas de umidade e chuva, previsão por hora e de cinco dias, vento, sol, umidade e pressão.",
            caption: "A foto de fundo e a luz acompanham a cidade e o clima.",
          },
        ],
        summary:
          "Dashboard de clima com front-end em React e API REST própria, com previsões, alertas por cidade e favoritas.",
        context:
          "Dashboard de clima com front-end em React e API REST própria, integrada à OpenWeatherMap. Mostra o clima atual, a previsão por hora e de cinco dias e alertas por cidade, sobre uma foto real do lugar. Quem cria conta pode salvar cidades favoritas.",
        challenge: "Proteger contas e validar entradas não confiáveis em uma API pública.",
        decision:
          "Usar access tokens de 15 minutos e refresh tokens de sete dias, bcrypt, Zod, sanitização de entradas, Helmet e rate limit em login e cadastro. Separar controllers, services e repositories.",
      },
      "cora-erp": {
        name: "CORA ERP",
        type: "ERP multiempresa · Em desenvolvimento",
        summary:
          "ERP para micro e pequenas empresas com estoque, PDV, financeiro e relatórios, e dados isolados por empresa.",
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
        highlights: [
          "Evoluo as integrações existentes com gateways de pagamento de cartão, boleto e Pix.",
          "Dou sustentação aos microsserviços por trás das vendas online.",
          "Mantenho as integrações com o ERP, usando PHP e JavaScript/TypeScript.",
        ],
      },
      intelbras: {
        period: "Mar 2025 — Jul 2026",
        company: "Intelbras",
        role: "Estagiário de Desenvolvimento Back-End · SVA",
        highlights: [
          "Trabalhei desde o zero na criação e implementação de um hub em que executivos de vendas montavam propostas comerciais para grandes empresas, bancos e o governo brasileiro.",
          "Liderei a concepção e o planejamento do FLASCAL, um hub de conhecimento pensado para modernizar o treinamento de novos funcionários.",
          "Desenvolvi fluxos de dados em SQL e integrações entre aplicações internas.",
        ],
      },
      icamed: {
        period: "Jan — Dez 2024",
        company: "Clínica ICAMED",
        role: "Estagiário de Suporte Técnico em TI",
        highlights: [
          "Dei suporte a cerca de 100 pessoas em 3 clínicas, de atendentes a médicos.",
          "Cuidei da infraestrutura e dos sistemas internos, resolvendo problemas de software, hardware e rede.",
        ],
      },
    },
  },
} satisfies Record<Language, PortfolioCopy>;

export const contactLinks = {
  email: "mailto:carloshenriqueramos41@gmail.com",
  github: "https://github.com/CarlosHenriqr",
  linkedin: "https://www.linkedin.com/in/carlos-henrique-ramosdev/",
} as const;
