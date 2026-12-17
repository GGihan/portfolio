import { Stack } from '@mantine/core';
import styles from './Home.module.css';

export default function Home() {
  return (
    <Stack flex={1} w="100%" align="center" gap="xxxl">
      <section className={`${styles.aboutSection} flex-row`}>
        <div className={styles.test}></div>
      </section>
      <div className={styles.test}></div>
      <div className={styles.test}></div>
    </Stack>
  );
}
