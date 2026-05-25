// src/utils/smoothScroll.ts
import { useRef } from "react";

export const useSmoothScroll = () => {
  const speed = 0.05;
  const offset = useRef(0);
  const raf = useRef<number | null>(null);

  const init = (jsScrollRef: HTMLDivElement | null) => {
    if (!jsScrollRef) return;

    const body = document.body;
    const height = jsScrollRef.getBoundingClientRect().height - 1;
    body.style.height = Math.floor(height) + "px";

    const smoothScroll = () => {
      offset.current += (window.pageYOffset - offset.current) * speed;
      jsScrollRef.style.transform = `translateY(-${offset.current}px) translateZ(0)`;

      raf.current = requestAnimationFrame(smoothScroll);
    };

    smoothScroll();

    // Cleanup function
    return () => {
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  };

  return { init };
};
