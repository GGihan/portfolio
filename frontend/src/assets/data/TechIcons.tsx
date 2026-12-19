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
  React: <SiReact size={16} />,
  TypeScript: <SiTypescript size={16} />,
  JavaScript: <SiJavascript size={16} />,
  Vite: <SiVite size={16} />,
  Mantine: <SiMantine size={16} />,
  'CSS Modules': <SiCssmodules size={16} />,
  Figma: <SiFigma size={16} />,
  'React Router': <SiReactrouter size={16} />,

  // Backend
  'Node.js': <SiNodedotjs size={16} />,
  Express: <SiExpress size={16} />,
  'Socket.io': <SiSocketdotio size={16} />,
  WebSockets: <Cable size={16} />, // fallback (no Simple Icon)
  'REST APIs': <ArrowLeftRight size={16} />,

  // Database & ORM
  PostgreSQL: <SiPostgresql size={16} />,
  'Prisma ORM': <SiPrisma size={16} />,

  // Authentication & Validation
  'Passport.js': <SiPassport size={16} />,
  'Express Session': <Cookie size={16} />, // fallback (no Simple Icon)
  JWT: <SiJsonwebtokens size={16} />,
  bcrypt: <KeyRound size={16} />, // fallback (no Simple Icon)
  Zod: <SiZod size={16} />,
  'Express Validator': <ShieldCheck size={16} />, // fallback (no Simple Icon)

  // Deployment & Services
  Vercel: <SiVercel size={16} />,
  Render: <SiRender size={16} />,
  Supabase: <SiSupabase size={16} />,
  Cloudinary: <SiCloudinary size={16} />,
  Neon: <Database size={16} />, // fallback (no Simple Icon)

  // Testing
  Vitest: <SiVitest size={16} />,
  Jest: <SiJest size={16} />,
  Supertest: <FlaskConical size={16} />, // fallback (no Simple Icon)
  Faker: <Shuffle size={16} />, // fallback (no Simple Icon)

  // Tools & Workflow
  Git: <SiGit size={16} />,
  GitHub: <SiGithub size={16} />,
  Linux: <SiLinux size={16} />,
  ESLint: <SiEslint size={16} />,
  Prettier: <SiPrettier size={16} />,
};
