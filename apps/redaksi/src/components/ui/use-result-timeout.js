import {useLayoutEffect, useRef} from 'react';
import {useIsPresent} from 'motion/react';

const duration = 2000;

export function useResultTimeout(result, setResult) {
  const fill = useRef(null);
  const present = useIsPresent();

  useLayoutEffect(() => {
    if (!present || !result) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const easing = () => motion.matches ? 'steps(2, end)' : 'linear';
    const animation = fill.current.animate(
      [{transform: 'scaleX(1)'}, {transform: 'scaleX(0)'}],
      {duration, easing: easing(), fill: 'forwards'}
    );
    const onMotionChange = () => animation.effect.updateTiming({easing: easing()});
    motion.addEventListener('change', onMotionChange);
    const timer = window.setTimeout(() => setResult(''), duration);
    return () => {
      window.clearTimeout(timer);
      motion.removeEventListener('change', onMotionChange);
      animation.cancel();
    };
  }, [result, setResult, present]);

  return fill;
}
