export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  demoUrl: string;
  repoUrl?: string;
  category: string;
  featured?: boolean;
}

export interface SkillCategory {
  title: string;
  iconName: "cpu" | "layout" | "database" | "cloud";
  skills: string[];
}

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "suporte-tecnico",
    title: "Plataforma de Suporte Técnico",
    description:
      "Sistema web para atendimento e abertura de chamados técnicos, otimizando o fluxo entre clientes e equipe de suporte com interface ágil e responsiva.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    demoUrl: "https://suporte-tecnico-rho-seven.vercel.app/",
    repoUrl: "https://github.com",
    category: "Sistema Web",
    featured: true,
  },
  {
    id: "pagina-de-vendas",
    title: "Página de Vendas de Alta Conversão",
    description:
      "Landing page moderna focada em conversão, com copy estruturada, seções de benefícios, prova social e chamadas para ação estratégicas.",
    tags: ["React", "Tailwind CSS", "UI/UX", "SEO"],
    demoUrl: "https://pagina-de-vendas-mauve.vercel.app/",
    repoUrl: "https://github.com",
    category: "Landing Page",
    featured: true,
  },
  {
    id: "lista-tarefas-1",
    title: "Gestor de Tarefas Ágil",
    description:
      "Aplicação de produtividade para organização diária de tarefas, com criação rápida, marcação de conclusão e persistência de estado.",
    tags: ["React", "TypeScript", "Tailwind CSS", "LocalStorage"],
    demoUrl: "https://lista-tarefas-khk3.vercel.app/",
    repoUrl: "https://github.com",
    category: "Produtividade",
    featured: true,
  },
  {
    id: "lista-tarefas-2",
    title: "Lista de Tarefas Pro",
    description:
      "Versão aprimorada de gerenciamento de tarefas com foco em usabilidade, filtros visuais e experiência fluida em dispositivos móveis.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Responsivo"],
    demoUrl: "https://lista-tarefas-swart-beta.vercel.app/",
    repoUrl: "https://github.com",
    category: "Produtividade",
    featured: true,
  },
  {
    id: "eletrica-jandi",
    title: "Elétrica Jandi — Serviços Elétricos",
    description:
      "Site institucional profissional para apresentação de serviços elétricos residenciais e comerciais, com foco em credibilidade e contato rápido.",
    tags: ["Next.js", "Tailwind CSS", "SEO Local", "Vercel"],
    demoUrl: "https://eletricaa-jandi.vercel.app/",
    repoUrl: "https://github.com",
    category: "Institucional",
    featured: true,
  },
  {
    id: "dentista-sorriso",
    title: "Clínica Dentista Sorriso Perfeito",
    description:
      "Portal odontológico moderno para apresentação de tratamentos, equipe e agendamento facilitado de consultas para pacientes.",
    tags: ["React", "Tailwind CSS", "Design System", "Vercel"],
    demoUrl: "https://dentistasorrisoperfeito.vercel.app/",
    repoUrl: "https://github.com",
    category: "Saúde & Clínicas",
    featured: true,
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Inteligência Artificial & Agentes",
    iconName: "cpu",
    skills: ["Gemini", "Vertex AI", "Engenharia de Prompt", "Automações"],
  },
  {
    title: "Frontend",
    iconName: "layout",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend & Banco de Dados",
    iconName: "database",
    skills: ["Node.js", "Python", "PostgreSQL / Supabase", "APIs REST"],
  },
  {
    title: "DevOps & Ferramentas",
    iconName: "cloud",
    skills: ["Git", "Docker", "Vercel", "Cloud"],
  },
];

export const ABOUT_METRICS = [
  { label: "Anos de Experiência", value: "4+" },
  { label: "Projetos Entregues", value: "25+" },
  { label: "Tecnologias Dominadas", value: "15+" },
  { label: "Foco em IA & Web", value: "100%" },
];

