import { useEffect, useState } from 'react';

/**
 * A custom hook to observe when an element enters the viewport.
 * @param {React.RefObject} elementRef - The ref of the element to observe.
 * @param {object} options - IntersectionObserver options (threshold, root, rootMargin).
 * @returns {boolean} - Whether the element is currently intersecting.
 */
const useIntersectionObserver = (elementRef, { threshold = 0.1, root = null, rootMargin = '0px' } = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    // Fallback for server-side rendering or older browsers
    if (!element || !('IntersectionObserver' in window)) {
      // If not supported, we can default to making it visible.
      if (!isIntersecting) setIsIntersecting(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // We only want to trigger this once.
        if (entry.isIntersecting) {
          setIsIntersecting(true);
          observer.unobserve(element); // Stop observing after it's visible
        }
      },
      { threshold, root, rootMargin }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [elementRef, threshold, root, rootMargin]);

  return isIntersecting;
};

export default useIntersectionObserver;