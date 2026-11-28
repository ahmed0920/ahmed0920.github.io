import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useApp } from '../context';
import { footer } from '../data';
import LogoMark from './LogoMark';

export default function Footer({ scrollTo }) {
  const { t } = useApp();
  const root = useRef(null);
  const topRef = useRef(null);

  useGSAP(() => {
    ScrollTrigger.create({
      start: 500,
      end: 'max',
      onEnter: () => topRef.current?.classList.add('visible'),
      onLeaveBack: () => topRef.current?.classList.remove('visible'),
    });
    if (window.scrollY > 500) topRef.current?.classList.add('visible');
  }, { scope: root });

  return (
    <>
      <footer className="footer" ref={root}>
        <div className="container footer-inner">
          <button className="logo footer-logo" type="button" onClick={() => scrollTo('home', { duration: 2.6 })} aria-label={t({ ar: 'الرئيسية', en: 'Home' })}>
            <LogoMark />
          </button>
          <p>{t(footer.made)} <span>© {new Date().getFullYear()} {t(footer.rights)}</span></p>
        </div>
      </footer>
      <button className="back-to-top" ref={topRef} type="button" onClick={() => scrollTo('home', { duration: 2.6 })} aria-label={t(footer.top)}>
        <span aria-hidden="true">↑</span>
      </button>
    </>
  );
}
