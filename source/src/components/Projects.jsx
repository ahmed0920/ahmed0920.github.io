import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useApp } from '../context';
import { useReducedMotion } from '../hooks';
import { projects } from '../data';
import SectionHeading from './SectionHeading';

export default function Projects() {
  const { t } = useApp();
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState('all');
  const root = useRef(null);
  const gridRef = useRef(null);
  const visible = projects.items.filter((item) => filter === 'all' || item.category === filter);

  useGSAP(() => {
    if (reduced || !gridRef.current) return;
    gsap.fromTo(gridRef.current.children, { opacity: 0, y: 16 }, {
      opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out', overwrite: true,
    });
  }, { scope: root, dependencies: [filter, reduced] });

  return (
    <section className="section section-projects" id="projects" ref={root}>
      <div className="container">
        <SectionHeading>{t(projects.label)}</SectionHeading>
        <p className="section-intro" data-reveal>{t(projects.intro)}</p>

        <div className="filter-bar" role="group" aria-label={t({ ar: 'تصفية المشاريع', en: 'Filter projects' })}>
          {projects.filters.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`filter-btn ${filter === item.id ? 'active' : ''}`}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {t(item.label)}
            </button>
          ))}
        </div>

        <div className="projects-grid" ref={gridRef}>
          {visible.map((item) => (
            <article className="project-card" key={item.id}>
              <div className="project-shot">
                <img src={item.shot} alt="" loading="lazy" decoding="async" />
              </div>
              <div className="project-body">
                <div className="project-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <h3>{t(item.title)}</h3>
                <p>{t(item.text)}</p>
                <div className="project-links">
                  {item.demo && <a href={item.demo} target="_blank" rel="noreferrer">{t(projects.demo)}<span aria-hidden="true"> ↗</span></a>}
                  <a href={item.repo} target="_blank" rel="noreferrer">GitHub<span aria-hidden="true"> ↗</span></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
