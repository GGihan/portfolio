import type { IconType } from 'react-icons';
import { FaLinkedin } from 'react-icons/fa6';
import { SiGithub } from 'react-icons/si';
import resume from '@/assets/data/Cihan_Isikli_resume_public.pdf';
import { FileTextIcon } from 'lucide-react';

export interface SkillCategory {
  name: string;
  skills: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: IconType;
  label: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'Languages',
    skills: ['TypeScript', 'JavaScript'],
  },
  {
    name: 'Frontend',
    skills: [
      'React',
      'React Router',
      'Vite',
      'Mantine',
      'CSS Modules',
      'Figma',
    ],
  },
  {
    name: 'Backend',
    skills: ['Node.js', 'Express', 'REST APIs', 'Socket.io', 'WebSockets'],
  },
  {
    name: 'Database & ORM',
    skills: ['PostgreSQL', 'Prisma ORM'],
  },
  {
    name: 'Authentication & Validation',
    skills: [
      'Passport.js',
      'Express Session',
      'JWT',
      'bcrypt',
      'Zod',
      'Express Validator',
    ],
  },
  {
    name: 'Deployment & Services',
    skills: ['Vercel', 'Render', 'Supabase', 'Cloudinary', 'Neon'],
  },
  {
    name: 'Testing',
    skills: ['Vitest', 'Jest', 'Supertest', 'Faker'],
  },
  {
    name: 'Tools & Workflow',
    skills: ['Git', 'GitHub', 'Linux'],
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'Resume',
    url: resume,
    icon: FileTextIcon,
    label: 'View Resume (opens in a new tab)',
  },
  {
    name: 'GitHub',
    url: 'https://github.com/GGihan',
    icon: SiGithub,
    label: 'GitHub profile (opens in a new tab)',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/cihan-isikli',
    icon: FaLinkedin,
    label: 'LinkedIn homepage (opens in a new tab)',
  },
  // {
  //   name: 'X',
  //   url: 'https://x.com/',
  //   icon: SiX,
  //   label: 'X homepage (opens in a new tab)',
  // },
];
