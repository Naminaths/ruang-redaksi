import {test,expect} from 'bun:test';
import {calendarEvent, deadlineIcs, googleEventLink, isReporterAssignment, syncDeadline} from '../src/reporterCalendar.js';

const task={id:'abc',projectId:'p',owner:'resti',title:'Pasar & kota, pagi',due:'2026-12-05',time:'00:10'};

test('acara reporter pada tenggat WIB serta pilihan manual tanpa OAuth', () => {
  expect(isReporterAssignment(task,'gigih')).toBe(false);
  expect(isReporterAssignment({...task,projectId:null},'resti')).toBe(false);
  expect(isReporterAssignment({...task,owner:'nayu'},'nayu')).toBe(false);
  const event=calendarEvent(task);
  expect(event.reminders).toEqual({useDefault:false,overrides:[1440,720,60].map(minutes=>({method:'popup',minutes}))});
  const link=new URL(googleEventLink(task));
  expect(link.origin).toBe('https://calendar.google.com');
  expect(link.searchParams.get('text')).toBe(event.summary);
  expect(link.searchParams.get('dates')).toBe('20261204T171000Z/20261204T171500Z');
  expect(link.searchParams.get('stz')).toBe('Asia/Jakarta');
  const file=deadlineIcs(task);
  expect(file).toContain('DTSTART:20261204T171000Z');
  expect(file.match(/BEGIN:VALARM/g)).toHaveLength(3);
  expect(file.match(/TRIGGER:-PT\d+M/g)).toEqual(['TRIGGER:-PT1440M','TRIGGER:-PT720M','TRIGGER:-PT60M']);
});

test('pengiriman ulang memakai ID yang sama dan memeriksa acara yang sudah ada',async()=>{
  const calls=[];
  const request=async(url,options)=>{
    calls.push({url,...options});
    if(calls.length===2) return new Response(null,{status:409});
    return Response.json(calendarEvent(task));
  };
  await syncDeadline(task,'resti','test',request);
  await syncDeadline(task,'resti','test',request);
  const id=JSON.parse(calls[0].body).id;
  expect(id).toMatch(/^[0-9a-f]{64}$/);
  expect(JSON.parse(calls[1].body).id).toBe(id);
  expect(calls[2].url.endsWith('/'+id)).toBe(true);
  expect(calls).toHaveLength(3);
  await expect(syncDeadline(task,'nayu','test',request)).rejects.toThrow();
  await expect(syncDeadline(task,'resti','test',()=>new Response(null,{status:403}))).rejects.toThrow('403');
});

test('acara pengingat lama diperbarui di tempat saat tersambung kembali', async () => {
  const calls = [];
  const old = {...calendarEvent(task),etag:'revision',reminders:{useDefault:false,overrides:[{method:'popup',minutes:30}]}};
  const request = async (url, options) => {
    calls.push({url,...options});
    if (options.method === 'POST') return new Response(null,{status:409});
    if (!options.method) return Response.json(old);
    return Response.json({});
  };
  await syncDeadline(task,'resti','test',request);
  const patch = calls[2];
  expect(patch.method).toBe('PATCH');
  expect(patch.url).toBe(calls[1].url);
  expect(patch.headers['If-Match']).toBe(old.etag);
  expect(JSON.parse(patch.body).reminders.overrides).toEqual([1440,720,60].map(minutes=>({method:'popup',minutes})));
});
