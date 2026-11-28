import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { pick } from './data';

const refreshTriggers = () => ScrollTrigger.refresh();

const AppContext = createContext(null);

const readStored = (key) => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

export function AppProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const stored = readStored('portfolio-lang');
    return stored === 'ar' || stored === 'en' ? stored : 'en';
  });
  const [theme, setTheme] = useState(() => {
    const stored = readStored('portfolio-theme');
    return stored === 'light' ? 'light' : 'dark';
  });
  const [motionOn, setMotionOn] = useState(() => readStored('portfolio-motion') !== 'off');

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = lang === 'ar' ? 'أحمد طه — مطوّر فرونت إند' : 'Ahmed Taha — Front-end developer';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
      meta.content = lang === 'ar'
        ? 'بورتفوليو أحمد طه — مطوّر فرونت إند يبني تجارب ويب سريعة وواضحة ومليانة تفاصيل.'
        : 'Portfolio of Ahmed Taha — a front-end developer building fast, clear and detailed web experiences.';
    }
    const skip = document.querySelector('.skip-link');
    if (skip) skip.textContent = lang === 'ar' ? 'تخطَّ إلى المحتوى' : 'Skip to content';
    try {
      window.localStorage.setItem('portfolio-lang', lang);
    } catch {
      /* storage may be disabled */
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) themeColor.content = theme === 'light' ? '#f3f4f1' : '#101820';
    try {
      window.localStorage.setItem('portfolio-theme', theme);
    } catch {
      /* storage may be disabled */
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.motion = motionOn ? 'on' : 'off';
    try {
      window.localStorage.setItem('portfolio-motion', motionOn ? 'on' : 'off');
    } catch {
      /* storage may be disabled */
    }
    refreshTriggers();
  }, [motionOn]);

  const value = useMemo(() => ({
    lang, setLang, theme, setTheme, motionOn, setMotionOn, t: (v) => pick(v, lang),
  }), [lang, theme, motionOn]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
