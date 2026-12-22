import { ActionIcon, Flex, Group, Stack, Text, Title } from '@mantine/core';
import styles from './AboutSection.module.css';
import portrait from '@/assets/images/portrait.jpeg?responsive';
import { SOCIAL_LINKS } from '@/assets/data/Skills.data';
import { ResponsiveImage } from '@/components/wrapper/ResponsiveImage/ResponsiveImage';

export default function AboutSection() {
  return (
    <section id="about" className={`${styles.aboutSection} flex-row`}>
      <Flex
        className={styles.content}
        direction={{ base: 'column', sm: 'row' }}
        align={{ base: 'flex-start', sm: 'center' }}
        gap="xxl"
      >
        <Stack className={styles.textContainer} flex={1} gap="lg">
          <Title order={1}>About Me</Title>
          <Text
            fz={'xl'}
            maw="65ch"
            style={{ textWrap: 'pretty', whiteSpace: 'pre-line' }}
          >
            {`Hey, I'm Cihan.
            A self-taught full-stack web developer with over a
            year of experience building modern web applications with
            React, TypeScript, Express, and Prisma.
            
            I started my journey through The Odin Project,
            focusing on fundamentals, architecture, and full-stack projects.

            Before transitioning into software development,
            I trained and worked as an industrial electronics technician for 7 years.

            That background gave me a strong foundation in systematic problem-solving, maintenance, testing, and high standards for safety and quality. 
            Those skills now help me build reliable, maintainable and secure software.`}
          </Text>
        </Stack>

        <Flex
          direction="column"
          align="center"
          gap="md"
          w={{ base: '100%', sm: 'auto' }}
        >
          <ResponsiveImage
            src={portrait}
            sizes="300px"
            w={300}
            h={300}
            radius="lg"
            alt="Portrait"
            priority
          />

          <nav aria-label="Social media links">
            <Group component="ul" gap="md" wrap="nowrap" justify="flex-end">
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
                      size={48}
                      variant="subtle"
                      color="zinc"
                    >
                      <Icon size={28} aria-hidden="true" />
                    </ActionIcon>
                  </li>
                );
              })}
            </Group>
          </nav>
        </Flex>
      </Flex>
    </section>
  );
}
