import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useApp } from '../context';
import { useReducedMotion } from '../hooks';
import { experience } from '../data';
import SectionHeading from './SectionHeading';

export default function Experience() {
  const { t } = useApp();
  const reduced = useReducedMotion();
  const root = useRef(null);

  useGSAP(() => {
    if (reduced) return;
    gsap.fromTo('.timeline-progress', { scaleY: 0 }, {
      scaleY: 1,
      ease: 'none',
      scrollTrigger: { trigger: '.timeline', start: 'top 75%', end: 'bottom 80%', scrub: 0.5 },
    });
  }, { scope: root, dependencies: [reduced] });

  return (
    <section className="section section-experience" id="experience" ref={root}>
      <div className="container">
        <SectionHeading>{t(experience.label)}</SectionHeading>
        <div className="timeline">
          <div className="timeline-rail" aria-hidden="true"><span className="timeline-progress" /></div>
          {experience.items.map((item) => (
            <article className="timeline-item" key={item.title.en} data-reveal>
              <span className="timeline-dot" aria-hidden="true" />
              <span className="timeline-date">{t(item.date)}</span>
              <h3>{t(item.title)}</h3>
              <span className="timeline-place">{t(item.place)}</span>
              <p>{t(item.text)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
