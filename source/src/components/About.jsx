import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { useApp } from '../context';
import { useReducedMotion } from '../hooks';
import { about } from '../data';
import SectionHeading from './SectionHeading';

export default function About() {
  const { lang, t } = useApp();
  const reduced = useReducedMotion();
  const root = useRef(null);
  const statementRef = useRef(null);

  useGSAP(() => {
    const statement = statementRef.current;
    statement.textContent = t(about.statement);

    root.current.querySelectorAll('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      if (reduced) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      const proxy = { value: 0 };
      gsap.to(proxy, {
        value: target,
        duration: 1.3,
        ease: 'power2.out',
        onUpdate: () => { el.textContent = `${Math.round(proxy.value)}${suffix}`; },
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });

    if (reduced) return undefined;
    const split = new SplitText(statement, { type: 'words', mask: 'words' });
    split.words.forEach((word) => {
      word.style.display = 'inline-block';
      if (word.parentNode) word.parentNode.style.overflow = 'hidden';
    });
    gsap.fromTo(split.words, { yPercent: 105, opacity: 0 }, {
      yPercent: 0,
      opacity: 1,
      duration: 0.7,
      stagger: 0.055,
      ease: 'expo.out',
      scrollTrigger: { trigger: statementRef.current, start: 'top 85%', once: true },
    });

    return () => split.revert();
  }, { scope: root, dependencies: [lang, reduced] });

  return (
    <section className="section section-about" id="about" ref={root}>
      <div className="container">
        <SectionHeading>{t(about.label)}</SectionHeading>
        <div className="about-layout">
          <div className="about-main">
            <h3 className="about-statement" ref={statementRef} aria-label={t(about.statement)} />
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph.en} data-reveal>{t(paragraph)}</p>
            ))}

            <div className="stats">
              {about.stats.map((stat) => (
                <div className="stat" key={stat.label.en}>
                  <strong><span data-count={stat.value} data-suffix={stat.suffix}>0</span></strong>
                  <small>{t(stat.label)}</small>
                </div>
              ))}
            </div>
          </div>

          <div className="principles">
            {about.principles.map((item) => (
              <article className="principle" key={item.number} data-reveal>
                <span className="principle-number">{item.number}</span>
                <span className="principle-icon" aria-hidden="true">{item.icon}</span>
                <div>
                  <h4>{t(item.title)}</h4>
                  <p>{t(item.text)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
