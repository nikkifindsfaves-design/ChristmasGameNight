const DB_NAME = "christmasgamenight-tune-clips-v1";
const STORE = "audio";

function clipKey(nightId, songIndex) {
  return `${nightId}-${songIndex}`;
}

function openDb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains(STORE)) {
        req.result.createObjectStore(STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function idbPut(key, value) {
  return openDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, "readwrite");
        tx.objectStore(STORE).put(value, key);
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = () => {
          db.close();
          reject(tx.error);
        };
      })
  );
}

function idbGet(key) {
  return openDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).get(key);
        req.onsuccess = () => {
          db.close();
          resolve(req.result ?? null);
        };
        req.onerror = () => {
          db.close();
          reject(req.error);
        };
      })
  );
}

function idbDelete(key) {
  return openDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, "readwrite");
        tx.objectStore(STORE).delete(key);
        tx.oncomplete = () => {
          db.close();
          resolve();
        };
        tx.onerror = () => {
          db.close();
          reject(tx.error);
        };
      })
  );
}

export function putTuneClipAudio(nightId, songIndex, dataUrl) {
  return idbPut(clipKey(nightId, songIndex), dataUrl);
}

export function getTuneClipAudio(nightId, songIndex) {
  return idbGet(clipKey(nightId, songIndex));
}

export function deleteTuneClipAudio(nightId, songIndex) {
  return idbDelete(clipKey(nightId, songIndex));
}

/** All stored clip keys (e.g. "1-0") — audio often survives after localStorage reset. */
export function listTuneClipAudioKeys() {
  return openDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).getAllKeys();
        req.onsuccess = () => {
          db.close();
          resolve(req.result.map(String));
        };
        req.onerror = () => {
          db.close();
          reject(req.error);
        };
      })
  );
}
