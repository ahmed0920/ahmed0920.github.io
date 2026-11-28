import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useApp } from '../context';
import { nav } from '../data';
import LogoMark from './LogoMark';

export default function Header({ scrollTo }) {
  const { lang, setLang, theme, setTheme, motionOn, setMotionOn, t } = useApp();
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const lockRef = useRef(false);
  const unlockRef = useRef(null);

  const updateActive = () => {
    if (lockRef.current) return;
    const marker = window.innerHeight * 0.45;
    let current = nav[0].id;
    nav.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= marker) current = id;
    });
    setActive(current);
  };

  useEffect(() => () => window.clearTimeout(unlockRef.current), []);

  useGSAP(() => {
    ScrollTrigger.create({
      start: 40,
      end: 'max',
      onEnter: () => headerRef.current?.classList.add('scrolled'),
      onLeaveBack: () => headerRef.current?.classList.remove('scrolled'),
    });
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: updateActive,
      onRefresh: updateActive,
    });
    if (window.scrollY > 40) headerRef.current?.classList.add('scrolled');
    updateActive();
  }, []);

  const go = (id) => {
    setOpen(false);
    setActive(id);
    lockRef.current = true;
    window.clearTimeout(unlockRef.current);
    unlockRef.current = window.setTimeout(() => {
      lockRef.current = false;
      updateActive();
    }, 1700);
    scrollTo(id);
  };

  return (
    <header className="site-header" ref={headerRef}>
      <nav className="nav container" aria-label={t({ ar: 'التنقل الرئيسي', en: 'Main navigation' })}>
        <button className="logo" type="button" onClick={() => go('home')} aria-label={t({ ar: 'الرئيسية', en: 'Home' })}>
          <LogoMark />
        </button>

        <ul className={`nav-links ${open ? 'open' : ''}`} id="navLinks">
          {nav.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`nav-link ${active === item.id ? 'active' : ''}`}
                aria-current={active === item.id ? 'location' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  go(item.id);
                }}
              >
                {t(item.label)}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button
            className={`icon-btn motion-btn ${motionOn ? 'on' : 'off'}`}
            type="button"
            onClick={() => setMotionOn(!motionOn)}
            aria-pressed={motionOn}
            aria-label={t({ ar: motionOn ? 'إيقاف الحركة' : 'تشغيل الحركة', en: motionOn ? 'Turn motion off' : 'Turn motion on' })}
            title={t({ ar: motionOn ? 'الحركة شغّالة — اضغط للإيقاف' : 'الحركة متوقفة — اضغط للتشغيل', en: motionOn ? 'Motion on — click to pause' : 'Motion off — click to play' })}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="M2 12c2.2-4.6 4.4 4.6 6.6 0s4.4-4.6 6.6 0 4.4 4.6 6.6 0" />
            </svg>
          </button>
          <button
            className="icon-btn lang-btn"
            type="button"
            onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
            aria-label={t({ ar: 'تبديل اللغة', en: 'Switch language' })}
            title={t({ ar: 'تبديل اللغة', en: 'Switch language' })}
          >
            <span key={lang} className="lang-label">{lang === 'ar' ? 'EN' : 'ع'}</span>
          </button>
          <button
            className="icon-btn theme-btn"
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={t({ ar: 'تبديل المظهر', en: 'Toggle theme' })}
            title={t({ ar: 'تبديل المظهر', en: 'Toggle theme' })}
          >
            <svg className="icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" />
            </svg>
            <svg className="icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8z" />
            </svg>
          </button>
          <button
            className={`icon-btn menu-btn ${open ? 'open' : ''}`}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="navLinks"
            aria-label={t({ ar: open ? 'إغلاق القائمة' : 'فتح القائمة', en: open ? 'Close menu' : 'Open menu' })}
          >
            <span /><span />
          </button>
        </div>
      </nav>
    </header>
  );
}
