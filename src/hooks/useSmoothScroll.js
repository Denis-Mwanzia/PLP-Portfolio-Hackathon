import { useCallback } from 'react';

export const useSmoothScroll = () => {
  const scrollTo = useCallback((targetId, offset = 60) => {
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = window.innerWidth >= 768 ? offset : 0;
      const targetPosition = element.offsetTop - headerOffset;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
    }
  }, []);

  return scrollTo;
};

export default useSmoothScroll;
