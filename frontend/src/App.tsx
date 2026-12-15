import { Outlet, useLocation } from 'react-router';
import styles from './App.module.css';
import Header from './components/ui/Header/Header';
// import { useMediaQuery } from './hooks/userMediaQuery';
import { useEffect, useRef } from 'react';
import Footer from './components/ui/Footer/Footer';

function App() {
  // const isTablet = useMediaQuery('(max-width: 1023px)');
  // const isMobile = useMediaQuery('(max-width: 799px)');
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  // Reset scrollbar to start, when switching pages for main
  useEffect(() => {
    mainRef.current?.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className={styles.appShell}>
      <Header className={styles.header} />

      <main className={styles.main} ref={mainRef}>
        <Outlet />
      </main>

      <Footer className={styles.footer} />
    </div>
  );
}

export default App;
