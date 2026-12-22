import type { ReactNode } from 'react';
import {
  SiCloudinary,
  SiCssmodules,
  SiEslint,
  SiExpress,
  SiFigma,
  SiGit,
  SiGithub,
  SiJavascript,
  SiJest,
  SiJsonwebtokens,
  SiLinux,
  SiMantine,
  SiNodedotjs,
  SiPassport,
  SiPostgresql,
  SiPrettier,
  SiPrisma,
  SiReact,
  SiReactrouter,
  SiRender,
  SiSocketdotio,
  SiSupabase,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
  SiZod,
} from 'react-icons/si';
import {
  ArrowLeftRight,
  Cable,
  Cookie,
  Database,
  FlaskConical,
  KeyRound,
  ShieldCheck,
  Shuffle,
} from 'lucide-react';

export const TECH_ICONS: Record<string, ReactNode> = {
  // Frontend
  React: <SiReact size={16} aria-hidden="true" />,
  TypeScript: <SiTypescript size={16} aria-hidden="true" />,
  JavaScript: <SiJavascript size={16} aria-hidden="true" />,
  Vite: <SiVite size={16} aria-hidden="true" />,
  Mantine: <SiMantine size={16} aria-hidden="true" />,
  'CSS Modules': <SiCssmodules size={16} aria-hidden="true" />,
  Figma: <SiFigma size={16} aria-hidden="true" />,
  'React Router': <SiReactrouter size={16} aria-hidden="true" />,

  // Backend
  'Node.js': <SiNodedotjs size={16} aria-hidden="true" />,
  Express: <SiExpress size={16} aria-hidden="true" />,
  'Socket.io': <SiSocketdotio size={16} aria-hidden="true" />,
  WebSockets: <Cable size={16} aria-hidden="true" />, // fallback (no Simple Icon)
  'REST APIs': <ArrowLeftRight size={16} aria-hidden="true" />,

  // Database & ORM
  PostgreSQL: <SiPostgresql size={16} aria-hidden="true" />,
  'Prisma ORM': <SiPrisma size={16} aria-hidden="true" />,

  // Authentication & Validation
  'Passport.js': <SiPassport size={16} aria-hidden="true" />,
  'Express Session': <Cookie size={16} aria-hidden="true" />, // fallback (no Simple Icon)
  JWT: <SiJsonwebtokens size={16} aria-hidden="true" />,
  bcrypt: <KeyRound size={16} aria-hidden="true" />, // fallback (no Simple Icon)
  Zod: <SiZod size={16} aria-hidden="true" />,
  'Express Validator': <ShieldCheck size={16} aria-hidden="true" />, // fallback (no Simple Icon)

  // Deployment & Services
  Vercel: <SiVercel size={16} aria-hidden="true" />,
  Render: <SiRender size={16} aria-hidden="true" />,
  Supabase: <SiSupabase size={16} aria-hidden="true" />,
  Cloudinary: <SiCloudinary size={16} aria-hidden="true" />,
  Neon: <Database size={16} aria-hidden="true" />, // fallback (no Simple Icon)

  // Testing
  Vitest: <SiVitest size={16} aria-hidden="true" />,
  Jest: <SiJest size={16} aria-hidden="true" />,
  Supertest: <FlaskConical size={16} aria-hidden="true" />, // fallback (no Simple Icon)
  Faker: <Shuffle size={16} aria-hidden="true" />, // fallback (no Simple Icon)

  // Tools & Workflow
  Git: <SiGit size={16} aria-hidden="true" />,
  GitHub: <SiGithub size={16} aria-hidden="true" />,
  Linux: <SiLinux size={16} aria-hidden="true" />,
  ESLint: <SiEslint size={16} aria-hidden="true" />,
  Prettier: <SiPrettier size={16} aria-hidden="true" />,
};
