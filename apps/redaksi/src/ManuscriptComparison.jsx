import {useId, useMemo, useRef, useState} from 'react';
import {ChevronDown, ChevronUp, GitCompareArrows} from 'lucide-react';
import {compareText, submissionText} from './manuscript-diff.js';

function NavigableChanges({changes, mode}) {
  const [current, setCurrent] = useState(-1);
  const panel = useRef(null);
  const nav = useRef(null);
  const textId = useId();
  const stops = useMemo(() => changes.flatMap((part, index) => part.added || part.removed ? [index] : []), [changes]);
  const active = stops[current];
  const part = changes[active];

  function jump(next) {
    if (next < 0 || next >= stops.length) return;
    const mark = panel.current.querySelector('[data-change="' + stops[next] + '"]');
    const dialog = mark.closest('.rd-detail');
    const header = dialog.querySelector('.rd-detail-head');
    const offset = mark.getBoundingClientRect().top - header.getBoundingClientRect().bottom - nav.current.offsetHeight - 12;
    setCurrent(next);
    dialog.scrollBy({top: offset, behavior: 'instant'});
  }

  return <>
    <div ref={nav} className="ms-change-nav" role="group" aria-label="Navigasi perubahan">
      <span role="status" aria-atomic="true">
        {part ? (current + 1) + ' dari ' + stops.length : stops.length + ' perubahan'}
        {part && <span className="sr-only">. {part.added ? 'Ditambahkan' : 'Dihapus'}: {part.value.slice(0, 100)}</span>}
      </span>
      <div className="ms-change-buttons">
        <button type="button" aria-label="Perubahan sebelumnya" aria-controls={textId} aria-disabled={current <= 0}
          onClick={() => jump(current - 1)}><ChevronUp size={16} aria-hidden="true"/>Sebelumnya</button>
        <button type="button" aria-label="Perubahan berikutnya" aria-controls={textId} aria-disabled={current === stops.length - 1}
          onClick={() => jump(current + 1)}>Berikutnya<ChevronDown size={16} aria-hidden="true"/></button>
      </div>
    </div>
      <div ref={panel} id={textId} className="ms-prose ms-reading-text ms-diff" data-mode={mode}>
        {changes.map((part, index) => {
          if (!part.added && !part.removed) return part.value;
          const Tag = part.added ? 'ins' : 'del';
          return <Tag key={index} data-change={index} aria-current={index === active ? "true" : undefined} className={part.added ? 'ms-add' : 'ms-remove'}>
            <span className="sr-only">{part.added ? 'Awal tambahan. ' : 'Awal penghapusan. '}</span>
            {part.value}<span className="sr-only">{part.added ? ' Akhir tambahan. ' : ' Akhir penghapusan. '}</span>
          </Tag>;
        })}
      </div>
  </>;
}

const changeFilters = [
  {value: 'all', label: 'Semua perubahan', emptyReason: 'Isi teks kedua versi sama.'},
  {value: 'added', label: 'Ditambahkan', emptyReason: 'Tidak ada teks baru.'},
  {value: 'removed', label: 'Dihapus', emptyReason: 'Tidak ada teks yang dihapus.'},
];

function ComparisonBody({versions}) {
  const id = useId();
  const [preferredFilter, setPreferredFilter] = useState('all');
  const [baseVersion, setBaseVersion] = useState(null);
  const [targetVersion, setTargetVersion] = useState(null);
  const target = versions.find(entry => entry.version === targetVersion) ?? versions[0];
  const older = versions.filter(entry => entry.version < target.version);
  const base = older.find(entry => entry.version === baseVersion) ?? older[0];
  const before = submissionText(base);
  const after = submissionText(target);
  const {mode, changes} = useMemo(() => compareText(before, after), [before, after]);

  const added = changes.filter(part => part.added).length;
  const removed = changes.filter(part => part.removed).length;
  const counts = {all: added + removed, added, removed};
  const filter = counts[preferredFilter] > 0 ? preferredFilter : 'all';

  const visibleChanges = useMemo(() => {
    if (filter === 'added') return changes.filter(part => !part.removed);
    if (filter === 'removed') return changes.filter(part => !part.added);
    return changes;
  }, [changes, filter]);

  return <div className="ms-compare-body">
    <div className="ms-compare-fields">
      <div>
        <label htmlFor={id + '-base'}>Versi awal</label>
        <select id={id + '-base'} value={base.version} onChange={event => setBaseVersion(Number(event.target.value))}>
          {older.map(entry => <option key={entry.version} value={entry.version}>Versi {entry.version}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor={id + '-target'}>Versi pembanding</label>
        <select id={id + '-target'} value={target.version} onChange={event => setTargetVersion(Number(event.target.value))}>
          {versions.slice(0, -1).map(entry => <option key={entry.version} value={entry.version}>Versi {entry.version}</option>)}
        </select>
      </div>
    </div>
    <fieldset className="ms-change-filter" disabled={mode === 'equal'}>
      <legend>Jenis perubahan</legend>
      <div className="ms-filter-options">
        {changeFilters.map(({value, label, emptyReason}) => {
          const empty = counts[value] === 0;
          const reasonId = id + '-reason-' + value;
          return <div key={value} className="ms-filter-option">
            <label data-kind={value}>
              <input type="radio" name={id + '-filter'} value={value} disabled={empty}
                aria-describedby={empty ? reasonId : undefined}
                checked={!empty && filter === value} onChange={() => setPreferredFilter(value)}/>
              <span>{label}</span>
              <span className="ms-filter-count">{counts[value]}<span className="sr-only"> bagian</span></span>
            </label>
            {empty && <p id={reasonId} className="ms-filter-reason">{emptyReason}</p>}
          </div>;
        })}
      </div>
    </fieldset>
    <p className="sr-only" role="status">Perbandingan versi {base.version} dengan versi {target.version}.
      {mode === 'equal' ? ' Teks kedua versi sama.' : ' Perubahan teks tersedia.'}</p>
    {mode === 'equal' ? <p className="ms-compare-empty">Teks kedua versi sama.</p> : <>
      {mode === 'lines' && <p>Perubahan besar ditampilkan per baris.</p>}
      {mode === 'whole' && filter === 'all' && <p>Perubahan besar. Teks kedua versi ditampilkan utuh.</p>}
      <NavigableChanges key={[base.version, target.version, filter].join('-')} changes={visibleChanges} mode={mode}/>
    </>}
  </div>;
}

export function ManuscriptComparison({entries}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const versions = entries.filter(entry => entry.manuscriptDoc?.type === 'doc' || typeof entry.manuscript === 'string');
  if (versions.length < 2) return null;
  return <div className="ms-compare">
    <button type="button" className="ms-compare-trigger" aria-expanded={open} aria-controls={id}
      onClick={() => setOpen(!open)}><GitCompareArrows size={17} aria-hidden="true"/>Bandingkan versi</button>
    <div id={id} hidden={!open}>{open && <ComparisonBody versions={versions}/>}</div>
  </div>;
}
