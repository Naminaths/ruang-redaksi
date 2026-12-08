import {diffLines, diffWordsWithSpace} from 'diff';
import {manuscriptText} from './manuscript.js';

export function submissionText(entry) {
  const text = entry.manuscriptDoc?.type === 'doc' ? manuscriptText(entry.manuscriptDoc) : entry.manuscript;
  return text.replace(/\r\n?/g, '\n');
}

export function compareText(before, after) {
  if (before === after) return {mode: 'equal', changes: []};
  const limits = {maxEditLength: 450, timeout: 60};
  const words = diffWordsWithSpace(before, after, limits);
  if (words) return {mode: 'words', changes: words};
  const lines = diffLines(before, after, limits);
  if (lines) return {mode: 'lines', changes: lines};
  return {mode: 'whole', changes: [{removed: true, value: before}, {added: true, value: after}]};
}
