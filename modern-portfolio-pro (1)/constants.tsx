
import { Project, Skill, SocialLink } from './types';

/** 
 * PROJETOS: 
 * Para trocar um projeto, mude o title, description e a image.
 * O campo 'link' é para onde o usuário vai ao clicar.
 */
export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "E-Commerce Experience", // TROQUE O NOME DO PROJETO AQUI
    description: "Uma plataforma de compras moderna com foco em performance e UX.", // TROQUE A DESCRIÇÃO AQUI
    image: "https://picsum.photos/seed/shop/800/600", // TROQUE O LINK DA IMAGEM AQUI
    link: "#", 
    tags: ["React", "Tailwind", "Node.js"]
  },
  {
    id: 2,
    title: "Fintech Dashboard", 
    description: "Visualização de dados financeiros em tempo real com gráficos interativos.",
    image: "https://picsum.photos/seed/bank/800/600",
    link: "#",
    tags: ["D3.js", "TypeScript", "FastAPI"]
  },
  {
    id: 3,
    title: "AI Chat Interface",
    description: "Interface minimalista para interação com modelos de linguagem.",
    image: "https://picsum.photos/seed/ai/800/600",
    link: "#",
    tags: ["Gemini API", "Next.js", "Vercel"]
  },
  {
    id: 4,
    title: "Social Connect",
    description: "Rede social focada em comunidades de desenvolvedores.",
    image: "https://picsum.photos/seed/social/800/600",
    link: "#",
    tags: ["GraphQL", "PostgreSQL", "React"]
  }
];

/**
 * HABILIDADES:
 * Mude o 'name' e o 'level' (de 0 a 100).
 */
export const SKILLS: Skill[] = [
  { name: "Frontend Development", level: 95 },
  { name: "UI/UX Design", level: 85 },
  { name: "Backend Architecture", level: 75 },
  { name: "Cloud Computing", level: 70 }
];

/**
 * REDES SOCIAIS:
 * Mude o 'url' para o seu link pessoal.
 */
export const SOCIAL_LINKS: SocialLink[] = [
  { name: "GitHub", url: "https://github.com", icon: "github" },
  { name: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" },
  { name: "Instagram", url: "https://instagram.com", icon: "instagram" },
  { name: "WhatsApp", url: "https://whatsapp.com", icon: "message-circle" }
];
