import { easings } from './constants';

export const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easings.smoothOut } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.5, ease: easings.smoothOut } }
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};
