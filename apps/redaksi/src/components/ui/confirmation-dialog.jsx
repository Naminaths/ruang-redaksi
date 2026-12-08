import {lazy, Suspense} from 'react';

const DialogContent = lazy(() => import('./confirmation-dialog-content'));

export function ConfirmationDialog(props) {
  return <Suspense fallback={props.open ? <p role="status">Memuat dialog…</p> : null}>
    <DialogContent {...props}/>
  </Suspense>;
}
