import {test, expect} from 'bun:test';
import {makeReport, reportCsv, weekRange} from '../src/report.js';

test('satu baris per tugas dan produk dihitung dari tanggal tayang aktual', () => {
  const [start,end]=weekRange('2027-01-01');
  expect([start,end]).toEqual(['2026-12-28','2027-01-03']);
  const task={id:'a',title:'=Judul, "A"',project:'Pasar',owner:'resti',status:'active',version:1,due:end,allocations:[start,end],sharedWith:[]};
  const other={...task,id:'b',title:'Foto',due:'2027-01-04',allocations:[],products:[{title:'Galeri',channel:'Website',published:{date:start,url:'https://contoh.id'}}]};
  const report=makeReport([task,other],'widi',start,end,'RESTI','active');
  expect(report.work.map(x=>x.task.id)).toEqual(['a']);
  expect(report.products.length).toBe(1);
  expect(makeReport([task],'widi',start,start,'Pasar','').work.length).toBe(1);
  expect(makeReport([task],'widi',start,end,'','review').work.length).toBe(0);
  expect(makeReport([other],'gigih',start,end,'','').products.length).toBe(0);
  const csv=reportCsv(report);
  expect(csv).toContain("'=Judul, \"\"A\"\"");
  expect(csv).toContain('Galeri');
});
