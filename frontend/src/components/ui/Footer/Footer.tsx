import { SOCIAL_LINKS } from '@/assets/data/Skills.data';
import styles from './Footer.module.css';
import { ActionIcon, Group, Stack, Text, Title } from '@mantine/core';

interface FooterProps {
  className?: string;
}

export default function Footer({ className }: FooterProps) {
  const combinedClassName = [styles.footerContainer, 'flex-row', className]
    .filter(Boolean)
    .join(' ');

  return (
    <footer id="contact" className={combinedClassName}>
      <Stack gap="xl">
        <Title order={3} fz="h1">
          Let's get Connected.
        </Title>

        <Group justify="center" gap="lg">
          <nav aria-label="Social media links">
            <Group component="ul" gap="lg" wrap="nowrap">
              {SOCIAL_LINKS.map((link) => {
                const Icon = link.icon;
                return (
                  <li key={link.name}>
                    <ActionIcon
                      component="a"
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.label}
                      variant="subtle"
                      color="zinc"
                    >
                      <Icon size={24} aria-hidden="true" />
                    </ActionIcon>
                  </li>
                );
              })}
            </Group>
          </nav>

          <Text size="lg" c="dimmed">
            @GGihan
          </Text>
        </Group>
      </Stack>
    </footer>
  );
}
