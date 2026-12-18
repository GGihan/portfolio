import type { ReactNode } from 'react';
import {
  SiCssmodules,
  SiExpress,
  SiJavascript,
  SiJest,
  SiNodedotjs,
  SiPassport,
  SiPostgresql,
  SiPrisma,
  SiReact,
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
  Cable,
  Cookie,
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
  'CSS Modules': <SiCssmodules size={16} />,

  // Backend
  'Node.js': <SiNodedotjs size={16} />,
  Express: <SiExpress size={16} />,
  'Socket.io': <SiSocketdotio size={16} />,
  WebSockets: <Cable size={16} />, // fallback (no Simple Icon)

  // Database & ORM
  PostgreSQL: <SiPostgresql size={16} />,
  'Prisma ORM': <SiPrisma size={16} />,

  // Authentication & Validation
  'Passport.js': <SiPassport size={16} />,
  'Express Session': <Cookie size={16} />, // fallback (no Simple Icon)
  bcrypt: <KeyRound size={16} />, // fallback (no Simple Icon)
  Zod: <SiZod size={16} />,
  'Express Validator': <ShieldCheck size={16} />, // fallback (no Simple Icon)

  // Deployment
  Vercel: <SiVercel size={16} />,
  Render: <SiRender size={16} />,
  Supabase: <SiSupabase size={16} />,

  // Testing
  Vitest: <SiVitest size={16} />,
  Jest: <SiJest size={16} />,
  Supertest: <FlaskConical size={16} />, // fallback (no Simple Icon)
  Faker: <Shuffle size={16} />, // fallback (no Simple Icon)
};
