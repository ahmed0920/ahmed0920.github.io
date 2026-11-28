import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useApp } from '../context';
import { useReducedMotion } from '../hooks';
import { skills } from '../data';
import SectionHeading from './SectionHeading';

export default function Skills() {
  const { t } = useApp();
  const reduced = useReducedMotion();
  const root = useRef(null);

  useGSAP(() => {
    root.current.querySelectorAll('[data-level]').forEach((bar) => {
      const level = Number(bar.dataset.level) / 100;
      if (reduced) {
        bar.style.transform = `scaleX(${level})`;
        return;
      }
      gsap.fromTo(bar, { scaleX: 0 }, {
        scaleX: level,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: { trigger: bar, start: 'top 92%', once: true },
      });
    });
  }, { scope: root, dependencies: [reduced] });

  return (
    <section className="section section-dark" id="skills" ref={root}>
      <div className="container">
        <SectionHeading dark>{t(skills.label)}</SectionHeading>
        <p className="section-intro" data-reveal>{t(skills.intro)}</p>

        <div className="skills-grid">
          {skills.groups.map((group) => (
            <article className="skill-group" key={group.title.en} data-reveal>
              <h3>{t(group.title)}</h3>
              <div className="skill-list">
                {group.items.map((item) => (
                  <div className="skill" key={item.name}>
                    <div className="skill-top"><span>{item.name}</span><span>{item.level}%</span></div>
                    <div className="skill-track"><span data-level={item.level} /></div>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="tech-cloud" data-reveal>
          {skills.cloud.map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>
    </section>
  );
}
