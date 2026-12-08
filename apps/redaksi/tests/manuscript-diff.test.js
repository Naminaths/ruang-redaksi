import {expect, test} from 'bun:test';
import {compareText, submissionText} from '../src/manuscript-diff.js';

test('membandingkan teks kiriman lama dan dokumen Tiptap tanpa menandai perubahan format', () => {
  const before = submissionText({manuscript:'Pasar\r\npagi'});
  const after = submissionText({manuscriptDoc:{type:'doc',content:[
    {type:'heading',attrs:{level:2},content:[{type:'text',text:'Pasar',marks:[{type:'bold'}]}]},
    {type:'paragraph',content:[{type:'text',text:'pagi'}]},
  ]}});
  expect(compareText(before, after).mode).toBe('equal');
});

test('perubahan mempertahankan teks asli dan baru termasuk tanda baca dan paragraf', () => {
  const before = 'Pasar buka pagi.\n\nHarga tetap.';
  const after = 'Pasar buka sore!\n\nHarga tetap.';
  const {changes} = compareText(before, after);
  expect(changes.filter(part => !part.added).map(part => part.value).join('')).toBe(before);
  expect(changes.filter(part => !part.removed).map(part => part.value).join('')).toBe(after);
  expect(changes.some(part => part.removed && part.value.includes('pagi'))).toBe(true);
  expect(changes.some(part => part.added && part.value.includes('sore'))).toBe(true);
});

test('perombakan besar tetap bisa dibaca utuh dari kedua versi', () => {
  const before = 'kata lama\n'.repeat(7500);
  const after = 'teks baru\n'.repeat(7500);
  const {changes} = compareText(before, after);
  expect(changes.filter(part => !part.added).map(part => part.value).join('')).toBe(before);
  expect(changes.filter(part => !part.removed).map(part => part.value).join('')).toBe(after);
});
