import {members} from './model.js';

export const scope = 'https://www.googleapis.com/auth/calendar.events.owned';
const reminderMinutes = [1440, 720, 60];
const endpoint = 'https://www.googleapis.com/calendar/v3/calendars/primary/events';
export function isReporterAssignment(task, memberId) {
  return Boolean(task.projectId && task.owner === memberId && members.some(m => m.id === memberId && m.role === 'Reporter lapangan'));
}

export function calendarEvent(task) {
  const start = task.due + 'T' + task.time + ':00+07:00';
  return {
    summary: 'Tenggat · ' + task.title,
    start: {dateTime:start, timeZone:'Asia/Jakarta'},
    end: {dateTime:new Date(Date.parse(start) + 5*60000).toISOString(), timeZone:'Asia/Jakarta'},
    transparency:'transparent',
    reminders:{useDefault:false, overrides:reminderMinutes.map(minutes => ({method:'popup', minutes}))},
    extendedProperties:{private:{ruangRedaksiTask:task.id}},
  };
}

export async function syncDeadline(task, memberId, token, request = fetch) {
  if (!isReporterAssignment(task,memberId)) throw Error('Tugas ini bukan penugasan reporter pada profil Anda.');
  const bytes = await crypto.subtle.digest('SHA-256',new TextEncoder().encode(['ruang-redaksi',task.projectId,task.id,memberId].join(':')));
  const id = Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2,'0')).join('');
  const event = calendarEvent(task);
  const headers = {Authorization:'Bearer ' + token,'Content-Type':'application/json'};
  let response = await request(endpoint,{method:'POST',headers,body:JSON.stringify({id,...event})});
  if (response.status === 409) {
    const url = endpoint + '/' + id;
    response = await request(url,{headers});
    if (response.ok) {
      const existing = await response.json();
      if (existing.status === 'cancelled' || existing.extendedProperties?.private?.ruangRedaksiTask !== task.id) {
        throw Error('Acara ini sudah dihapus atau berubah di Google Kalender.');
      }
      const overrides = existing.reminders?.overrides ?? [];
      const sameReminders = existing.reminders?.useDefault === false && overrides.length === reminderMinutes.length &&
        reminderMinutes.every(minutes => overrides.some(r => r.method === 'popup' && r.minutes === minutes));
      if (Date.parse(existing.start?.dateTime) === Date.parse(event.start.dateTime) && existing.summary === event.summary &&
          sameReminders) return;
      response = await request(url,{method:'PATCH',headers:{...headers,'If-Match':existing.etag},body:JSON.stringify(event)});
    }
  }
  if (!response.ok) {
    const error = Error(response.status === 401 ? 'Izin Google kedaluwarsa. Hubungkan kembali.' :
      'Google Kalender belum menyimpan tenggat (HTTP ' + response.status + ').');
    error.status = response.status;
    throw error;
  }
}

function utc(date) {return new Date(date).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');}

export function googleEventLink(task) {
  const event = calendarEvent(task);
  const params = new URLSearchParams({action:'TEMPLATE',text:event.summary,
    dates:utc(event.start.dateTime)+'/'+utc(event.end.dateTime),stz:'Asia/Jakarta',etz:'Asia/Jakarta'});
  return 'https://calendar.google.com/calendar/r/eventedit?' + params;
}

export function deadlineIcs(task, stamp = new Date()) {
  const event = calendarEvent(task);
  const escape = value => value.replace(/\\/g,'\\\\').replace(/\r\n|\r|\n/g,'\\n').replace(/[;,]/g,c=>'\\'+c);
  const lines = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Ruang Redaksi//Penugasan//ID','BEGIN:VEVENT',
    'UID:'+escape(task.id)+'@ruang-redaksi','DTSTAMP:'+utc(stamp),'DTSTART:'+utc(event.start.dateTime),
    'DTEND:'+utc(event.end.dateTime),'SUMMARY:'+escape(event.summary),'TRANSP:TRANSPARENT',
    ...reminderMinutes.flatMap(minutes => ['BEGIN:VALARM','TRIGGER:-PT'+minutes+'M','ACTION:DISPLAY',
      'DESCRIPTION:Tenggat penugasan reporter','END:VALARM']),
    'END:VEVENT','END:VCALENDAR'];
  // Fold at UTF-8 octet boundaries for calendar clients that enforce RFC 5545.
  return lines.map(line => {
    let result='', length=0;
    for (const char of line) {
      const size = new TextEncoder().encode(char).length;
      if (length+size > 75) {result+='\r\n ';length=1;}
      result+=char; length+=size;
    }
    return result;
  }).join('\r\n')+'\r\n';
}

let sdk;
export function loadGoogle() {
  if (window.google?.accounts?.oauth2) return Promise.resolve();
  if (!sdk) sdk = new Promise((resolve,reject) => {
    const script = document.createElement('script');
    script.src='https://accounts.google.com/gsi/client'; script.async=true;
    script.onload=()=>resolve();
    script.onerror=()=>{script.remove();sdk=null;reject(Error('Layanan Google belum dapat dimuat.'));};
    document.head.append(script);
  });
  return sdk;
}
export function authorizeCalendar(clientId) {
  const api = window.google.accounts.oauth2;
  return new Promise((resolve,reject) => {
    const client = api.initTokenClient({client_id:clientId,scope,include_granted_scopes:false,
      callback:result => {
        if (!result.access_token || !api.hasGrantedAllScopes(result,scope)) reject(Error('Izin kalender belum diberikan.'));
        else resolve({token:result.access_token,expires:Date.now()+Number(result.expires_in)*1000});
      },
      error_callback:()=>reject(Error('Pemilihan akun Google belum selesai. Coba lagi.')),
    });
    client.requestAccessToken({prompt:'select_account'});
  });
}
