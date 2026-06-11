import { useEffect, useState, useRef } from 'react';

export function useCountUp(end: number, duration = 1500) {
  const [count, setCount] = useState(0);
  const [element, setElement] = useState<HTMLElement | null>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!element || hasAnimated.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          hasAnimated.current = true;
          let startTime: number | null = null;

          const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);
            setCount(Math.floor(progress * end));

            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(end);
            }
          };

          requestAnimationFrame(animate);
          observer.unobserve(element);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(element);

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [element, end, duration]);

  return [count, setElement] as const;
}
