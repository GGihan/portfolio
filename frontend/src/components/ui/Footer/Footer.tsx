import styles from './Footer.module.css';
import github from '@/assets/icons/github.svg';
import linkedin from '@/assets/icons/linkedin.svg';
import { ActionIcon, Text } from '@mantine/core';
import { Group } from '@mantine/core';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    url: 'https://github.com/GGihan',
    icon: github,
    label: 'GitHub profile (opens in a new tab)',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/cihan-isikli',
    icon: linkedin,
    label: 'LinkedIn homepage (opens in a new tab)',
  },
  // {
  //   name: 'X',
  //   url: 'https://x.com/',
  //   icon: xcom,
  //   label: 'X homepage (opens in a new tab)',
  // },
];

interface FooterProps {
  className?: string;
}

export default function Footer({ className }: FooterProps) {
  const combinedClassName = [styles.footerContainer, 'flex-row', className]
    .filter(Boolean)
    .join(' ');

  return (
    <footer className={combinedClassName}>
      <nav aria-label="Social media links">
        <Group component="ul" gap="sm" wrap="nowrap">
          {SOCIAL_LINKS.map((link) => (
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
                <img
                  className={styles.socialsIcon}
                  src={link.icon}
                  alt=""
                  width={24}
                  height={24}
                />
              </ActionIcon>
            </li>
          ))}
        </Group>
      </nav>
      <Text size="lg" c="dimmed">
        @GGihan
      </Text>
    </footer>
  );
}
