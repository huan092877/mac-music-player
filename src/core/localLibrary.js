const DB_NAME = 'cookie-music-local-library';
const DB_VERSION = 1;
const STORE_NAME = 'tracks';

function openDB() {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('IndexedDB is not available'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
  });
}

function runStore(mode, action) {
  return openDB().then((db) => new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, mode);
    const store = transaction.objectStore(STORE_NAME);
    const request = action(store);

    request.onerror = () => reject(request.error);
    request.onsuccess = () => resolve(request.result);
    transaction.oncomplete = () => db.close();
    transaction.onabort = () => {
      db.close();
      reject(transaction.error);
    };
    transaction.onerror = () => {
      db.close();
      reject(transaction.error);
    };
  }));
}

function cloneItemForStorage(item) {
  return {
    album: { ...item.album },
    track: { ...item.track, objectUrl: undefined },
  };
}

function localKey(itemOrId) {
  if (typeof itemOrId === 'string') return itemOrId;
  return itemOrId?.track?.localId || itemOrId?.track?.id || '';
}

export async function saveLocalTrack(item, file) {
  const id = localKey(item);
  if (!id || !file) return;
  await runStore('readwrite', (store) => store.put({
    id,
    item: cloneItemForStorage(item),
    file,
    savedAt: Date.now(),
  }));
}

export async function loadLocalTracks() {
  const records = await runStore('readonly', (store) => store.getAll());
  return records
    .sort((a, b) => (a.savedAt || 0) - (b.savedAt || 0))
    .map((record, index) => ({
      ...record.item,
      album: { ...record.item.album },
      track: {
        ...record.item.track,
        n: record.item.track.n || index + 1,
        localId: record.item.track.localId || record.id,
        objectUrl: URL.createObjectURL(record.file),
        local: true,
      },
    }));
}

export async function updateLocalTrackMetadata(item) {
  const id = localKey(item);
  if (!id) return;

  const db = await openDB();
  await new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, 'readwrite');
    const store = transaction.objectStore(STORE_NAME);
    const getRequest = store.get(id);

    getRequest.onerror = () => reject(getRequest.error);
    getRequest.onsuccess = () => {
      const record = getRequest.result;
      if (!record) return;
      store.put({
        ...record,
        item: cloneItemForStorage(item),
        savedAt: record.savedAt || Date.now(),
      });
    };
    transaction.oncomplete = () => resolve();
    transaction.onabort = () => reject(transaction.error);
    transaction.onerror = () => reject(transaction.error);
  }).finally(() => db.close());
}

export async function deleteLocalTrack(itemOrId) {
  const id = localKey(itemOrId);
  if (!id) return;
  await runStore('readwrite', (store) => store.delete(id));
}
