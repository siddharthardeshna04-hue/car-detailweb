import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollHandler() {
  const { pathname, hash } = useLocation();
  // We use a ref to remember what the LAST page was
  const lastPathname = useRef(pathname);

  useEffect(() => {
    if (hash) {
      // Check if we are navigating within the same page or coming from a new one
      const isSamePage = lastPathname.current === pathname;
      
      setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          // Smooth scroll for same page, instant jump for cross-page navigation
          element.scrollIntoView({ 
            behavior: isSamePage ? 'smooth' : 'auto' 
          });
        }
      }, 100);
    } else {
      // If no hash, jump to the top of the page instantly
      window.scrollTo(0, 0);
    }
    
    // Update the ref to the current page after scrolling is handled
    lastPathname.current = pathname;
  }, [pathname, hash]);

  return null;
}