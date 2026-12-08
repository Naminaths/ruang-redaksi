import {useLayoutEffect, useRef, useState} from 'react';
import {animate} from 'motion/mini';
import {Check, Hourglass} from 'lucide-react';
import {usePrefersReducedMotion} from '../../lib/usePrefersReducedMotion';
import {useResultTimeout} from './use-result-timeout';
import './result-card.css';

// A save dialog and its outcome can live in separate React portals. Keep the
// outgoing icon available for the render that replaces it, within the same dialog.
const savingMarks = new WeakMap();
const hostFor = element => element.closest('dialog') ?? document.body;

export function ResultMark({icon: Icon = Check, saving = false}) {
  const mark = useRef(null);
  useLayoutEffect(() => {
    if (!saving) return;
    const element = mark.current;
    const host = hostFor(element);
    savingMarks.set(host, element);
    return () => {
      requestAnimationFrame(() => {
        if (savingMarks.get(host) === element) savingMarks.delete(host);
      });
    };
  }, [saving]);
  return <span ref={mark} className="rr-result-mark" aria-hidden="true">
    <Icon size={30} strokeWidth={2.6}/>
  </span>;
}

export function SaveResultMark({icon: Icon = Check, result, setResult}) {
  const mark = useRef(null);
  const outgoing = useRef(null);
  const incoming = useRef(null);
  const [visible, setVisible] = useState(null);
  const reduced = usePrefersReducedMotion();
  const ready = visible === result;

  useLayoutEffect(() => {
    if (ready || !result) return;
    if (reduced) { setVisible(result); return; }
    const options = {duration: .24, ease: [0.22, 0.68, 0.25, 1]};
    const hasHourglass = savingMarks.has(hostFor(mark.current));
    const fadeOut = hasHourglass && animate(outgoing.current, {
      opacity: [1, 0], transform: ['scale(1)', 'scale(.9)']
    }, options);
    const fadeIn = animate(incoming.current, {
      opacity: [0, 1], transform: ['scale(.9)', 'scale(1)']
    }, {...options, onComplete: () => setVisible(result)});
    return () => { if (fadeOut) fadeOut.cancel(); fadeIn.cancel(); };
  }, [ready, reduced, result]);

  return <>
    <span ref={mark} className="rr-result-mark rr-outcome-mark" aria-hidden="true">
      {!ready && <span ref={outgoing} className="rr-outgoing-icon"><Hourglass size={30} strokeWidth={2.6}/></span>}
      <span ref={incoming} className="rr-incoming-icon"><Icon size={30} strokeWidth={2.6}/></span>
    </span>
    {ready && <ResultCountdown result={result} setResult={setResult}/>}
  </>;
}

function ResultCountdown({result, setResult}) {
  const fill = useResultTimeout(result, setResult);
  return <div className="rr-result-countdown" aria-hidden="true">
    <span ref={fill}/>
  </div>;
}
