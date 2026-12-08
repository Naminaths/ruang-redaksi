import {createElement} from 'react';
import {BookOpen, ChevronDown} from 'lucide-react';
import {secureLink} from './manuscript.js';
import './manuscript.css';

const tags = {paragraph:'p', heading:'h3', bulletList:'ul', orderedList:'ol', listItem:'li', blockquote:'blockquote'};
function renderNode(node, key) {
  if (node.type === 'text' || node.type === 'hardBreak') {
    let child = node.type === 'text' ? node.text : <br key={key}/>;
    for (const mark of node.marks ?? []) {
      if (mark.type === 'bold') child = <strong key={key}>{child}</strong>;
      if (mark.type === 'italic') child = <em key={key}>{child}</em>;
      if (mark.type === 'link' && secureLink(mark.attrs?.href)) child = <a key={key} href={mark.attrs.href} rel="noreferrer" target="_blank">{child}</a>;
    }
    return child;
  }
  const tag = tags[node.type];
  return tag && createElement(tag, {key, start: node.type === 'orderedList' ? node.attrs?.start : undefined}, node.content?.map(renderNode));
}
export function ManuscriptView({doc, text}) {
  return <div className="ms-prose ms-reading-text">
    {doc?.type === 'doc' ? doc.content?.map(renderNode) : <p>{text}</p>}
  </div>;
}

export function ManuscriptReader({doc, text, version, initiallyOpen = false}) {
  return <details className="ms-reader" open={initiallyOpen}>
    <summary>
      <BookOpen size={18} aria-hidden="true"/>
      <span>Baca naskah versi {version}</span>
      <ChevronDown className="ms-reader-chevron" size={16} aria-hidden="true"/>
    </summary>
    <div className="ms-reader-page"><ManuscriptView doc={doc} text={text}/></div>
  </details>;
}
