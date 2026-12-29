# Portfólio — Carlos Henrique Ramos

Site pessoal e portfólio profissional de **Carlos Henrique Ramos**, desenvolvedor full stack, atualmente na Essentia Group. O projeto apresenta trajetória, tecnologias e projetos selecionados, com conteúdo em português e inglês.

🌐 **Acesse:** [https://carloshenriqr-portifolio-carlos.carloshenriqueramos41.workers.dev/](https://carloshenriqr-portifolio-carlos.carloshenriqueramos41.workers.dev/)

## Sobre o projeto

Este repositório contém o código-fonte do meu portfólio: uma aplicação web rápida, responsiva e bilíngue (PT/EN), pensada para apresentar meu trabalho de forma clara para recrutadores, clientes e outros desenvolvedores.

### Funcionalidades

- **Conteúdo bilíngue** — alternância entre português e inglês, com todo o texto centralizado em `src/content/portfolio.ts`
- **Seções completas** — projetos, sobre, tecnologias, experiência e contato
- **Página para cada projeto** — contexto, desafio, decisão técnica e tecnologias, com links para demo ou repositório
- **Animações e rolagem suave** — Motion, Lenis e metal-fx, respeitando a preferência por movimento reduzido
- **SEO básico** — sitemap gerado pela própria aplicação (`/sitemap.xml`)
- **Deploy contínuo** — publicação na Cloudflare Workers

## Stack

| Camada | Tecnologias |
| --- | --- |
| Framework | React 19, TypeScript, TanStack Start, TanStack Router |
| Build | Vite |
| Interface | Tailwind CSS 4, Radix UI (shadcn/ui), Lucide |
| Animação | Motion, Lenis, metal-fx, Galaxy (React Bits) |
| Qualidade | ESLint, Prettier |
| Deploy | Cloudflare Workers |

## Estrutura do projeto

```text
src/
├── components/
│   ├── sections/      # Seções da página (Hero, Sobre, Stack, Projetos, Jornada, Contato)
│   ├── ui/            # Componentes de interface reutilizáveis (shadcn/ui)
│   └── PortfolioHeader.tsx
├── content/
│   └── portfolio.ts   # Todo o conteúdo do site, em PT e EN
├── routes/            # Rotas da aplicação (TanStack Router)
├── hooks/             # Hooks compartilhados
├── lib/               # Utilitários
└── styles.css         # Estilos globais e tokens de design
```

## Como executar localmente

### Pré-requisitos

- [Node.js](https://nodejs.org/) 22.12 ou superior
- npm

### Passo a passo

```bash
# 1. Clone o repositório
git clone https://github.com/CarlosHenriqr/Portifolio-Carlos.git
cd Portifolio-Carlos

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento
npm run dev
```

A aplicação ficará disponível no endereço exibido no terminal (por padrão, `http://localhost:8080`).

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Gera o build de produção |
| `npm run build:dev` | Gera o build em modo de desenvolvimento |
| `npm run preview` | Pré-visualiza o build de produção localmente |
| `npm run lint` | Executa o ESLint em todo o projeto |
| `npm run format` | Formata o código com o Prettier |

## Projetos em destaque

| Projeto | Descrição | Links |
| --- | --- | --- |
| **Taskio** | Plataforma que conecta freelancers e empresas, com vagas, candidaturas, matching e avaliações (React, TypeScript, Node.js, Prisma, PostgreSQL) | [Demo](https://task-io-7d3.pages.dev/) · [Front-end](https://github.com/CarlosHenriqr/Taskio-Front) · [API](https://github.com/CarlosHenriqr/Taskio-API) |
| **CORA ERP** | Sistema de gestão para micro e pequenas empresas — vendas, estoque, clientes e financeiro (Next.js, NestJS, Prisma, PostgreSQL) | [Site](https://www.techcora.com.br/) · [Repositório](https://github.com/CarlosHenriqr/CORA-ERP) |
| **Aura Weather** | Dashboard de clima com API REST própria, integrada à OpenWeatherMap, com cidades favoritas, alertas e autenticação JWT (React, Node.js, Express, Prisma, PostgreSQL) | [Repositório](https://github.com/CarlosHenriqr/Aura-Weather) |
| **Gestão de Ativos** | Plataforma interna de controle de patrimônio, com responsáveis, centro de custo, fotos e exportação em CSV (PHP, MySQL) | Repositório privado |
| **cstack** | Plugin de agente de código para Codex e Claude Code, com playbooks de investigação, arquitetura e ciclo de PR | [Site](https://cstack-two.vercel.app/) · [Repositório](https://github.com/CarlosHenriqr/my-skills) |

## Sobre o autor

Desenvolvedor full stack, atualmente na **Essentia Group**, trabalhando com PHP e JavaScript/TypeScript. Formado em Análise e Desenvolvimento de Sistemas pelo SENAC, com passagem como estagiário na Intelbras. Atualmente estudo agentes de IA, skills e plugins — área em que desenvolvo o cstack, meu próprio plugin de agente de código.

- GitHub: [@CarlosHenriqr](https://github.com/CarlosHenriqr)
- Localização: Florianópolis, SC, Brasil
- Idiomas: português (nativo) e inglês (C1)
