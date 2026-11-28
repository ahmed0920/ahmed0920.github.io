import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useApp } from './context';
import { useReducedMotion } from './hooks';
import Background from './components/Background';
import Header from './components/Header';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const { lang } = useApp();
  const reduced = useReducedMotion();
  const lenisRef = useRef(null);
  const progressRef = useRef(null);

  useEffect(() => {
    if (reduced) return undefined;
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1.1,
      respectReducedMotion: false,
    });
    lenisRef.current = lenis;
    const onScroll = () => ScrollTrigger.update();
    const raf = (time) => lenis.raf(time * 1000);
    lenis.on('scroll', onScroll);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    return () => {
      lenis.off('scroll', onScroll);
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reduced]);

  useEffect(() => {
    if (document.fonts?.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, [lang]);

  const scrollTo = (id, { duration = 1.5 } = {}) => {
    const target = document.getElementById(id);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, {
        offset: id === 'home' ? 0 : -72,
        duration,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      });
    } else {
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };

  useGSAP(() => {
    ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (self) => {
        if (progressRef.current) progressRef.current.style.transform = `scaleX(${self.progress})`;
      },
    });

    if (reduced) return;
    gsap.utils.toArray('[data-reveal]').forEach((el, index) => {
      gsap.fromTo(el, { opacity: 0, y: 20 }, {
        opacity: 1,
        y: 0,
        duration: 1.25,
        ease: 'power2.out',
        delay: (index % 3) * 0.09,
        scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      });
    });

    gsap.utils.toArray('.section-heading').forEach((heading) => {
      gsap.fromTo(heading, { y: 12, opacity: 0.75 }, {
        y: 0,
        opacity: 1,
        ease: 'none',
        scrollTrigger: { trigger: heading, start: 'top 95%', end: 'top 62%', scrub: 1 },
      });
    });
  }, { dependencies: [reduced, lang] });

  return (
    <>
      <div className="scroll-progress" aria-hidden="true"><span ref={progressRef} /></div>
      <Background />
      <Header scrollTo={scrollTo} />
      <main id="main" tabIndex={-1}>
        <Hero key={`hero-${lang}`} scrollTo={scrollTo} />
        <Marquee />
        <About key={`about-${lang}`} />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer scrollTo={scrollTo} reduced={reduced} />
    </>
  );
}
