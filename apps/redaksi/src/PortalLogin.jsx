import {useEffect, useLayoutEffect, useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, Newspaper, Video} from 'lucide-react';
import {gsap} from 'gsap';
import {motion, useReducedMotion} from 'motion/react';
import {OfficeLogo} from './App.jsx';
import deskImage from './assets/meja-kerja.webp';
import './desk-login.css';

const desks = [
  {id: 'redaksi', title: 'Redaksi', detail: 'Liputan, naskah, dan publikasi', Icon: Newspaper},
  {id: 'studio', title: 'Studio', detail: 'Proyek, produksi, dan aset', Icon: Video},
];

function StudioSignIn() {
  const [phase, setPhase] = useState('checking');
  const [error, setError] = useState('');
  const outgoing = useRef(null);

  useEffect(() => {
    const check = new AbortController();
    let active = true;
    async function findSession() {
      try {
        const response = await fetch('/api/studio/snapshot', {
          credentials: 'same-origin', cache: 'no-store', signal: AbortSignal.any([check.signal, AbortSignal.timeout(10000)]),
        });
        await response.body?.cancel();
        if (!active) return;
        if (response.ok && response.headers.get('content-type')?.includes('application/json')) {
          window.location.replace('/studio/');
          return;
        }
      } catch {
        // The Google action can still start a fresh session if the session check fails.
      }
      if (active) setPhase('ready');
    }
    findSession();
    function resume(event) {if (event.persisted) setPhase('ready');}
    window.addEventListener('pageshow', resume);
    return () => {
      active = false;
      check.abort();
      outgoing.current?.abort();
      window.removeEventListener('pageshow', resume);
    };
  }, []);

  async function start() {
    if (outgoing.current || phase !== 'ready') return;
    const request = new AbortController();
    outgoing.current = request;
    setError('');
    setPhase('redirecting');
    try {
      const response = await fetch('/api/studio/google/start', {
        method: 'POST', credentials: 'same-origin', cache: 'no-store',
        headers: {'Content-Type': 'application/json'}, body: '{}',
        signal: AbortSignal.any([request.signal, AbortSignal.timeout(15000)]),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw Error(result.error || 'Login Studio belum dapat dimulai. Coba lagi.');
      const url = new URL(result.url);
      if (url.origin !== 'https://accounts.google.com') throw Error('Alamat login Google belum tersedia.');
      if (!request.signal.aborted) window.location.assign(url.href);
    } catch (cause) {
      if (!request.signal.aborted) {
        setError(cause instanceof TypeError || cause.name === 'TimeoutError'
          ? 'Google belum dapat dibuka. Periksa koneksi dan coba lagi.' : cause.message);
        setPhase('ready');
      }
    } finally {
      outgoing.current = null;
    }
  }

  if (phase === 'checking') return <p role="status">Memeriksa sesi Studio…</p>;
  return <>
    <button type="button" className="workdesk-google" onClick={start} disabled={phase === 'redirecting'}>
      <svg viewBox="0 0 48 48" width="20" height="20" aria-hidden="true">
        <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.7c3.9-3.6 6-8.8 6-15z"/>
        <path fill="#34A853" d="M24 44c5.4 0 9.9-1.8 13.2-4.8l-6.7-5.1c-1.8 1.2-4 1.9-6.5 1.9-5.2 0-9.7-3.5-11.3-8.2H5.8v5.3A20 20 0 0 0 24 44z"/>
        <path fill="#FBBC05" d="M12.7 27.8a12 12 0 0 1 0-7.6v-5.3H5.8a20 20 0 0 0 0 18.2l6.9-5.3z"/>
        <path fill="#EA4335" d="M24 12c2.9 0 5.4 1 7.4 2.9l5.6-5.6A18.7 18.7 0 0 0 24 4a20 20 0 0 0-18.2 10.9l6.9 5.3C14.3 15.5 18.8 12 24 12z"/>
      </svg>
      Masuk dengan Google
    </button>
    {phase === 'redirecting' && <p role="status">Membuka Google…</p>}
    {error && <p className="team-signin-error" role="alert">{error}</p>}
  </>;
}

export default function PortalLogin({localStudioUrl, previewAllowed, signingIn, children}) {
  const [selected, setSelected] = useState('');
  const [highlight, setHighlight] = useState('');
  const lastChoice = useRef('');
  const card = useRef(null);
  const scene = useRef(null);
  const reduced = useReducedMotion();
  const activeDesk = selected || highlight;

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      if (!reduced) gsap.from('.workdesk-image', {scale: 1.025, y: 4, duration: 0.55, ease: 'power2.out'});
    }, scene);
    return () => context.revert();
  }, [reduced]);
  useLayoutEffect(() => {
    const lights = scene.current.querySelectorAll('[data-light]');
    const tween = gsap.to(lights, {
      opacity: (_, el) => el.dataset.light === activeDesk ? 1 : 0,
      duration: reduced ? 0 : 0.18, ease: 'power1.out', overwrite: 'auto',
    });
    return () => tween.kill();
  }, [activeDesk, reduced]);
  useLayoutEffect(() => {
    if (!lastChoice.current) return;
    const target = selected ? 'h1' : '[data-choice="' + lastChoice.current + '"]';
    card.current.querySelector(target)?.focus({preventScroll: true});
  }, [selected]);

  function choose(id) {
    if (id === 'studio' && localStudioUrl) {
      window.location.assign(localStudioUrl);
      return;
    }
    lastChoice.current = id;
    setSelected(id);
    setHighlight('');
  }

  return <main className="workdesk-entry">
    <article ref={card} className="workdesk-card" data-step={selected ? 'login' : 'choose'} data-workspace={selected || undefined} aria-labelledby="workdesk-title">
      <div className="workdesk-brand"><OfficeLogo/></div>
      <div ref={scene} className="workdesk-scene" aria-hidden="true">
        <img className="workdesk-image" src={deskImage} alt=""/>
        {desks.map(({id}) => <span key={id} className="workdesk-light" data-light={id}/>)}
      </div>
      <section className="workdesk-actions">
        <motion.div key={selected || 'choose'} className="workdesk-step"
          initial={!reduced && !!lastChoice.current ? {opacity: 0, y: 5} : false}
          animate={{opacity: 1, y: 0}} transition={{duration: reduced ? 0 : 0.2, ease: 'easeOut'}}>
          <h1 id="workdesk-title" tabIndex={-1}>{selected
            ? 'Masuk ke Dashboard ' + desks.find(d => d.id === selected).title : 'Masuk ke ruang kerja'}</h1>
          {selected ? <div className="workdesk-login-actions">
            {selected === 'studio' ? <StudioSignIn/> : children}
            <button type="button" className="workdesk-back" disabled={selected === 'redaksi' && signingIn}
              onClick={() => setSelected('')}><ArrowLeft size={16} aria-hidden="true"/>Kembali pilih dashboard</button>
          </div> : <nav className="workdesk-choices" aria-label="Pilih dashboard">
            {desks.map(({id, title, detail, Icon}) => <motion.button key={id} type="button" className="workdesk-choice" data-choice={id}
              onClick={() => choose(id)} onFocus={() => setHighlight(id)} onBlur={() => setHighlight('')}
              onHoverStart={() => setHighlight(id)} onHoverEnd={() => setHighlight(
                document.activeElement?.matches(':focus-visible') ? document.activeElement.dataset.choice || '' : '')}
              whileTap={reduced ? undefined : {scale: 0.992}}>
              <span className="workdesk-choice-icon" aria-hidden="true"><Icon size={22} strokeWidth={1.65}/></span>
              <span className="workdesk-choice-copy"><strong>Dashboard {title}</strong><small>{detail}</small></span>
              <motion.span className="workdesk-arrow" aria-hidden="true" animate={{x: !reduced && highlight === id ? 3 : 0}} transition={{duration: 0.14}}>
                <ArrowRight size={18}/></motion.span>
            </motion.button>)}
          </nav>}
          {previewAllowed && <a className="team-demo-link" href="?mode=demo">Lihat demo dengan data contoh <ArrowRight size={16} aria-hidden="true"/></a>}
        </motion.div>
      </section>
    </article>
  </main>;
}
