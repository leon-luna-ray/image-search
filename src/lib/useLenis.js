import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const useLenis = () => {
  const start = () => {
    if (reducedMotion.matches) return;
    const lenis = new Lenis({ autoRaf: true, allowNestedScroll: true });
    return () => lenis.destroy();
  };

  useEffect(start, []);
};

export default useLenis;
