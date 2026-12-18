import { Burger, Drawer, Group, NavLink } from '@mantine/core';
import styles from './Header.module.css';
import { Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { ColorSchemeToggle } from '../ColorSchemeToggle/ColorSchemeToggle';
import { Stack } from '@mantine/core';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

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
        <Group gap="md" ml="auto">
          <Group gap="md" visibleFrom="sm">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.href}
                label={link.label}
                href={link.href}
                styles={{
                  root: {
                    width: 'auto',
                    borderRadius: 'var(--mantine-radius-md)',
                  },
                }}
              />
            ))}
          </Group>

          <Burger
            hiddenFrom="sm"
            opened={opened}
            onClick={toggleBurger}
            aria-label="Toggle navigation"
          />
          <Drawer
            opened={opened}
            onClose={toggleBurger}
            position="bottom"
            padding="md"
            radius={'md'}
            size="40%"
            hiddenFrom="sm"
            classNames={{
              inner: styles.drawerInner,
              content: styles.drawerContent,
            }}
            title={
              <Text fw={700} size="lg">
                Navigation
              </Text>
            }
            closeButtonProps={{
              size: 'lg',
              iconSize: 24,
            }}
          >
            <Stack gap="xs">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.href}
                  label={link.label}
                  href={link.href}
                  onClick={toggleBurger}
                />
              ))}
            </Stack>
          </Drawer>
          <ColorSchemeToggle />
        </Group>
      </div>
    </header>
  );
}
