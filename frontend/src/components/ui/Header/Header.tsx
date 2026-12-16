import { ActionIcon, Button } from '@mantine/core';
import styles from './Header.module.css';
import { HdIcon } from 'lucide-react';

interface HeaderProps {
  className?: string;
}

export default function Header({ className }: HeaderProps) {
  const combinedClassName = [styles.headerContainer, 'flex-row', className]
    .filter(Boolean)
    .join(' ');

  return (
    <header className={combinedClassName}>
      <div className={`${styles.content} flex-row`}>
        <p className={styles.title}>Cihan Isikli</p>
        <Button variant="filled" color="red">
          Mantine is working
        </Button>
        <ActionIcon
          variant="filled"
          color="dark"
          size="xl"
          aria-label="Toggle HD"
        >
          <HdIcon></HdIcon>
        </ActionIcon>
      </div>
    </header>
  );
}
