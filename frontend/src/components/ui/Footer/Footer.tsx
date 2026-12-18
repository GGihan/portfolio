import styles from './Footer.module.css';
import { ActionIcon, Group, Text } from '@mantine/core';
import { SiGithub } from 'react-icons/si';
import { FaLinkedin } from 'react-icons/fa6';
// import { SiX } from 'react-icons/si';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    url: 'https://github.com/GGihan',
    icon: SiGithub,
    label: 'GitHub profile (opens in a new tab)',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/cihan-isikli',
    icon: FaLinkedin,
    label: 'LinkedIn homepage (opens in a new tab)',
  },
  // {
  //   name: 'X',
  //   url: 'https://x.com/',
  //   icon: SiX,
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
    <footer id="contact" className={combinedClassName}>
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
    </footer>
  );
}
