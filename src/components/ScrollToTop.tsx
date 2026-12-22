import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AOS from 'aos';

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    const timer = window.setTimeout(() => {
      AOS.refreshHard();
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return null;
}
