'use client';

import { ReactNode, useEffect, useRef, useState } from 'react';

import { usePageReady } from '@/context/PageReadyContext';

interface LazyRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export default function LazyReveal({
  children,
  className = '',
  delayMs = 0,
}: LazyRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const pageReady = usePageReady();

  useEffect(() => {
    if (!pageReady) return;

    const element = ref.current;
    if (!element) return;

    let observer: IntersectionObserver | null = null;

    const frame = requestAnimationFrame(() => {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer?.unobserve(element);
          }
        },
        { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
      );

      observer.observe(element);
    });

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, [pageReady]);

  return (
    <div
      ref={ref}
      className={`will-change-transform transition-all duration-[900ms] ease-out ${
        visible
          ? 'opacity-100 translate-y-0 scale-100'
          : 'opacity-0 translate-y-14 scale-[0.97]'
      } ${className}`}
      style={{ transitionDelay: visible ? `${delayMs}ms` : '0ms' }}
    >
      {children}
    </div>
  );
}
