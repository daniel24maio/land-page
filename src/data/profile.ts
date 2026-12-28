export interface PaletteToken {
  hex: string;
  role: string;
}

export interface TimelineItem {
  id: string;
  category: 'work' | 'edu';
  period: string;
  badge?: string;
  role: string;
  organization: string;
  description: string;
  isCurrent?: boolean;
}

export interface CuratedProject {
  repoName: string;
  displayName: string;
  categoryLabel: string;
  categories: Array<'ts' | 'iot' | 'php'>;
  year: string;
  description: string;
  tags: string[];
  url: string;
  featured?: boolean;
  fallbackLanguage: string;
  fallbackStars: number;
  fallbackUpdatedAt: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export interface CertificationTrack {
  id: 'ai' | 'product' | 'arch' | 'data';
  badge: string;
  period: string;
  title: string;
  highlighted?: boolean;
  note?: string;
  showLinkedinLink?: boolean;
  items: CertificationItem[];
}

export const PALETTE: PaletteToken[] = [
  { hex: '#26619C', role: 'Primária' },
  { hex: '#EEEEEE', role: 'Superfície' },
  { hex: '#715E5B', role: 'Neutro Quente' },
  { hex: '#C3E7C4', role: 'Destaque' },
  { hex: '#3D3D3D', role: 'Tipografia' },
];

export const PROFILE = {
  fullName: 'Daniel Gonçalves da Silva',
  shortName: 'Daniel Gonçalves',
  brandName: 'Daniel Silva',
  initials: 'DS',
  githubUsername: 'daniel24maio',
  avatarUrl: 'https://avatars.githubusercontent.com/u/40552117?v=4',
  location: 'Brasil · Minas Gerais',
  eyebrow: 'Full-Stack (Node.js & TypeScript) · SDLC AI Engineer · CI&T',
  badgeTag: 'Node · TS · AI',
  links: {
    github: 'https://github.com/daniel24maio',
    linkedin: 'https://www.linkedin.com/in/daniel-silva-962a3a2b/',
    linkedinCertifications:
      'https://www.linkedin.com/in/daniel-silva-962a3a2b/details/certifications/',
    twitter: 'https://twitter.com/daniel24maio',
  },
  languages: {
    englishLevel: 'B2',
    englishLabel: 'Upper Intermediate · B2',
    englishNote:
      'Nível B2 em Inglês de acordo com o último teste de nivelamento realizado na plataforma da CNA.',
    portugueseLabel: 'Português · Nativo',
  },
};

export const TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 'cit-dev-jr',
    category: 'work',
    period: 'Atual · 2026',
    badge: 'Atual · 2026',
    role: 'Desenvolvedor de Software Jr',
    organization: 'CI&T',
    description:
      'Efetivado após o programa de estágio, atuando como Full-Stack em Node.js e TypeScript, aplicando boas práticas de engenharia de software e fluxos AI-Driven no SDLC (Agents, Skills, Orquestração e MCPs) em squads multidisciplinares.',
    isCurrent: true,
  },
  {
    id: 'cit-intern',
    category: 'work',
    period: '2025',
    role: 'Estágio em Desenvolvimento Web',
    organization: 'CI&T',
    description:
      'Desenvolvimento de interfaces e aplicações web modernas, integração de APIs, versionamento colaborativo, testes automatizados e entregas incrementais em ambiente ágil.',
  },
  {
    id: 'cli-analyst',
    category: 'work',
    period: '2022 – 2025',
    role: 'Analista de Sistemas Jr',
    organization: 'CLI Consultoria',
    description:
      'Análise de requisitos, manutenção evolutiva, suporte técnico-funcional, pipelines de dados e desenvolvimento de sistemas voltados a regras de negócio e operação corporativa.',
  },
  {
    id: 'ifmg-si',
    category: 'edu',
    period: 'Bacharelado & Extensão',
    badge: 'Bacharelado & Extensão',
    role: 'Sistemas de Informação & Bolsista PIBEX',
    organization: 'IFMG – Campus Ouro Branco',
    description:
      'Graduando em Sistemas de Informação com TCC focado em chatbot para suporte regulatório estudantil (chat-if-me). Atuação como bolsista PIBEX no Projeto Professor Digital.',
  },
  {
    id: 'gti-automacao',
    category: 'edu',
    period: 'Formação Concluída',
    badge: 'Formação Concluída',
    role: 'Gestão da Tecnologia da Informação & Técnico em Automação Industrial',
    organization: 'Cruzeiro do Sul (EAD) · IFMG – Campus Ouro Preto',
    description:
      'Base sólida unindo governança de TI, visão sistêmica de processos e fundamentos técnicos em controle e automação.',
  },
];

export const CURATED_PROJECTS: CuratedProject[] = [
  {
    repoName: 'chat-if-me',
    displayName: 'chat-if-me',
    categoryLabel: 'Destaque · TCC IFMG',
    categories: ['ts'],
    year: '2026',
    description:
      'Projeto de conclusão de curso em Sistemas de Informação: um chatbot automatizado para suporte regulatório e Q&A voltado a estudantes de graduação, facilitando o acesso rápido a normas e procedimentos acadêmicos.',
    tags: ['TypeScript', 'Chatbot', 'Q&A Acadêmico'],
    url: 'https://github.com/daniel24maio/chat-if-me',
    featured: true,
    fallbackLanguage: 'TypeScript',
    fallbackStars: 0,
    fallbackUpdatedAt: '2026-12-28T14:28:02Z',
  },
  {
    repoName: 'alerta-temperatura',
    displayName: 'Alerta de Temperatura',
    categoryLabel: 'IoT',
    categories: ['ts', 'iot'],
    year: '2026',
    description:
      'Aplicação de Internet das Coisas que monitora sensores de temperatura ambiente em sala e dispara alertas visuais em tempo real por meio de um display.',
    tags: ['TypeScript', 'IoT', 'Sensores'],
    url: 'https://github.com/daniel24maio/alerta-temperatura',
    fallbackLanguage: 'TypeScript',
    fallbackStars: 0,
    fallbackUpdatedAt: '2026-11-06T03:19:48Z',
  },
  {
    repoName: 'VaiMeninas',
    displayName: 'VaiMeninas',
    categoryLabel: 'Comunidade & Web',
    categories: ['php'],
    year: 'PHP',
    description:
      'Site e blog desenvolvidos em PHP para apoiar a comunicação, conteúdo e visibilidade da iniciativa educacional Vai, Meninas!.',
    tags: ['PHP', 'Web / Blog'],
    url: 'https://github.com/daniel24maio/VaiMeninas',
    fallbackLanguage: 'PHP',
    fallbackStars: 0,
    fallbackUpdatedAt: '2021-07-30T20:47:48Z',
  },
];

export const CURRENT_STACK = {
  coreAndAi: [
    { label: 'Node.js', variant: 'primary' as const },
    { label: 'TypeScript', variant: 'primary' as const },
    { label: 'Agents & Orquestração', variant: 'accent' as const },
    { label: 'Skills', variant: 'accent' as const },
    { label: 'MCPs (Model Context Protocol)', variant: 'accent' as const },
    { label: 'Claude Code & Claude API', variant: 'outlined' as const },
    { label: 'RAG', variant: 'outlined' as const },
    { label: 'React', variant: 'neutral' as const },
    { label: 'Playwright (E2E)', variant: 'neutral' as const },
    { label: 'Docker (Dev & Prod)', variant: 'neutral' as const },
  ],
  architectureAndProduct: [
    { label: 'SOLID & Design de Software', highlight: false },
    { label: 'Arquitetura em Camadas / MVC', highlight: false },
    { label: 'REST & Maturidade de APIs', highlight: false },
    { label: 'JWT · ACL · RBAC', highlight: false },
    { label: 'SQL / PostgreSQL / MySQL', highlight: false },
    { label: 'Cloud Computing', highlight: false },
    { label: 'Product Discovery', highlight: true },
    { label: 'Design Thinking', highlight: true },
    { label: 'Definição & Validação de Problemas', highlight: true },
  ],
};

export const CAREER_STACK = {
  backendAndWeb: [
    'PHP / Laravel',
    'Java / Spring',
    'Kotlin Spring RESTful APIs',
    'Angular',
    'React Native',
    'HTML Semântico & Acessibilidade',
    'C',
  ],
  dataAndCloud: [
    'Python (PEP 8)',
    'Apache Airflow (Local & Celery)',
    'AWS API Gateway',
    'AWS VPC',
    'Pentaho (ETL & OLAP / Data Mart)',
    'Tableau (Dashboards & LoD)',
  ],
};

export const CERTIFICATION_TRACKS: CertificationTrack[] = [
  {
    id: 'ai',
    badge: 'AI Engineering · Anthropic & Alura',
    period: '2026',
    title: 'Agents, MCPs, Claude Code & RAG',
    highlighted: true,
    items: [
      { title: 'Model Context Protocol: Advanced Topics', issuer: 'Anthropic', date: 'Out/26' },
      { title: 'Claude Code in Action', issuer: 'Anthropic', date: 'Out/26' },
      { title: 'AI Fluency Framework & Foundations', issuer: 'Anthropic', date: 'Out/26' },
      { title: 'Building with the Claude API & Claude 101', issuer: 'Anthropic', date: 'Mai–Ago/26' },
      { title: 'Introduction to Agent Skills & Intro to MCP', issuer: 'Anthropic', date: 'Abr/26' },
      { title: 'Flash Skills: RAG e Agentes de IA', issuer: 'Alura', date: 'Mar/26' },
    ],
  },
  {
    id: 'product',
    badge: 'Visão de Produto · Tera & PM3',
    period: 'Nov–Dez/2026',
    title: 'Discovery, Design Thinking & Problem Solving',
    note: 'Base aplicada para alinhar engenharia, priorização e validação de hipóteses antes da implementação.',
    items: [
      { title: 'Definição e Validação do Problema', issuer: 'Tera', date: 'Dez/26' },
      { title: 'Planejamento de Product Discovery', issuer: 'Tera', date: 'Nov/26' },
      { title: 'Design Thinking', issuer: 'Tera & PM3', date: 'Nov/26' },
      { title: 'Problem Solving: Transforme problemas em soluções', issuer: 'PM3', date: 'Nov/26' },
    ],
  },
  {
    id: 'arch',
    badge: "Full Cycle · O'Reilly · Alura",
    period: '2025–2026',
    title: 'Arquitetura, APIs, Segurança, Docker & QA',
    items: [
      { title: 'Kotlin Spring RESTful APIs', issuer: "O'Reilly", date: 'Ago/26' },
      { title: 'SOLID, Arquitetura em Camadas/MVC & REST Maturidade', issuer: 'Full Cycle', date: 'Jul/26' },
      { title: 'Autenticação & Autorização (JWT, ACL, RBAC)', issuer: 'Full Cycle', date: 'Jul/26' },
      { title: 'Fundamentos de Cloud Computing & SQL Relacional', issuer: 'Full Cycle', date: 'Jul/26' },
      { title: 'Trilha Docker (Prática, Desenvolvimento & Produção)', issuer: 'Full Cycle', date: 'Abr–Mai/26' },
      { title: 'Testes E2E com Playwright (Angular) & Acessibilidade HTML', issuer: 'Alura', date: '2025–26' },
    ],
  },
  {
    id: 'data',
    badge: 'Base em Dados & AWS · Alura',
    period: '2022–2025',
    title: 'Pipelines de Dados, Cloud AWS & Analytics',
    showLinkedinLink: true,
    items: [
      { title: 'Python: boas práticas com PEP 8', issuer: 'Alura', date: 'Mai/25' },
      { title: 'Apache Airflow (Pipelines, Executores Local e Celery)', issuer: 'Alura', date: '2023–24' },
      { title: 'AWS: Amazon API Gateway & Amazon VPC', issuer: 'Alura', date: '2023' },
      { title: 'Pentaho (ETL & OLAP / Data Mart) & Trilha Tableau (LoD)', issuer: 'Alura', date: '2022' },
    ],
  },
];
