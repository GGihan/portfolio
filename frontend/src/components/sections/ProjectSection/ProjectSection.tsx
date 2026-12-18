import { Stack, Title } from '@mantine/core';
import styles from './ProjectSection.module.css';
import { Fragment } from 'react/jsx-runtime';
import ProjectCard from '@/components/cards/ProjectCard/ProjectCard';
import { PROJECTS } from '@/assets/data/Project.data';

export default function ProjectSection() {
  return (
    <section id="projects" className={`${styles.projectSection} flex-row`}>
      <Stack className={styles.content} gap="xl">
        <Title order={2} fz={30}>
          Projects
        </Title>

        {PROJECTS.map((project, index) => (
          <Fragment key={project.title}>
            <ProjectCard project={project} />
            {/* {index < PROJECTS.length - 1 && <Divider />} */}
          </Fragment>
        ))}
      </Stack>
    </section>
  );
}
