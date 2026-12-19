import {
  Badge,
  Button,
  Divider,
  Flex,
  Group,
  Image,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import styles from './ProjectCard.module.css';
import { TECH_ICONS } from '@/assets/data/TechIcons';
import { SiGithub } from 'react-icons/si';
import { ExternalLink } from 'lucide-react';
import { ProjectCarousel } from '@/components/ui/ProjectCarousel/ProjectCarousel';

interface ProjectCardProps {
  project: {
    title: string;
    description: string;
    images: string[];
    techStack: string[];
    githubUrl: string;
    liveUrl: string;
  };
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Stack gap={'xl'}>
      <Title order={3} fz="h2">
        {project.title}
      </Title>
      <Flex
        direction={{ base: 'column-reverse', md: 'row' }}
        gap={'lg'}
        align={{ base: 'stretch', md: 'center' }}
      >
        <Text
          flex={1}
          h="100%"
          fz={'lg'}
          maw="65ch"
          style={{ textWrap: 'pretty', whiteSpace: 'pre-line' }}
        >
          {project.description}
        </Text>

        {/* <Image
          className={styles.image}
          w={{ base: '100%', md: 500 }}
          src={project.image}
          alt={project.title}
        /> */}
        <ProjectCarousel
          classNameCarousel={styles.image}
          // w={{ base: '100%', md: 500 }}
          images={project.images}
          title={project.title}
        />
      </Flex>

      <Group gap="sm" wrap="wrap">
        {project.techStack.map((tech) => (
          <Badge
            key={tech}
            variant="light"
            color="zinc"
            size="lg"
            leftSection={TECH_ICONS[tech]}
          >
            {tech}
          </Badge>
        ))}
      </Group>

      <Group gap={'md'} ml="auto">
        <Button
          component="a"
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          variant="default"
          size="sm"
          leftSection={<SiGithub size={16} />}
        >
          GitHub
        </Button>

        <Button
          component="a"
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          size="sm"
          rightSection={<ExternalLink size={16} />}
        >
          Website
        </Button>
      </Group>

      <Divider />
    </Stack>
  );
}
