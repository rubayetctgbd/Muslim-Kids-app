const DB_NAME = "NooraniOfflineDB";
const DB_VERSION = 2;
const AUDIO_STORE = "audio_blobs";
const STORY_AUDIO_META_STORE = "saved_story_audio";
const LIBRARY_CACHE_STORE = "library_cache";

interface StoredAudioRecord {
  key: string;
  blob: Blob;
  mimeType: string;
  updatedAt: number;
}

export interface SavedStoryAudioMeta {
  key: string; // `${storyId}:${lang}:${gender}`
  storyId: string;
  lang: "bn" | "en";
  gender: "female" | "male";
  paragraphCount: number;
  mimeType: string;
  savedAt: number;
}

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("IndexedDB not supported"));
      return;
    }
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(AUDIO_STORE)) {
        db.createObjectStore(AUDIO_STORE, { keyPath: "key" });
      }
      if (!db.objectStoreNames.contains(STORY_AUDIO_META_STORE)) {
        db.createObjectStore(STORY_AUDIO_META_STORE, { keyPath: "key" });
      }
      if (!db.objectStoreNames.contains(LIBRARY_CACHE_STORE)) {
        db.createObjectStore(LIBRARY_CACHE_STORE, { keyPath: "key" });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export function makeAudioKey(
  lang: "bn" | "en" | "ar",
  gender: "female" | "male",
  text: string,
  voiceStyle: "adult" | "child" = "child"
): string {
  const normalized = text.trim();
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < normalized.length; i++) {
    const c = normalized.charCodeAt(i);
    h1 ^= c;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= c + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  const version = lang === "ar" ? "v6" : "v9";
  return `${version}:${lang}:${gender}:${voiceStyle}:${normalized.length}:${(h1 >>> 0).toString(36)}_${(h2 >>> 0).toString(36)}`;
}

export async function getCachedAudioBlob(
  key: string
): Promise<{ blob: Blob; mimeType: string } | null> {
  try {
    const db = await openDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(AUDIO_STORE, "readonly");
      const store = tx.objectStore(AUDIO_STORE);
      const req = store.get(key);
      req.onsuccess = () => {
        const record = req.result as StoredAudioRecord | undefined;
        if (record && record.blob) {
          resolve({ blob: record.blob, mimeType: record.mimeType || record.blob.type || "audio/mpeg" });
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function saveCachedAudioBlob(
  key: string,
  blob: Blob,
  mimeType: string
): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(AUDIO_STORE, "readwrite");
      const store = tx.objectStore(AUDIO_STORE);
      const record: StoredAudioRecord = {
        key,
        blob,
        mimeType,
        updatedAt: Date.now(),
      };
      store.put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export async function markStoryAudioSaved(
  storyId: string,
  lang: "bn" | "en",
  gender: "female" | "male",
  paragraphCount: number,
  mimeType: string
): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(STORY_AUDIO_META_STORE, "readwrite");
      const store = tx.objectStore(STORY_AUDIO_META_STORE);
      const meta: SavedStoryAudioMeta = {
        key: `${storyId}:${lang}:${gender}`,
        storyId,
        lang,
        gender,
        paragraphCount,
        mimeType,
        savedAt: Date.now(),
      };
      store.put(meta);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {}
}

export async function getSavedAudioMetaMap(): Promise<Record<string, SavedStoryAudioMeta>> {
  try {
    const db = await openDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORY_AUDIO_META_STORE, "readonly");
      const store = tx.objectStore(STORY_AUDIO_META_STORE);
      const req = store.getAll();
      req.onsuccess = () => {
        const list = (req.result || []) as SavedStoryAudioMeta[];
        const map: Record<string, SavedStoryAudioMeta> = {};
        for (const item of list) {
          map[item.key] = item;
        }
        resolve(map);
      };
      req.onerror = () => resolve({});
    });
  } catch {
    return {};
  }
}

export async function clearOfflineAudioCache(): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve) => {
      const tx = db.transaction([AUDIO_STORE, STORY_AUDIO_META_STORE], "readwrite");
      tx.objectStore(AUDIO_STORE).clear();
      tx.objectStore(STORY_AUDIO_META_STORE).clear();
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {}
}

export async function stitchAudioBlobsForDownload(
  blobs: Blob[]
): Promise<{ blob: Blob; ext: "mp3" | "wav" }> {
  if (blobs.length === 0) {
    throw new Error("No audio blobs to download");
  }

  const firstType = (blobs[0].type || "").toLowerCase();
  const isWav = firstType.includes("wav");

  if (!isWav) {
    return {
      blob: new Blob(blobs, { type: "audio/mpeg" }),
      ext: "mp3",
    };
  }

  // Properly stitch multiple WAV files (stripping 44-byte RIFF header from chunks after the first)
  const buffers = await Promise.all(blobs.map((b) => b.arrayBuffer()));
  if (buffers.length === 1) {
    return { blob: new Blob([buffers[0]], { type: "audio/wav" }), ext: "wav" };
  }

  const firstHeader = new Uint8Array(buffers[0].slice(0, 44));
  const pcmParts: Uint8Array[] = [];
  let totalPcmBytes = 0;

  for (const buf of buffers) {
    if (buf.byteLength > 44) {
      const part = new Uint8Array(buf.slice(44));
      pcmParts.push(part);
      totalPcmBytes += part.byteLength;
    }
  }

  const out = new Uint8Array(44 + totalPcmBytes);
  out.set(firstHeader, 0);
  const view = new DataView(out.buffer);
  view.setUint32(4, 36 + totalPcmBytes, true);
  view.setUint32(40, totalPcmBytes, true);

  let offset = 44;
  for (const part of pcmParts) {
    out.set(part, offset);
    offset += part.byteLength;
  }

  return {
    blob: new Blob([out], { type: "audio/wav" }),
    ext: "wav",
  };
}

export async function getCachedLibraryPayload<T>(key: string): Promise<{ data: T; updatedAt: number } | null> {
  try {
    const db = await openDB();
    return await new Promise((resolve) => {
      const tx = db.transaction(LIBRARY_CACHE_STORE, "readonly");
      const store = tx.objectStore(LIBRARY_CACHE_STORE);
      const req = store.get(key);
      req.onsuccess = () => {
        const res = req.result as { key: string; data: T; updatedAt: number } | undefined;
        resolve(res && res.data ? { data: res.data, updatedAt: res.updatedAt || 0 } : null);
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function saveCachedLibraryPayload<T>(key: string, data: T): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(LIBRARY_CACHE_STORE, "readwrite");
      const store = tx.objectStore(LIBRARY_CACHE_STORE);
      store.put({ key, data, updatedAt: Date.now() });
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {}
}
