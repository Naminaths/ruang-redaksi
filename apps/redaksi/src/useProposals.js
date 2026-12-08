import {useEffect, useState} from 'react';
import {readProposals} from './liputan.js';

export function useProposals(enabled = true) {
  const [rows,setRows]=useState(null);
  const [error,setError]=useState('');
  useEffect(()=>{
    if (!enabled) return;
    let generation=0;
    async function refresh(){
      const current=++generation;
      try {
        const data=await readProposals();
        if(current===generation){setRows(data);setError('');}
      } catch {
        if(current===generation)setError('Data liputan gagal dimuat. Muat ulang halaman untuk mencoba lagi.');
      }
    }
    const stream=typeof BroadcastChannel==='function'?new BroadcastChannel('ruang-redaksi-usulan'):null;
    if(stream)stream.onmessage=refresh;
    window.addEventListener('liputan-changed',refresh);
    window.addEventListener('focus',refresh);
    refresh();
    return ()=>{generation++;stream?.close();window.removeEventListener('focus',refresh);window.removeEventListener('liputan-changed',refresh);};
  },[enabled]);
  return {rows,error};
}
