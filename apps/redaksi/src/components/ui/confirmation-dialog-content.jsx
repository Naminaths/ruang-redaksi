import {useRef} from 'react';
import {ClipboardList, Hourglass, X} from 'lucide-react';
import {AlertDialog} from '@base-ui/react/alert-dialog';
import {AnimatePresence, LazyMotion, domAnimation} from 'motion/react';
import * as m from 'motion/react-m';
import {usePrefersReducedMotion} from '../../lib/usePrefersReducedMotion';
import {ResultMark, SaveResultMark} from './result-mark';
import './confirmation-dialog.css';

export default function ConfirmationDialogContent({open, onClose, title, description, children, icon = ClipboardList, failure = false, result, setResult, busy = false, portalContainer, returnFocus}) {
  const popup = useRef(null);
  const reduceMotion = usePrefersReducedMotion();
  const transition = {duration: reduceMotion ? 0 : 0.2, ease: [0.22, 0.68, 0.25, 1]};
  const resting = {opacity: 1, y: 0, scale: 1};
  const hidden = {opacity: 0, y: reduceMotion ? 0 : 12, scale: reduceMotion ? 1 : 0.98};

  function initialFocus(interaction) {
    if (interaction === 'touch' || interaction === 'pen') return popup.current;
    return popup.current?.querySelector('[data-confirm-initial]') ??
      popup.current?.querySelector('[data-confirm-cancel]') ?? popup.current;
  }

  return <LazyMotion features={domAnimation}>
    <AlertDialog.Root open={open} onOpenChange={(next, details) => {
      if (!next && !busy) onClose();
      else if (!next) details.cancel();
    }}>
      <AnimatePresence>
        {open && <AlertDialog.Portal key="confirmation" keepMounted container={portalContainer}>
          <AlertDialog.Backdrop className="rr-confirm-backdrop"
            render={<m.div initial={{opacity: 0}} animate={{opacity: 1}} exit={{opacity: 0}} transition={transition}/>}/>
          <div className="rr-confirm-position">
            <AlertDialog.Popup ref={popup} className="rr-confirm-popup rr-result-card"
              data-result={busy ? 'saving' : failure ? 'failure' : 'confirm'} data-form-width={!failure || undefined}
              initialFocus={initialFocus} finalFocus={returnFocus}
              render={(props, state) => <m.div {...props} inert={!state.open || undefined}
                initial={hidden} animate={resting} exit={hidden} transition={transition}/>}>
              <header className="rr-confirm-heading">
                {failure && !busy && result
                  ? <SaveResultMark icon={X} result={result} setResult={setResult}/>
                  : <ResultMark icon={busy ? Hourglass : icon} saving={busy}/>}
                <AlertDialog.Title className="rr-result-title" aria-live="polite" aria-atomic="true">{busy ? 'Sedang menyimpan…' : title}</AlertDialog.Title>
                {description && !(failure && busy) && <AlertDialog.Description className="rr-result-description">{description}</AlertDialog.Description>}
              </header>
              {children}
            </AlertDialog.Popup>
          </div>
        </AlertDialog.Portal>}
      </AnimatePresence>
    </AlertDialog.Root>
  </LazyMotion>;
}
