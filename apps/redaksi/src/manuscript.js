export function fromPlainText(text = '') {
  return {type: 'doc', content: (text ?? '').split(/\r\n|\r|\n/).map(line =>
    line ? {type: 'paragraph', content: [{type: 'text', text: line}]} : {type: 'paragraph'})};
}

export function manuscriptText(node) {
  if (node.type === 'text') return node.text;
  if (node.type === 'hardBreak') return '\n';
  const inline = node.type === 'paragraph' || node.type === 'heading';
  return (node.content ?? []).map(manuscriptText).join(inline ? '' : '\n');
}

export function secureLink(href) {
  if (typeof href !== 'string' || href.length > 3000 || !/^https:\/\//i.test(href)) return false;
  try { return new URL(href).protocol === 'https:'; } catch { return false; }
}

const blocks = ['paragraph', 'heading', 'bulletList', 'orderedList', 'blockquote'];
const children = {
  doc: blocks, blockquote: blocks, listItem: blocks, bulletList: ['listItem'], orderedList: ['listItem'],
  paragraph: ['text', 'hardBreak'], heading: ['text', 'hardBreak']
};

// Keep a canonical subset of the editor schema. Client-supplied DOM attributes never enter the stored document.
export function checkedManuscript(input) {
  function invalid() { throw Error('Periksa format isi naskah.'); }
  function clean(node, allowed, depth) {
    if (!node || depth > 32 || !allowed.includes(node.type)) invalid();
    const {type} = node;
    const result = {type};
    if (type === 'text' || type === 'hardBreak') {
      if (node.content !== undefined) invalid();
      if (type === 'text') {
        if (typeof node.text !== 'string' || !node.text.length) invalid();
        result.text = node.text;
      }
      if (node.marks !== undefined) {
        if (!Array.isArray(node.marks) || node.marks.length > 3) invalid();
        result.marks = node.marks.map(mark => {
          if (['bold', 'italic'].includes(mark?.type)) return {type: mark.type};
          if (mark?.type === 'link' && secureLink(mark.attrs?.href)) return {type: 'link', attrs: {href: mark.attrs.href}};
          return invalid();
        });
        if (new Set(result.marks.map(mark => mark.type)).size !== result.marks.length) invalid();
      }
      return result;
    }
    if (type === 'heading') {
      if (node.attrs?.level !== 2) invalid();
      result.attrs = {level: 2};
    }
    if (type === 'orderedList' && node.attrs?.start != null) {
      if (!Number.isSafeInteger(node.attrs.start) || node.attrs.start < 1) invalid();
      result.attrs = {start: node.attrs.start};
    }
    const content = node.content ?? [];
    if (!Array.isArray(content) || (!['paragraph','heading'].includes(type) && !content.length)) invalid();
    if (type === 'listItem' && content[0]?.type !== 'paragraph') invalid();
    if (content.length) result.content = content.map(child => clean(child, children[type], depth + 1));
    return result;
  }
  const doc = clean(input, ['doc'], 0);
  const text = manuscriptText(doc);
  if (!text.trim()) throw Error('Isi naskah sebelum mengirimnya.');
  if (text.length > 100_000) throw Error('Isi naskah maksimal 100.000 karakter.');
  return {doc, text};
}
