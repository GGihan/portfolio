import odinGramLoginImage from '@/assets/images/odin_gram_login_page.png';
import odinGramHomeImage from '@/assets/images/odin_gram_home_page.png';
import odinGramNotificationImage from '@/assets/images/odin_gram_notification_page.png';
import odinGramProfileImage from '@/assets/images/odin_gram_profile_page.png';
import odinGramProfileMobileImage from '@/assets/images/odin_gram_profile_page_mobile.png';

import messagingAppRegisterImage from '@/assets/images/messaging-app_register.png';
import whereIsWaldoHomeImage from '@/assets/images/where-is-waldo_home.png';

export const PROJECTS = [
  {
    title: 'Odin-Gram',
    description: `A full-stack, Instagram-inspired social media web app built for sharing photos and connecting with others.

      Users can create accounts, upload image posts, follow profiles, interact through likes and comments, and edit their profiles and posts.`,
    images: [
      odinGramProfileImage,
      odinGramLoginImage,
      odinGramHomeImage,
      odinGramNotificationImage,
      odinGramProfileMobileImage,
    ],
    techStack: [
      'TypeScript',
      'React',
      'Express',
      'Prisma ORM',
      'Vitest',
      'Zod',
      'Socket.io',
    ],
    githubUrl: 'https://github.com/GGihan/odin-gram',
    liveUrl: 'https://odin-gram.vercel.app/login',
  },
  //   {
  //     title: 'SmokeTrail',
  //     description: `A real-time messaging web app for staying connected through direct and group conversations.

  // Users can send text and image messages, manage friends and blocked users, and track online status. It also includes editable profiles and group chat controls for adding members, editing details, and promoting or demoting admins.`,
  //     image: messagingAppRegisterImage,
  //     techStack: [
  //       'JavaScript',
  //       'React',
  //       'Express',
  //       'Prisma ORM',
  //       'Jest',
  //       'Express Validator',
  //       'Socket.io',
  //     ],
  //     githubUrl: 'https://github.com/GGihan/messaging-app',
  //     liveUrl: 'https://messaging-app-one-phi.vercel.app/login',
  //   },
  //   {
  //     title: 'Where is Waldo',
  //     description: `An interactive photo-tagging game inspired by the classic hidden-object books.

  // Players search through crowded, detailed illustrations to find Waldo and his friends hidden in the scene, competing for the fastest completion time on the leaderboard.`,
  //     image: whereIsWaldoHomeImage,
  //     techStack: [
  //       'JavaScript',
  //       'React',
  //       'Express',
  //       'Prisma ORM',
  //       'Jest',
  //       'Express Validator',
  //     ],
  //     githubUrl: 'https://github.com/GGihan/where-is-waldo',
  //     liveUrl: 'https://where-is-waldo-frontend-ivory.vercel.app/',
  //   },
];
