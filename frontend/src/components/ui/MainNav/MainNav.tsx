// import styles from './MainNav.module.css';
import { Box, NavLink, Stack, type BoxProps } from '@mantine/core';
import { NavLink as RouterNavLink, useLocation } from 'react-router';
import { HomeIcon } from 'lucide-react';
// import { useMediaQuery } from '@/hooks/userMediaQuery';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface MainNavProps extends BoxProps {}

const NAV_LINKS = [
  { to: '/', label: 'Home', icon: HomeIcon, show: true },
  // { to: '/posts/new', label: 'Create', icon: PlusIcon, show: true },
];

export default function MainNav({ className, ...others }: MainNavProps) {
  const { pathname } = useLocation();
  // const isTablet = useMediaQuery('(max-width: 1023px)');
  // const isMobile = useMediaQuery('(max-width: 799px)');

  return (
    <Box component="nav" className={className} {...others}>
      <Stack component="ul" gap="xs">
        {NAV_LINKS.filter((link) => link.show).map(
          ({ to, label, icon: IconComponent }) => (
            <li key={label}>
              <NavLink
                component={RouterNavLink}
                to={to}
                label={label}
                active={pathname === to}
                variant="light"
                leftSection={<IconComponent size={20} aria-hidden="true" />}
                aria-label={label}
                bdrs="md"
              />
            </li>
          ),
        )}
      </Stack>
    </Box>
  );
}
