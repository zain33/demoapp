import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Scroll to the top on every route change, unless the URL carries a hash
 * such as /contact#quote. Then wait for the lazily loaded page to render the
 * target and scroll to it instead.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      const t = setTimeout(() => window.scrollTo(0, 0), 0);
      return () => clearTimeout(t);
    }

    let tries = 0;
    let timer;
    const id = decodeURIComponent(hash.slice(1));
    const seek = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else if (tries++ < 20) {
        timer = setTimeout(seek, 100);
      }
    };
    timer = setTimeout(seek, 0);
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
