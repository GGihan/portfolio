import { useHealthCheck } from '@/hooks/useHealthCheck';
import { Badge } from '@mantine/core';
import styles from './ProjectStatusBadge.module.css';

const STATUS_CONFIG = {
  idle: { label: 'Sleeping', color: 'gray' },
  checking: { label: 'Waking…', color: 'yellow' },
  online: { label: 'Online', color: 'teal' },
  offline: { label: 'Offline', color: 'red' },
} as const;

export function ProjectStatusBadge({
  healthUrl,
  enabled,
}: {
  healthUrl?: string;
  enabled: boolean;
}) {
  const status = useHealthCheck(healthUrl, enabled);

  if (!healthUrl) return null;

  const config = STATUS_CONFIG[status];

  return (
    <Badge
      className={status === 'checking' ? styles.checking : undefined}
      variant="dot"
      color={config.color}
      radius="md"
      size="md"
      classNames={{
        label: styles.label,
      }}
    >
      {config.label}
    </Badge>
  );
}
