import { NavLink } from 'react-router';
import styles from './MainNav.module.css';
// import Button from '../Button/Button';
import { HomeIcon } from 'lucide-react';
// import { useMediaQuery } from '@/hooks/userMediaQuery';

interface MainNavProps {
  className?: string;
}

export default function MainNav({ className }: MainNavProps) {
  const combinedClassName = [styles.navContainer, className]
    .filter(Boolean)
    .join(' ');

  // const isTablet = useMediaQuery('(max-width: 1023px)');
  // const isMobile = useMediaQuery('(max-width: 799px)');

  const navLinks = [
    { to: '/', label: 'Home', icon: HomeIcon, show: true },
    // { to: '/posts/new', label: 'Create', icon: PlusIcon, show: true },
  ];

  return (
    <nav className={combinedClassName}>
      <ul className={styles.menuList}>
        {navLinks
          .filter((link) => link.show)
          .map(({ to, label, icon: IconComponent }) => (
            <li key={label} className={styles.menuItem}>
              <NavLink to={to} className={styles.linkGroup} aria-label={label}>
                <IconComponent className={styles.linkIcon} aria-hidden="true" />
                <p className={styles.linkText}>{label}</p>
              </NavLink>
            </li>
          ))}
      </ul>
    </nav>
  );
}
