import {
  useMantineColorScheme,
  useComputedColorScheme,
  ActionIcon,
} from '@mantine/core';
import { MoonIcon, SunIcon } from 'lucide-react';

export function ColorSchemeToggle() {
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light', {
    getInitialValueInEffect: true,
  });

  const isDark = computedColorScheme === 'dark';

  return (
    <ActionIcon
      variant="subtle"
      color="zinc"
      aria-pressed={isDark}
      onClick={() => setColorScheme(isDark ? 'light' : 'dark')}
      aria-label="Toggle dark mode"
    >
      {isDark ? <SunIcon size={24} /> : <MoonIcon size={24} />}
    </ActionIcon>
  );
}
