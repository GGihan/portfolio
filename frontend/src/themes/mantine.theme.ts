import {
  ActionIcon,
  Badge,
  createTheme,
  NavLink,
  Toggle,
  type CSSVariablesResolver,
} from '@mantine/core';

export const theme = createTheme({
  colors: {
    sage: [
      '#f3f7f4', // 0: --sage-50
      '#e2ece5', // 1: --sage-100
      '#c6d9cc', // 2: --sage-200
      '#9ebea9', // 3: --sage-300
      '#729e82', // 4: --sage-400
      '#528164', // 5: --sage-500
      '#3d664d', // 6: --sage-600
      '#32523f', // 7: --sage-700
      '#294233', // 8: --sage-800
      '#22372b', // 9: --sage-900
    ],
    zinc: [
      '#fafafa', // 0: --zinc-50
      '#f4f4f5', // 1: --zinc-100
      '#e4e4e7', // 2: --zinc-200
      '#d4d4d8', // 3: --zinc-300
      '#a1a1aa', // 4: --zinc-400
      '#71717a', // 5: --zinc-500
      '#52525b', // 6: --zinc-600
      '#3f3f46', // 7: --zinc-700
      '#27272a', // 8: --zinc-800
      '#18181b', // 9: --zinc-900
    ],
  },
  primaryColor: 'sage',
  primaryShade: { light: 6, dark: 5 },
  breakpoints: {
    xs: '36em', // 576px
    sm: '48em', // 768px
    md: '64em', // 1024px
    lg: '80em', // 1280px
    xl: '96em', // 1536px
  },
  spacing: {
    xxs: '0.25rem',
    xs: '0.5rem',
    sm: '0.75rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
    xxl: '3rem',
    xxxl: '4rem',
  },
  components: {
    ActionIcon: ActionIcon.extend({
      defaultProps: {
        size: 'xl',
      },
    }),
    Toggle: Toggle.extend({
      defaultProps: {
        size: 'xl',
      },
    }),
    NavLink: NavLink.extend({
      styles: {
        label: {
          fontSize: 'var(--mantine-font-size-lg)',
        },
      },
    }),
    Badge: Badge.extend({
      styles: { section: { marginInlineEnd: 10 } },
    }),
    // Anchor: Anchor.extend({
    //   defaultProps: {
    //     size: 'lg',
    //   },
    // }),
  },
  defaultRadius: 'md',
  fontFamily: 'var(--font-ui)',
  headings: {
    fontFamily: 'var(--font-brand)',
    fontWeight: '700',
  },
  cursorType: 'pointer',
  activeClassName: 'active-press',
});

export const resolver: CSSVariablesResolver = (theme) => ({
  variables: {},
  light: {
    '--mantine-color-body': theme.colors.zinc[0],
    '--mantine-color-text': theme.colors.zinc[9],
    '--mantine-color-dimmed': theme.colors.zinc[5],
    '--mantine-color-default-border': theme.colors.zinc[2],

    // Elevated surfaces (header, cards, modals)
    '--bg-surface': theme.white,

    // Optional: only the custom ones Mantine doesn't have
    // '--bg-grid': theme.colors.zinc[2],
    '--bg-avatar': theme.colors.zinc[1],
    // '--text-secondary': theme.colors.zinc[6],
  },
  dark: {
    '--mantine-color-body': theme.colors.zinc[9],
    '--mantine-color-text': theme.colors.zinc[0],
    '--mantine-color-dimmed': theme.colors.zinc[4],
    '--mantine-color-default-border': theme.colors.zinc[8],

    // Elevated surfaces in dark mode
    '--bg-surface': theme.colors.zinc[8], // or '#121215'

    // Optional: custom dark-mode equivalents
    // '--bg-grid': theme.colors.zinc[8],
    '--bg-avatar': theme.colors.zinc[8],
    // '--text-secondary': theme.colors.zinc[3],
  },
});
