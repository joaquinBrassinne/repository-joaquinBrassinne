// Single source of truth for the portfolio content.
// Edit this file to add, remove or reorder projects; the page renders from it.

import type { TechId } from "./tech";

export type ProjectStatus = "live" | "wip" | "private";

export const statusLabel: Record<ProjectStatus, string> = {
  live: "En producción",
  wip: "En desarrollo",
  private: "Privado",
};

export interface Profile {
  name: string;
  initials: string;
  role: string;
  summary: string;
  availability: string;
  email: string;
  github: string;
  education: string;
}

export interface Experience {
  period: string;
  role: string;
  company: string;
  summary: string;
  stack: string[];
}

export interface Stat {
  value: string;
  label: string;
}

export interface FeaturedProject {
  name: string;
  label: string;
  description: string;
  status: ProjectStatus;
  stack: string[];
  stats: Stat[];
  link: { href: string; text: string };
}

export interface Project {
  name: string;
  label: string;
  description: string;
  status: ProjectStatus;
  stack: string[];
  wide?: boolean;
}

export interface LinkProject {
  name: string;
  label: string;
  description: string;
  /** Omit when there is no public repository or demo. */
  href?: string;
}

export const profile: Profile = {
  name: "Joaquín Brassinne",
  initials: "JB",
  role: "Backend Developer",
  summary:
    "Go y Java/Spring Boot. Construyo APIs que escalan y se pueden mantener, y sistemas que hoy usan clientes reales.",
  availability: "Buscando rol Backend · Go o Java",
  email: "joakobrassinne@gmail.com",
  github: "https://github.com/joaquinBrassinne",
  education: "Tecnicatura Superior en Desarrollo de Software · 3er año",
};

export const experience: Experience = {
  period: "ene–mar 2026",
  role: "Software Developer",
  company: "N5 Now",
  summary:
    "Mensajería sobre WhatsApp Business API con Twilio e Infobip y un job que enruta al proveedor activo. CQRS + DDD, AWS S3.",
  stack: ["C# / .NET Core", "CQRS", "DDD"],
};

export const featured: FeaturedProject = {
  name: "MOVO",
  label: "Proyecto destacado · SaaS",
  description:
    "Conecta personas con gimnasios, pilates, yoga, pádel y trekking. Los locales publican cupones en un mapa; los clientes los canjean sin cuenta.",
  status: "live",
  stack: ["Go · chi", "sqlc", "PostGIS", "Redis", "Next.js"],
  stats: [
    { value: "3", label: "actores" },
    { value: "PostGIS", label: "búsqueda geo" },
  ],
  link: { href: "https://somosmovo.com.ar", text: "somosmovo.com.ar" },
};

export const projects: Project[] = [
  {
    name: "Mora",
    label: "Cliente real",
    description: "Gestión de gimnasio: alumnos, profesores y planes. Vendido y en uso. v2.0 en camino.",
    status: "live",
    stack: ["Go", "PostgreSQL"],
  },
  {
    name: "GoCord",
    label: "Tiempo real",
    description: "Clon de Discord: WebSockets, voz WebRTC y cliente de terminal.",
    status: "private",
    stack: ["Go", "WebRTC"],
  },
];

export const skills: { name: string; icon?: TechId }[] = [
  { name: "Go", icon: "go" },
  { name: "Gin", icon: "gin" },
  { name: "Java", icon: "java" },
  { name: "Spring Boot", icon: "spring" },
  { name: "TypeScript", icon: "typescript" },
  { name: "NestJS", icon: "nestjs" },
  { name: "PostgreSQL", icon: "postgresql" },
  { name: "MySQL", icon: "mysql" },
  { name: "Redis", icon: "redis" },
  { name: "Docker", icon: "docker" },
  { name: "GitHub Actions", icon: "githubactions" },
  { name: "AWS S3" },
  { name: "DDD" },
  { name: "CQRS" },
];

export const moreProjects: LinkProject[] = [
  {
    name: "Pasos Firmes",
    label: "Líder técnico · 7 devs",
    description: "API para banco de prótesis · Spring Boot",
    href: "https://github.com/joaquinBrassinne/pasos-firmes-backend",
  },
  {
    name: "Biblioteca Horizonte",
    label: "Full stack · RBAC",
    description: "Reservas sin colisiones · Spring + React",
    href: "https://github.com/joaquinBrassinne/Biblioteca-horizonte",
  },
  {
    name: "Alma Fitness",
    label: "Spring Boot · MySQL",
    description: "Acceso por DNI y membresías",
  },
  {
    name: "Mis Gastos",
    label: "Mobile",
    description: "Finanzas con SQLite · Expo",
    href: "https://github.com/joaquinBrassinne/misGastosExpo",
  },
  {
    name: "Pomodoro Go",
    label: "Go · Gin",
    description: "Tiempo on-the-fly, sin ticker",
    href: "https://github.com/joaquinBrassinne/Pomodoro-Go",
  },
  {
    name: "Noticias RN",
    label: "Mobile",
    description: "NewsAPI y favoritos",
    href: "https://github.com/joaquinBrassinne/NewsReactNative",
  },
];
