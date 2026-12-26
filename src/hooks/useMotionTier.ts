import { useSyncExternalStore } from 'react';

export type MotionTier = 'desktop' | 'mobile' | 'reduced';

const DESKTOP_QUERY = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';

const getTier = (): MotionTier => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return 'mobile';
  }
  if (window.matchMedia(REDUCED_QUERY).matches) return 'reduced';
  if (window.matchMedia(DESKTOP_QUERY).matches) return 'desktop';
  return 'mobile';
};

const subscribe = (onChange: () => void) => {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return () => {};
  }
  const desktopMq = window.matchMedia(DESKTOP_QUERY);
  const reducedMq = window.matchMedia(REDUCED_QUERY);
  desktopMq.addEventListener('change', onChange);
  reducedMq.addEventListener('change', onChange);
  return () => {
    desktopMq.removeEventListener('change', onChange);
    reducedMq.removeEventListener('change', onChange);
  };
};

export const useMotionTier = () => {
  const tier = useSyncExternalStore(subscribe, getTier, () => 'mobile' as MotionTier);
  return {
    tier,
    isDesktopRich: tier === 'desktop',
    isMobileLight: tier === 'mobile',
    isReduced: tier === 'reduced',
  };
};
