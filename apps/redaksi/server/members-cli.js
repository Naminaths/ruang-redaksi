import {disableMember, setAdminAccess, initializeAuth, listAccounts, registerMember} from './auth.js';
import {openTeamDatabase} from './database.js';

function main(args) {
  const [command, id, email] = args;
  const valid = (command === 'list' && args.length === 1) || (['admin', 'revoke-admin'].includes(command) && args.length === 2) ||
    (command === 'register' && args.length === 3) || (command === 'disable' && args.length === 2);
  if (!valid) throw Error('Gunakan members list, members admin <email>, members revoke-admin <email>, members register <id> <email>, atau members disable <id>.');
  const db = openTeamDatabase();
  try {
    initializeAuth(db);
    if (command === 'admin' || command === 'revoke-admin') {
      setAdminAccess(db, id, command === 'admin');
      console.log(command === 'admin' ? 'Akun diberi akses mengelola keanggotaan.' : 'Hak pengelola dan sesi lama dicabut.');
    } else if (command === 'register') {
      registerMember(db, id, email);
      console.log('Akses editorial untuk ' + id + ' diaktifkan.');
    } else if (command === 'disable') {
      disableMember(db, id);
      console.log('Akses editorial ' + id + ' dinonaktifkan dan sesi lamanya dicabut.');
    } else {
      const accounts = listAccounts(db);
      if (!accounts.length) console.log('Belum ada akun Google yang masuk.');
      for (const account of accounts) {
        const role = account.isDashboardAdmin ? 'Admin · Pengelola dashboard' : account.isAdmin ? 'Pengelola akses' : '';
        console.log([account.email, account.isDashboardAdmin ? 'aktif' : account.status, account.memberId ?? '—', role].join('\t'));
      }
    }
  } finally { db.close(); }
}

if (import.meta.main) {
  try { main(process.argv.slice(2)); }
  catch (error) { console.error(error.message); process.exitCode = 1; }
}
