import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { useApp } from '../context';
import { useReducedMotion } from '../hooks';
import { hero, roles, socials } from '../data';
import Magnetic from './Magnetic';
import SocialIcon from './SocialIcon';
import LogoMark from './LogoMark';

export default function Hero({ scrollTo }) {
  const { lang, t } = useApp();
  const reduced = useReducedMotion();
  const root = useRef(null);
  const nameRef = useRef(null);
  const roleRef = useRef(null);
  const [roleIndex, setRoleIndex] = useState(0);

  useGSAP(() => {
    const title = nameRef.current;
    title.textContent = t(hero.name);
    if (reduced) return undefined;
    const split = new SplitText(title, { type: 'words', mask: 'words' });
    split.words.forEach((word) => {
      word.style.display = 'inline-block';
      if (word.parentNode) word.parentNode.style.overflow = 'hidden';
    });
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
    tl.fromTo('[data-hero="eyebrow"]', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6 })
      .fromTo(split.words, { yPercent: 115, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.15, stagger: 0.13, ease: 'power3.out' }, '-=0.2')
      .fromTo('[data-hero="role"]', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.7 }, '-=0.55')
      .fromTo('[data-hero="desc"]', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.75 }, '-=0.42')
      .fromTo('[data-hero="actions"] > *', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.65, stagger: 0.1 }, '-=0.4')
      .fromTo('[data-hero="visual"]', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.95 }, '-=0.9')
      .fromTo('[data-hero="chip"]', { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.6, stagger: 0.11 }, '-=0.45');

    return () => split.revert();
  }, { scope: root, dependencies: [lang, reduced] });

  useEffect(() => {
    if (reduced) return undefined;
    const id = window.setInterval(() => setRoleIndex((index) => (index + 1) % roles[lang].length), 4200);
    return () => window.clearInterval(id);
  }, [lang, reduced]);

  useEffect(() => {
    if (reduced || !roleRef.current) return;
    gsap.fromTo(roleRef.current, { yPercent: 55, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.65, ease: 'power2.out' });
  }, [roleIndex, reduced]);

  return (
    <section className="hero" id="home" ref={root}>
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow" data-hero="eyebrow"><span className="eyebrow-line" />{t(hero.eyebrow)}</p>
          <h1 className="hero-title" ref={nameRef} aria-label={t(hero.name)} />
          <div className="hero-role" data-hero="role">
            <span className="role-marker" aria-hidden="true">↳</span>
            <span className="role-window"><span key={`${lang}-${roleIndex}`} ref={roleRef}>{roles[lang][roleIndex]}</span></span>
          </div>
          <p className="hero-desc" data-hero="desc">{t(hero.description)}</p>

          <div className="hero-actions" data-hero="actions">
            <Magnetic as="button" className="btn btn-primary" onClick={() => scrollTo('projects')}>
              <span>{t(hero.primary)}</span><i className="btn-glyph" aria-hidden="true">↗</i>
            </Magnetic>
            <Magnetic as="button" className="btn btn-quiet" onClick={() => scrollTo('contact')}>
              {t(hero.secondary)}
            </Magnetic>
          </div>

          <div className="hero-socials" role="group" aria-label={t({ ar: 'روابط التواصل', en: 'Social links' })}>
            {socials.map((item) => (
              <a key={item.name} href={item.href} target="_blank" rel="noreferrer" aria-label={item.name}><SocialIcon name={item.icon} /></a>
            ))}
          </div>
        </div>

        <div className="hero-visual" data-hero="visual" aria-hidden="true">
          <div className="portrait">
            <div className="portrait-grid" />
            <div className="portrait-mark"><LogoMark className="portrait-logo" /></div>
            <div className="portrait-ring" />
            <span className="orbit orbit-a" /><span className="orbit orbit-b" />
            <div className="availability"><span className="status-dot" />{t(hero.available)}</div>
            {hero.chips.map((chip, index) => (
              <div className={`float-chip chip-${index + 1}`} key={chip.text.en} data-hero="chip">
                <span>{chip.icon}</span>{t(chip.text)}
              </div>
            ))}
          </div>
        </div>
      </div>

      <button className="scroll-hint" type="button" onClick={() => scrollTo('about')}>
        <span className="hint-track"><span /></span>
        {t(hero.scroll)}
      </button>
    </section>
  );
}
