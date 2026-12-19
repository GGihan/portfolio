import { Badge, Group, Stack, Title } from '@mantine/core';
import { TECH_ICONS } from '@/assets/data/TechIcons';

interface CategoryCardProps {
  category: {
    name: string;
    skills: string[];
  };
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Stack gap="md">
      <Title order={3} fz="h3">
        {category.name}
      </Title>
      <Group gap="md" wrap="wrap">
        {category.skills.map((skill) => (
          <Badge
            key={skill}
            color="zinc"
            size="lg"
            radius="sm"
            leftSection={TECH_ICONS[skill]}
          >
            {skill}
          </Badge>
        ))}
      </Group>
    </Stack>
  );
}
