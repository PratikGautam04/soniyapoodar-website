
"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
  formatWithoutComma?: boolean;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  end,
  duration = 2000,
  prefix = "",
  suffix = "",
  className = "",
  formatWithoutComma = false,
}) => {
  const [count, setCount] = useState(0);

  const elementRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    let animationFrameId: number | null = null;

    hasAnimated.current = false;
    setCount(0);

    // Respect reduced-motion accessibility settings.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || duration <= 0) {
      setCount(end);
      return;
    }

    // Start animation when the counter becomes visible.
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];

        if (!entry?.isIntersecting || hasAnimated.current) return;

        hasAnimated.current = true;
        observer.disconnect();

        let startTime: number | null = null;

        const animate = (currentTime: number) => {
          if (startTime === null) {
            startTime = currentTime;
          }

          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);

          // Smooth ease-out animation.
          const easedProgress = 1 - Math.pow(1 - progress, 3);

          const currentCount = Math.round(easedProgress * end);

          setCount(currentCount);

          if (progress < 1) {
            animationFrameId = requestAnimationFrame(animate);
          } else {
            setCount(end);
          }
        };

        animationFrameId = requestAnimationFrame(animate);
      },
      { threshold: 0.2 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();

      if (animationFrameId !== null) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [end, duration]);

  const formattedCount = formatWithoutComma
    ? count.toString()
    : count.toLocaleString();

  return (
    <span
      ref={elementRef}
      className={`tabular-nums inline-block ${className}`}
    >
      {prefix}
      {formattedCount}
      {suffix}
    </span>
  );
};
