import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useReducedMotion } from '../hooks';

export default function Background() {
  const root = useRef(null);
  const grid = useRef(null);
  const reduced = useReducedMotion();

  useGSAP(() => {
    if (reduced) return;
    gsap.to(grid.current, {
      yPercent: 6,
      ease: 'none',
      scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 1.2 },
    });
    gsap.fromTo(
      '.thread-path',
      { strokeDashoffset: 1 },
      {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 1.2 },
      },
    );
  }, { scope: root, dependencies: [reduced] });

  return (
    <div className="bg-layer" ref={root} aria-hidden="true">
      <div className="bg-grid" ref={grid} />
      <span className="orb orb-one" />
      <span className="orb orb-two" />
      <span className="orb orb-three" />
      <svg className="thread" viewBox="0 0 100 1000" preserveAspectRatio="none">
        <path
          className="thread-path"
          d="M92 0 C 62 90, 18 120, 30 210 S 88 340, 58 440 S 12 580, 42 680 S 90 820, 52 1000"
          pathLength="1"
          strokeDasharray="1"
          fill="none"
        />
      </svg>
    </div>
  );
}
