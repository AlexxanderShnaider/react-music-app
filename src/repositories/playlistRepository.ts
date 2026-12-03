import type { Playlist } from "../models/playlist";

const DATABASE = "music-explorer";
const STORE = "library";
const KEY = "playlists";

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DATABASE, 1);

    request.onupgradeneeded = () => {
      const db = request.result;

      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE);
      }
    };

    request.onsuccess = () => resolve(request.result);

    request.onerror = () =>
      reject(request.error ?? new Error("Database error"));
  });
}

export const playlistRepository = {
  async getAll(): Promise<Playlist[]> {
    const db = await openDatabase();

    try {
      return await new Promise<Playlist[]>((resolve, reject) => {
        const transaction = db.transaction(STORE, "readonly");
        const request = transaction.objectStore(STORE).get(KEY);

        transaction.oncomplete = () => {
          resolve((request.result as Playlist[] | undefined) ?? []);
        };

        transaction.onabort = () =>
          reject(transaction.error ?? new Error("Reading failed"));

        transaction.onerror = () =>
          reject(transaction.error ?? new Error("Reading failed"));
      });
    } finally {
      db.close();
    }
  },

  async saveAll(playlists: Playlist[]): Promise<void> {
    const db = await openDatabase();

    try {
      await new Promise<void>((resolve, reject) => {
        const transaction = db.transaction(STORE, "readwrite");

        transaction.objectStore(STORE).put(playlists, KEY);

        transaction.oncomplete = () => resolve();

        transaction.onabort = () =>
          reject(transaction.error ?? new Error("Saving failed"));

        transaction.onerror = () =>
          reject(transaction.error ?? new Error("Saving failed"));
      });
    } finally {
      db.close();
    }
  },
};
