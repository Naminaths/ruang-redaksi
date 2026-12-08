import {expect,test} from 'bun:test';
import {submitProposal,decideProposal} from '../src/liputan.js';
test('usulan memerlukan identitas, judul dan alasan',()=>{
  expect(()=>submitProposal('resti','  ','alasan')).toThrow();
  expect(()=>submitProposal('lain','Judul','alasan')).toThrow();
  expect(submitProposal('gigih',' Pasar ',' Wawancara ').title).toBe('Pasar');
});
test('keputusan Widi tercatat sekali dan penolakan tidak membuat proyek',()=>{
  const row=submitProposal('nayu','Liputan pasar','Perubahan harga');
  expect(()=>decideProposal(row,'nayu','approved','Catatan')).toThrow();
  expect(()=>decideProposal(row,'widi','approved','  ')).toThrow();
  const approved=decideProposal(row,'widi','approved','Lanjutkan');
  expect(approved.project.proposalId).toBe(row.id);
  expect(decideProposal(approved,'widi','approved','Lanjutkan')).toBe(approved);
  expect(()=>decideProposal(approved,'widi','rejected','Batal')).toThrow();
  expect(decideProposal(row,'widi','rejected','Perlu sumber')).toMatchObject({project:null,note:'Perlu sumber'});
});
import {assignTask} from '../src/liputan.js';
test('penugasan terikat pada proyek disetujui, satu PIC dan hasil yang diminta',()=>{
  const row=submitProposal('resti','Pasar','Liputan');
  const fields={id:'t1',owner:'nayu',title:'Tulis artikel',output:'Naskah 500 kata',due:'2026-12-03',time:'15:30',kind:'naskah'};
  expect(()=>assignTask(row,'widi',fields)).toThrow();
  const approved=decideProposal(row,'widi','approved','Lanjut');
  expect(()=>assignTask(approved,'resti',fields)).toThrow();
  for(const bad of [{owner:'lain'},{due:'2026-02-30'},{time:'24:00'},{output:'  '}]){
    expect(()=>assignTask(approved,'widi',{...fields,...bad})).toThrow();
  }
  const assigned=assignTask(approved,'widi',fields);
  expect(assigned.project.tasks[0]).toMatchObject({projectId:row.id,body:fields.output,owner:'nayu',due:fields.due});
  expect(assignTask(assigned,'widi',fields).project.tasks).toHaveLength(1);
  expect(assignTask(assigned,'widi',{...fields,id:'t2',owner:'gigih'}).project.tasks).toHaveLength(2);
});
