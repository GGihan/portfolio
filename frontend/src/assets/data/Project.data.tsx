import odinGramLoginImage from '@/assets/images/odin_gram_login_page.png?responsive';
import odinGramHomeImage from '@/assets/images/odin_gram_home_page.png?responsive';
import odinGramNotificationImage from '@/assets/images/odin_gram_notification_page.png?responsive';
import odinGramProfileImage from '@/assets/images/odin_gram_profile_page.png?responsive';
import odinGramProfileMobileImage from '@/assets/images/odin_gram_profile_page_mobile.png?responsive';

import messagingAppChatImage from '@/assets/images/messaging-app_chat.png?responsive';
import messagingAppFriendsImage from '@/assets/images/messaging-app_friends.png?responsive';
import messagingAppAddMembersImage from '@/assets/images/messaging-app_add_members.png?responsive';
import messagingAppProfileImage from '@/assets/images/messaging-app_profile.png?responsive';
import messagingAppChatListMobileImage from '@/assets/images/messaging-app_chat_list_mobile.png?responsive';

import whereIsWaldoHomeImage from '@/assets/images/where-is-waldo_home.png?responsive';
import whereIsWaldoImageImage from '@/assets/images/where-is-waldo_image.png?responsive';
// import whereIsWaldoIntroImage from '@/assets/images/where-is-waldo_intro.png?responsive';
import whereIsWaldoOverviewImage from '@/assets/images/where-is-waldo_overview.png?responsive';
// import whereIsWaldoScoreImage from '@/assets/images/where-is-waldo_score.png?responsive';
import whereIsWaldoSelectionImage from '@/assets/images/where-is-waldo_selection.png?responsive';
import whereIsWaldoSelectionMobileImage from '@/assets/images/where-is-waldo_selection_mobile.png?responsive';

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
    healthUrl: 'https://odin-gram.onrender.com/api/health',
  },
  {
    title: 'SmokeTrail',
    description: `A real-time messaging web app for staying connected through direct and group conversations.

  Users can send text and image messages, manage friends and blocked users, and track online status. It also includes editable profiles and group chat controls for adding members, editing details, and promoting or demoting admins.`,
    images: [
      messagingAppChatImage,
      messagingAppFriendsImage,
      messagingAppAddMembersImage,
      messagingAppProfileImage,
      messagingAppChatListMobileImage,
    ],
    techStack: [
      'JavaScript',
      'React',
      'Express',
      'Prisma ORM',
      'Jest',
      'Express Validator',
      'Socket.io',
    ],
    githubUrl: 'https://github.com/GGihan/messaging-app',
    liveUrl: 'https://messaging-app-one-phi.vercel.app/login',
    healthUrl: 'https://messaging-app-ur0j.onrender.com/api/health',
  },
  {
    title: 'Where is Waldo',
    description: `An interactive photo-tagging game inspired by the classic hidden-object books.

  Players search through crowded, detailed illustrations to find Waldo and his friends hidden in the scene, competing for the fastest completion time on the leaderboard.`,
    images: [
      whereIsWaldoImageImage,
      whereIsWaldoSelectionImage,
      whereIsWaldoOverviewImage,
      whereIsWaldoHomeImage,
      whereIsWaldoSelectionMobileImage,
    ],
    techStack: [
      'JavaScript',
      'React',
      'Express',
      'Prisma ORM',
      'Jest',
      'Express Validator',
    ],
    githubUrl: 'https://github.com/GGihan/where-is-waldo',
    liveUrl: 'https://where-is-waldo-frontend-ivory.vercel.app/',
    healthUrl: 'https://where-is-waldo-diuv.onrender.com/api/health',
  },
];
