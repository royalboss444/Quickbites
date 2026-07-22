import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]); // Jab bhi URL ka path badlega, ye effect chalega

  return null; // Ye component kuch bhi screen par nahi dikhata
}

export default ScrollToTop;