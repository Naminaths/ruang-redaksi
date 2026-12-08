import {createPortal} from 'react-dom';
import {AnimatePresence, LazyMotion} from 'motion/react';
import * as m from 'motion/react-m';
import {usePrefersReducedMotion} from '../../lib/usePrefersReducedMotion';
import {SaveResultMark} from './result-mark';
import './action-notice.css';

const loadFeatures = () => import('./smooth-tab-features').then(module => module.default);

export function ActionNotice({message, setMessage, container}) {
  const reduced = usePrefersReducedMotion();

  const hidden = {opacity: 0, y: reduced ? 0 : 7, scale: reduced ? 1 : .98};
  return createPortal(<LazyMotion features={loadFeatures}><AnimatePresence>
    {message && <div className="rr-notice-position" key={message}>
      <m.div className="rr-notice rr-result-card" data-result="success" initial={hidden} animate={{opacity: 1, y: 0, scale: 1}} exit={hidden}
        transition={{duration: reduced ? 0 : .18, ease: 'easeOut'}}>
        <SaveResultMark result={message} setResult={setMessage}/>
        <div role="status">
          <strong className="rr-result-title">Berhasil</strong>
          <span className="rr-result-description">{message}</span>
        </div>
      </m.div>
    </div>}
  </AnimatePresence></LazyMotion>, container?.current ?? document.body);
}
