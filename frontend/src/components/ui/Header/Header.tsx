import { Burger, Group } from '@mantine/core';
import styles from './Header.module.css';
import { Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { ColorSchemeToggle } from '../ColorSchemeToggle/ColorSchemeToggle';

interface HeaderProps {
  className?: string;
}

export default function Header({ className }: HeaderProps) {
  const combinedClassName = [styles.headerContainer, 'flex-row', className]
    .filter(Boolean)
    .join(' ');

  const [opened, { toggle: toggleBurger }] = useDisclosure();

  return (
    <header className={combinedClassName}>
      <div className={`${styles.content} flex-row`}>
        <Text
          fw={'bold'}
          ff={'var(--mantine-font-family-headings)'}
          fz={{ base: '2rem', md: '2.75rem' }}
        >
          Cihan Isikli
        </Text>
        <Group gap="sm" ml="auto">
          <Burger
            hiddenFrom="sm"
            opened={opened}
            onClick={toggleBurger}
            aria-label="Toggle navigation"
          />
          <ColorSchemeToggle />
        </Group>
      </div>
    </header>
  );
}
