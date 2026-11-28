import { useApp } from './context';

// Single source of truth: the in-app motion toggle in the header.
export function useReducedMotion() {
  const { motionOn } = useApp();
  return !motionOn;
}
