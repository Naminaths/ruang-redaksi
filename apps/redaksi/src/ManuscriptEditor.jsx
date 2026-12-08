import {useEffect, useId, useImperativeHandle, useRef, useState} from 'react';
import {EditorContent, useEditor} from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import {Bold, Italic, List, ListOrdered, Quote, Link, Undo2, Redo2, MoreHorizontal, Pilcrow, ChevronDown, HardDrive, CircleCheck, CircleAlert} from 'lucide-react';
import {Toolbar, ToolbarGroup, ToolbarSeparator} from './components/tiptap-ui-primitive/toolbar';
import {draftKey, draftWriter, listDrafts} from './manuscript-drafts.js';
import {fromPlainText, secureLink} from './manuscript.js';
import {ManuscriptView} from './ManuscriptView.jsx';

const extensions = [StarterKit.configure({
  heading: {levels:[2]}, code: false, codeBlock: false, strike: false, horizontalRule: false, underline: false,
  link: {openOnClick:false, autolink:false, linkOnPaste:false, defaultProtocol:'https', isAllowedUri:secureLink}
})];
const clock = new Intl.DateTimeFormat('id-ID', {timeZone:'Asia/Jakarta', hour:'2-digit', minute:'2-digit'});

function Tool({icon: Icon, label, active, run, disabled}) {
  return <button type="button" className="ms-tool" aria-label={label} title={label} aria-pressed={active}
    disabled={disabled} onMouseDown={e=>e.preventDefault()} onClick={run}><Icon size={17} aria-hidden="true"/></button>;
}

function ManuscriptToolbar({editor}) {
  const [compact,setCompact] = useState(() => window.matchMedia('(max-width: 600px)').matches);
  const panelId = useId();
  useEffect(() => {
    const media = window.matchMedia('(max-width: 600px)');
    const resize = () => setCompact(media.matches);
    media.addEventListener('change', resize);
    return () => media.removeEventListener('change', resize);
  }, []);
  const [more,setMore] = useState(false);
  const [href,setHref] = useState(null);
  const [error,setError] = useState('');
  const cmd = () => editor.chain().focus();
  function link(remove) {
    if (!remove && !secureLink(href)) { setError('Gunakan alamat HTTPS lengkap.'); return; }
    const chain = cmd().extendMarkRange('link');
    if (remove) chain.unsetLink().run();
    else if (editor.state.selection.empty) chain.insertContent({type:'text', text:href, marks:[{type:'link',attrs:{href}}]}).run();
    else chain.setLink({href}).run();
    setHref(null);
  }
  return <>
    <Toolbar className="ms-tools" variant="floating" aria-label="Format naskah">
      <ToolbarGroup aria-label="Gaya teks" className="ms-block-style">
        <Pilcrow size={16} aria-hidden="true"/>
      <select aria-label="Gaya paragraf" value={editor.isActive('heading')?'heading':'paragraph'}
        onChange={e=>e.target.value==='heading'?cmd().setHeading({level:2}).run():cmd().setParagraph().run()}>
        <option value="paragraph">Paragraf</option><option value="heading">Subjudul</option>
      </select>
        <ChevronDown size={13} aria-hidden="true"/>
      </ToolbarGroup>
      <ToolbarSeparator/>
      <ToolbarGroup aria-label="Penekanan teks">
      <Tool icon={Bold} label="Tebal" active={editor.isActive('bold')} run={()=>cmd().toggleBold().run()}/>
      <Tool icon={Italic} label="Miring" active={editor.isActive('italic')} run={()=>cmd().toggleItalic().run()}/>
      </ToolbarGroup>
      {compact && <button type="button" className="ms-tool ms-more" aria-label="Lainnya" aria-controls={panelId} aria-expanded={more} onClick={()=>setMore(!more)}>
        <MoreHorizontal size={19}/></button>}
      {(!compact || more) && <div id={panelId} className="ms-extra">
        <ToolbarSeparator/>
        <ToolbarGroup aria-label="Struktur dan tautan">
        <Tool icon={List} label="Daftar berpoin" active={editor.isActive('bulletList')} run={()=>cmd().toggleBulletList().run()}/>
        <Tool icon={ListOrdered} label="Daftar bernomor" active={editor.isActive('orderedList')} run={()=>cmd().toggleOrderedList().run()}/>
        <Tool icon={Quote} label="Kutipan" active={editor.isActive('blockquote')} run={()=>cmd().toggleBlockquote().run()}/>
        <Tool icon={Link} label="Tautan" active={editor.isActive('link')} run={()=>{setHref(editor.getAttributes('link').href??'');setError('');}}/>
        </ToolbarGroup>
        <ToolbarSeparator/>
        <ToolbarGroup aria-label="Riwayat suntingan">
        <Tool icon={Undo2} label="Urungkan" disabled={!editor.can().undo()} run={()=>cmd().undo().run()}/>
        <Tool icon={Redo2} label="Ulangi" disabled={!editor.can().redo()} run={()=>cmd().redo().run()}/>
        </ToolbarGroup>
      </div>}
    </Toolbar>
    {href!==null && <div className="ms-link">
      <label>Alamat tautan HTTPS<input type="url" autoFocus value={href} onChange={e=>setHref(e.target.value)}
        onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();link(false);}if(e.key==='Escape'){e.preventDefault();e.stopPropagation();setHref(null);editor.commands.focus();}}}/></label>
      {error && <p role="alert">{error}</p>}
      <button type="button" onClick={()=>link(false)}>Terapkan tautan</button>
      {editor.isActive('link') && <button type="button" onClick={()=>link(true)}>Hapus tautan</button>}
      <button type="button" onClick={()=>{setHref(null);editor.commands.focus();}}>Batal</button>
    </div>}
  </>;
}

function WritingArea({scope, version, status, saved, initial, control, disabled, id, reload, onChange}) {
  const [state,setState] = useState({phase:saved?'saved':'clean', at:saved?.at});
  const [confirmDiscard,setConfirmDiscard] = useState(false);
  const [writer] = useState(()=>draftWriter(scope, version, status, saved, setState));
  const signature = useRef(null);
  const editor = useEditor({
    extensions, content:saved?.doc ?? initial, shouldRerenderOnTransaction:true,
    editorProps:{attributes:{class:'ms-prose ms-input',id,role:'textbox','aria-multiline':'true','aria-label':'Isi naskah yang dikirim'}},
    onUpdate:({editor})=>{
      const doc=editor.getJSON();
      if(signature.current) signature.current.value=JSON.stringify(doc);
      writer.edit(doc);
      onChange();
    }
  });
  useEffect(()=>{editor?.setEditable(!disabled, false);},[editor,disabled]);
  useEffect(()=>{
    const flush=()=>{if(writer.dirty)writer.flush().catch(()=>{});};
    const warn=e=>{if(writer.dirty){flush();e.preventDefault();e.returnValue='';}};
    document.addEventListener('visibilitychange',flush);
    window.addEventListener('beforeunload',warn);
    return ()=>{document.removeEventListener('visibilitychange',flush);window.removeEventListener('beforeunload',warn);flush();};
  },[writer]);
  useImperativeHandle(control,()=>editor && ({
    getDoc:()=>editor.getJSON(), flush:writer.flush, remove:writer.removeSubmitted,
    focus:()=>editor.commands.focus()
  }),[editor,writer]);
  if(!editor) return <p role="status">Memuat editor…</p>;
  const DraftIcon = state.phase === 'error' ? CircleAlert : state.phase === 'saved' ? CircleCheck : HardDrive;
  return <div className="ms-sheet">
    <div className="ms-editor" inert={disabled || undefined}>
      <ManuscriptToolbar editor={editor}/>
      <EditorContent editor={editor}/>
      <input type="hidden" ref={signature} name="manuscript" defaultValue={JSON.stringify(saved?.doc??initial)}/>
    </div>
    <div className="ms-draft" data-phase={state.phase}>
      <span role="status"><DraftIcon size={15} aria-hidden="true"/>{state.phase==='clean'?'Draf di perangkat ini':state.phase==='saving'?'Menyimpan draf…':
        state.phase==='saved'?'Draf tersimpan di perangkat ini · '+clock.format(state.at)+' WIB':
          'Draf belum tersimpan.'+(state.at?' Terakhir tersimpan '+clock.format(state.at)+' WIB.':'')}</span>
      {state.phase==='error' && <p role="alert">{state.error?.name==='DraftConflict'?state.error.message:'Periksa ruang penyimpanan browser dan coba lagi.'}
        {state.error?.name==='DraftConflict'?<button type="button" onClick={reload}>Muat draf terbaru</button>:
          <button type="button" onClick={()=>writer.flush().catch(()=>{})}>Coba lagi</button>}</p>}
      {state.phase==='saved' && !disabled && !confirmDiscard && <button type="button" onClick={()=>setConfirmDiscard(true)}>Buang draf</button>}
      {confirmDiscard && <div>Buang draf lokal dan kembali ke naskah tugas?
        <button type="button" onClick={()=>setConfirmDiscard(false)}>Simpan draf saya</button>
        <button type="button" onClick={async()=>{try{await writer.discard();reload();}catch(error){setState({...state,phase:'error',error});setConfirmDiscard(false);}}}>Ya, buang draf</button></div>}
    </div>
  </div>;
}

export default function ManuscriptEditor({scope, version, status, task, ...props}) {
  const [rows,setRows]=useState(null);
  const [error,setError]=useState(false);
  const [generation,setGeneration]=useState(0);
  const [latest,setLatest]=useState(false);
  function reload(){setRows(null);setError(false);setGeneration(g=>g+1);}
  useEffect(()=>{
    let current=true;
    listDrafts(scope).then(records=>{if(current)setRows(records);},()=>{if(current)setError(true);});
    return ()=>{current=false;};
  },[scope,generation]);
  if(error)return <div role="alert">Penyimpanan draf belum dapat dibuka. <button type="button" onClick={reload}>Coba lagi</button></div>;
  if(!rows)return <p role="status">Memuat draf…</p>;
  const key=draftKey(scope,version,status);
  const saved=rows.find(r=>r.key===key);
  const old=rows.filter(r=>r.key!==key);
  return <>
    {old.map(r=><details key={r.key}><summary>Lihat draf lama · versi {r.version} · {new Date(r.at).toLocaleDateString('id-ID')}</summary>
      <ManuscriptView doc={r.doc}/></details>)}
    {old.length>0 && !latest && !saved
      ? <button type="button" onClick={()=>setLatest(true)}>Buka versi terbaru</button>
      : <WritingArea key={key+'-'+generation} {...props} scope={scope} version={version} status={status} saved={saved}
          initial={task.manuscriptDoc??fromPlainText(task.manuscript)} reload={reload}/>}
  </>;
}
