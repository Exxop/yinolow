import { useEffect, useState } from 'react';

const useIsMobile = (maxWidth = 500) => {
  const [isMobiles, setIsMobiles] = useState(window.innerWidth <= maxWidth);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= maxWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [maxWidth]);

  return isMobiles;
};

export default useIsMobile;