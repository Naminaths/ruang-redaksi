import {useRef, useState} from 'react';
import {RotateCcw} from 'lucide-react';
import {Button} from './button';
import {ConfirmationDialog} from './confirmation-dialog';

function failureReason(error) {
  if (error?.name === 'TimeoutError') return 'Layanan belum merespons. Coba lagi saat koneksi stabil.';
  if (error?.name === 'QuotaExceededError') return 'Ruang penyimpanan browser penuh.';
  if (/failed to fetch|networkerror|load failed/i.test(error?.message)) return 'Koneksi ke server terputus. Periksa koneksi internet Anda.';
  return error?.message || 'Penyimpanan tidak memberikan keterangan kesalahan.';
}

export function SaveForm({onSubmit, children, identifyWrite = false, ...props}) {
  const form = useRef(null);
  const submitter = useRef(null);
  const attempt = useRef(null);
  const pending = useRef(false);
  const [hasFailed, setHasFailed] = useState(false);
  const [failure, setFailure] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true;
    submitter.current = event.nativeEvent.submitter;
    setSubmitting(true);
    try {
      if (identifyWrite) {
        // The same draft can be retried even if the first response never arrived.
        const signature = JSON.stringify([submitter.current?.value, ...new FormData(event.currentTarget)]);
        if (attempt.current?.signature !== signature) attempt.current = {signature, id: crypto.randomUUID()};
      }
      await onSubmit(event, attempt.current?.id);
      attempt.current = null;
      setFailure('');
    } catch (cause) {
      setHasFailed(true);
      setFailure({reason: failureReason(cause)});
    } finally {
      pending.current = false;
      setSubmitting(false);
    }
  }

  function retry() {
    if (pending.current) return;
    const button = submitter.current;
    if (button && (!button.isConnected || button.disabled || button.form !== form.current)) {
      setFailure({reason: 'Data sudah berubah. Periksa tindakan yang masih tersedia.'});
      return;
    }
    form.current?.requestSubmit(button ?? undefined);
  }

  const standalonePending = submitting && !form.current?.closest('[role="alertdialog"]');

  return <>
    <form {...props} ref={form} onSubmit={submit} inert={submitting || undefined} aria-busy={submitting || undefined}>{children}</form>
    {(hasFailed || standalonePending) && <ConfirmationDialog open={Boolean(failure) || standalonePending} onClose={() => setFailure('')} busy={submitting}
      portalContainer={form.current?.closest('dialog') || undefined}
      returnFocus={() => submitter.current?.isConnected ? submitter.current : form.current?.querySelector('input, textarea, button')}
      failure result={failure} setResult={setFailure} title="Perubahan gagal disimpan" description={failure?.reason}>
      {failure && <div className="rr-confirm-actions">
        <Button type="button" disabled={submitting} onClick={retry}><RotateCcw aria-hidden="true" size={16}/>{submitting ? 'Menyimpan…' : 'Coba lagi'}</Button>
      </div>}
    </ConfirmationDialog>}
  </>;
}
