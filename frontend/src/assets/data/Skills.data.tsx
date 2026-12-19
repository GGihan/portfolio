export interface SkillCategory {
  name: string;
  skills: string[];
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
