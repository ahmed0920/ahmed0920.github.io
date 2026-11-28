import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { createRoot } from 'react-dom/client';
import App from './App';
import { AppProvider } from './context';
import './styles.css';

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

createRoot(document.getElementById('root')).render(
  <AppProvider>
    <App />
  </AppProvider>,
);
