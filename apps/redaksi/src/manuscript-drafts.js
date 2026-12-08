let connection;
function database() {
  if (!connection) connection = new Promise((resolve, reject) => {
    const request = indexedDB.open('ruang-redaksi-draf-naskah', 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore('drafts', {keyPath:'key'}).createIndex('scope', 'scope');
    };
    request.onsuccess = () => {
      const db = request.result;
      db.onversionchange = () => { db.close(); connection = null; };
      resolve(db);
    };
    request.onerror = () => reject(request.error);
  }).catch(error => { connection = null; throw error; });
  return connection;
}
export function draftKey(scope, version, status) { return JSON.stringify([scope, version, status]); }

export async function listDrafts(scope) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const q = db.transaction('drafts').objectStore('drafts').index('scope').getAll(scope);
    q.onsuccess = () => resolve(q.result.sort((a,b) => b.at-a.at));
    q.onerror = () => reject(q.error);
  });
}

// Compare and write in one transaction so that a second tab cannot silently replace a newer draft.
async function replace(key, expected, next) {
  const db = await database();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('drafts','readwrite');
    const store = tx.objectStore('drafts');
    const read = store.get(key);
    let failure;
    read.onsuccess = () => {
      if ((read.result?.token ?? null) !== expected) {
        failure = Error('Draf berubah di tab lain. Salin tulisan yang ingin dipertahankan sebelum memuat draf terbaru.');
        failure.name = 'DraftConflict';
        tx.abort();
      } else {
        try {
          if (next) store.put(next);
          else store.delete(key);
        } catch (error) { failure = error; tx.abort(); }
      }
    };
    tx.oncomplete = () => resolve(next);
    tx.onabort = () => reject(failure ?? tx.error ?? Error('Penyimpanan draf dibatalkan.'));
  });
}

export function draftWriter(scope, version, status, saved, notify) {
  const key = draftKey(scope, version, status);
  let token = saved?.token ?? null;
  let committed = saved?.doc;
  let latest = null;
  let writing = null;
  let at = saved?.at;
  async function drain() {
    while (latest) {
      const record = latest;
      await replace(key, token, record);
      token = record.token;
      committed = record.doc;
      at = record.at;
      if (record === latest) latest = null;
    }
    notify({phase:'saved', at});
  }
  function flush() {
    if (writing) return writing;
    if (!latest) return Promise.resolve();
    notify({phase:'saving', at});
    writing = drain().catch(error => {
      notify({phase:'error', at, error});
      throw error;
    }).finally(() => { writing = null; });
    return writing;
  }
  return {
    edit(doc) {
      latest = {key, scope, version, status, token:crypto.randomUUID(), at:Date.now(), doc};
      flush().catch(() => {});
    },
    flush,
    async removeSubmitted(snapshot) {
      await flush();
      if (!token || JSON.stringify(snapshot) !== JSON.stringify(committed)) return;
      await replace(key, token, null);
      token = null;
    },
    async discard() {
      await flush();
      if (token) await replace(key, token, null);
      token = null;
    },
    get dirty() { return Boolean(latest); }
  };
}
