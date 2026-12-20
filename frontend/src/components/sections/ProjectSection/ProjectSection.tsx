import { Divider, Stack, Title } from '@mantine/core';
import styles from './ProjectSection.module.css';
import ProjectCard from '@/components/cards/ProjectCard/ProjectCard';
import { PROJECTS } from '@/assets/data/Project.data';
import { useFirstInteraction } from '@/hooks/useFirstInteraction';

export default function ProjectSection() {
  const hasInteracted = useFirstInteraction();

  return (
    <section id="projects" className={`${styles.projectSection} flex-row`}>
      <Stack className={styles.content} gap="xl">
        <Title order={2} fz={30}>
          Projects
        </Title>

        <Divider />

        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.title}
            project={project}
            healthCheckEnabled={hasInteracted}
          />
        ))}
      </Stack>
    </section>
  );
}
