
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (reduceMotion || !('IntersectionObserver' in window)) return;

    const elements = document.querySelectorAll<HTMLElement>(
      'main section, main .service-card, main .project-grid > *, main .doc-card, main .timeline-step, main .two-col, main .contact-grid > *, main .cta-section'
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -30px 0px',
      }
    );

    elements.forEach((element, index) => {
      element.classList.add('scroll-reveal');

      element.style.setProperty(
        '--reveal-delay',
        `${(index % 4) * 90}ms`
      );

      const rect = element.getBoundingClientRect();

      if (rect.top < window.innerHeight * 0.9 && rect.bottom > 0) {
        element.classList.add('is-visible');
      } else {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
