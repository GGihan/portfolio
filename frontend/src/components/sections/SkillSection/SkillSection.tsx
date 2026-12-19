import { Divider, Stack, Title } from '@mantine/core';
import styles from './SkillSection.module.css';
import CategoryCard from '@/components/cards/CategoryCard/CategoryCard';
import { SKILL_CATEGORIES } from '@/assets/data/Skills.data';
import { Fragment } from 'react/jsx-runtime';

export default function SkillSection() {
  return (
    <section id="skills" className={`${styles.skillSection} flex-row`}>
      <Stack className={styles.content} gap="lg">
        <Title order={2} fz={30}>
          Skills
        </Title>

        {SKILL_CATEGORIES.map((category, index) => (
          <Fragment key={category.name}>
            <CategoryCard category={category} />
            {index < SKILL_CATEGORIES.length - 1 && <Divider />}
          </Fragment>
        ))}
      </Stack>
    </section>
  );
}
