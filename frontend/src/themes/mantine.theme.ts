import {
  createTheme,
  colorsTuple,
  type CSSVariablesResolver,
} from '@mantine/core';

export const theme = createTheme({
  colors: {
    sage: colorsTuple([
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
    ]),
    zinc: colorsTuple([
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
    ]),
  },
  primaryColor: 'sage',
  primaryShade: { light: 6, dark: 5 },
  defaultRadius: 'md',
  fontFamily: 'var(--font-ui)',
  headings: {
    fontFamily: 'var(--font-brand)',
    fontWeight: '700',
  },
  cursorType: 'pointer',
  activeClassName: 'active-press',
});

export const resolver: CSSVariablesResolver = () => ({
  variables: {},
  light: {
    '--mantine-color-body': '#fafafa', // --bg-page
    '--mantine-color-text': '#09090b', // --text-primary
    '--mantine-color-dimmed': '#71717a', // --text-muted
    '--mantine-color-default-border': '#e4e4e7', // --border-default
  },
  dark: {
    '--mantine-color-body': '#09090b', // --zinc-950
    '--mantine-color-text': '#fafafa', // --zinc-50
    '--mantine-color-dimmed': '#a1a1aa', // --zinc-400
    '--mantine-color-default-border': '#27272a', // --zinc-800
  },
});
