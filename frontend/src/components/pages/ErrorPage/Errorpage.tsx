import styles from './ErrorPage.module.css';
import { Link } from 'react-router';
import { ArrowLeftIcon } from 'lucide-react';
import { Text } from '@mantine/core';
import { Button } from '@mantine/core';

export default function ErrorPage() {
  return (
    <div className={`${styles.errorPage} flex-column`}>
      <Text size="2rem" fw="bold" ta="center">
        Oh no, this page doesn't exist!
      </Text>
      <Button
        component={Link}
        to="/"
        replace
        variant="subtle"
        color="zinc"
        aria-label="Return to home"
        title="Return to home"
      >
        <ArrowLeftIcon size={32} aria-hidden="true" />
      </Button>
    </div>
  );
}
