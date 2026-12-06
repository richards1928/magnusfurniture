import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgress } from '../ui/ScrollProgress';
import { CustomCursor } from '../ui/CustomCursor';

export function Layout() {
  const { pathname } = useLocation();
  const reduced = useReducedMotion();
  const isHome = pathname === '/';

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <motion.main
        key={pathname}
        initial={reduced ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
        style={{
          marginTop: isHome ? 0 : 'var(--nav-height)',
          flex: 1,
        }}
      >
        <Outlet />
      </motion.main>
      <Footer />
    </>
  );
}
