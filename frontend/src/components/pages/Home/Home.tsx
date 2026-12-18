import { Stack } from '@mantine/core';
import styles from './Home.module.css';
import AboutSection from '@/components/sections/AboutSection/AboutSection';
import ProjectSection from '@/components/sections/ProjectSection/ProjectSection';

export default function Home() {
  return (
    <Stack flex={1} w="100%" align="center" gap="xxxl">
      <AboutSection />
      <ProjectSection />
    </Stack>
  );
}
