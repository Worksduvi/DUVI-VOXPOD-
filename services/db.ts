import {
  ApiSlot,
  AppSettings,
  AppTab,
  BackupPayload,
  BackupSnapshot,
  Emotion,
  HistoryItem,
  OpenManusMemoryItem,
} from '../types';
import { APP_VERSION, DEFAULT_API_SLOTS, DEFAULT_SETTINGS } from '../constants';

const DB_NAME = 'jamkai_duvivox_db';
const DB_VERSION = 1;

const STORE_KV = 'kv';
const STORE_HISTORY = 'history';
const STORE_SLOTS = 'api_slots';
const STORE_MEMORY = 'memory';
const STORE_BACKUPS = 'backups';

export const KV_KEYS = {
  SETTINGS: 'duvivox_settings',
  ACTIVE_TAB: 'duvivox_active_tab',
  VOX_DRAFT: 'duvivox_vox_draft',
  SELECTED_VOICE_ID: 'duvivox_selected_voice_id',
  SELECTED_EMOTION: 'duvivox_selected_emotion',
  ATMOS_VOLUMES: 'duvivox_atmos_volumes',
  SPECIALIST_CHAT: 'duvivox_specialist_chat',
} as const;

let dbPromise: Promise<IDBDatabase> | null = null;

function openDB(): Promise<IDBDatabase> {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_KV)) {
        db.createObjectStore(STORE_KV);
      }
      if (!db.objectStoreNames.contains(STORE_HISTORY)) {
        db.createObjectStore(STORE_HISTORY, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_SLOTS)) {
        db.createObjectStore(STORE_SLOTS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_MEMORY)) {
        db.createObjectStore(STORE_MEMORY, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_BACKUPS)) {
        db.createObjectStore(STORE_BACKUPS, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('IndexedDB open error'));
  });
  return dbPromise;
}

export async function kvGet<T>(key: string, fallback: T): Promise<T> {
  const db = await openDB();
  return new Promise<T>((resolve, reject) => {
    const tx = db.transaction(STORE_KV, 'readonly');
    const req = tx.objectStore(STORE_KV).get(key);
    req.onsuccess = () => {
      resolve(req.result !== undefined ? (req.result as T) : fallback);
    };
    req.onerror = () => reject(req.error);
  });
}

export async function kvSet<T>(key: string, value: T): Promise<void> {
  const db = await openDB();
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_KV, 'readwrite');
    tx.objectStore(STORE_KV).put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function getAllFromStore<T>(storeName: string): Promise<T[]> {
  const db = await openDB();
  return new Promise<T[]>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const req = tx.objectStore(storeName).getAll();
    req.onsuccess = () => resolve((req.result as T[]) || []);
    req.onerror = () => reject(req.error);
  });
}

async function putInStore<T>(storeName: string, item: T): Promise<void> {
  const db = await openDB();
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function replaceStore<T>(storeName: string, items: T[]): Promise<void> {
  const db = await openDB();
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    const store = tx.objectStore(storeName);
    store.clear();
    items.forEach((item) => store.put(item));
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function deleteFromStore(storeName: string, id: string): Promise<void> {
  const db = await openDB();
  return new Promise<void>((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

export async function getSettings(): Promise<AppSettings> {
  const stored = await kvGet<Partial<AppSettings>>(KV_KEYS.SETTINGS, {});
  return { ...DEFAULT_SETTINGS, ...stored };
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  await kvSet(KV_KEYS.SETTINGS, settings);
}

export async function getHistory(): Promise<HistoryItem[]> {
  const items = await getAllFromStore<HistoryItem>(STORE_HISTORY);
  return items.sort((a, b) => b.timestamp - a.timestamp);
}

export async function addHistoryItem(item: HistoryItem): Promise<void> {
  await putInStore(STORE_HISTORY, item);
}

export async function clearHistory(): Promise<void> {
  await replaceStore<HistoryItem>(STORE_HISTORY, []);
}

export async function getApiSlots(): Promise<ApiSlot[]> {
  const items = await getAllFromStore<ApiSlot>(STORE_SLOTS);
  if (items.length === 0) {
    await replaceStore(STORE_SLOTS, DEFAULT_API_SLOTS);
    return DEFAULT_API_SLOTS.map((s) => ({ ...s }));
  }
  return items.sort((a, b) => a.order - b.order);
}

export async function saveApiSlots(slots: ApiSlot[]): Promise<void> {
  await replaceStore(STORE_SLOTS, slots);
}

export async function getMemory(): Promise<OpenManusMemoryItem[]> {
  const items = await getAllFromStore<OpenManusMemoryItem>(STORE_MEMORY);
  return items.sort((a, b) => b.timestamp - a.timestamp);
}

export async function addMemoryItem(item: OpenManusMemoryItem): Promise<void> {
  await putInStore(STORE_MEMORY, item);
}

export async function deleteMemoryItem(id: string): Promise<void> {
  await deleteFromStore(STORE_MEMORY, id);
}

export async function clearMemory(): Promise<void> {
  await replaceStore<OpenManusMemoryItem>(STORE_MEMORY, []);
}

export async function buildBackupPayload(): Promise<BackupPayload> {
  const [settings, history, apiSlots, atmosVolumes, voxDraft, activeTab, selectedVoiceId, selectedEmotion, memory] =
    await Promise.all([
      getSettings(),
      getHistory(),
      getApiSlots(),
      kvGet<Record<string, number>>(KV_KEYS.ATMOS_VOLUMES, {}),
      kvGet<string>(KV_KEYS.VOX_DRAFT, ''),
      kvGet<AppTab>(KV_KEYS.ACTIVE_TAB, AppTab.VOX),
      kvGet<string>(KV_KEYS.SELECTED_VOICE_ID, 'Kore'),
      kvGet<Emotion>(KV_KEYS.SELECTED_EMOTION, Emotion.NEUTRAL),
      getMemory(),
    ]);

  return {
    app: 'DuviVoxProStudio',
    vendor: 'VICO JAMKAI LIMITED',
    version: APP_VERSION,
    exportedAt: Date.now(),
    settings,
    history,
    apiSlots,
    atmosVolumes,
    voxDraft,
    activeTab,
    selectedVoiceId,
    selectedEmotion,
    memory,
  };
}

export function validateBackupPayload(raw: unknown): raw is BackupPayload {
  if (!raw || typeof raw !== 'object') return false;
  const obj = raw as Record<string, unknown>;
  if (obj.app !== 'DuviVoxProStudio') return false;
  if (!obj.settings || typeof obj.settings !== 'object') return false;
  if (!Array.isArray(obj.history)) return false;
  if (!Array.isArray(obj.apiSlots)) return false;
  return true;
}

export async function applyBackupPayload(payload: BackupPayload): Promise<void> {
  await Promise.all([
    saveSettings({ ...DEFAULT_SETTINGS, ...payload.settings }),
    replaceStore(STORE_HISTORY, payload.history || []),
    replaceStore(
      STORE_SLOTS,
      payload.apiSlots && payload.apiSlots.length > 0 ? payload.apiSlots : DEFAULT_API_SLOTS
    ),
    replaceStore(STORE_MEMORY, payload.memory || []),
    kvSet(KV_KEYS.ATMOS_VOLUMES, payload.atmosVolumes || {}),
    kvSet(KV_KEYS.VOX_DRAFT, payload.voxDraft || ''),
    kvSet(KV_KEYS.ACTIVE_TAB, payload.activeTab || AppTab.VOX),
    kvSet(KV_KEYS.SELECTED_VOICE_ID, payload.selectedVoiceId || 'Kore'),
    kvSet(KV_KEYS.SELECTED_EMOTION, payload.selectedEmotion || Emotion.NEUTRAL),
  ]);
}

export async function createRestorePoint(label: string): Promise<BackupSnapshot> {
  const payload = await buildBackupPayload();
  const serialized = JSON.stringify(payload);
  const snapshot: BackupSnapshot = {
    id: `bak-${Date.now()}`,
    timestamp: Date.now(),
    label,
    version: APP_VERSION,
    sizeBytes: new Blob([serialized]).size,
    payload,
  };
  await putInStore(STORE_BACKUPS, snapshot);
  return snapshot;
}

export async function listRestorePoints(): Promise<BackupSnapshot[]> {
  const items = await getAllFromStore<BackupSnapshot>(STORE_BACKUPS);
  return items.sort((a, b) => b.timestamp - a.timestamp);
}

export async function deleteRestorePoint(id: string): Promise<void> {
  await deleteFromStore(STORE_BACKUPS, id);
}

export async function restoreFromPoint(id: string): Promise<boolean> {
  const list = await listRestorePoints();
  const target = list.find((item) => item.id === id);
  if (!target) return false;
  await applyBackupPayload(target.payload);
  return true;
}

export async function clearAppCache(): Promise<number> {
  let cleared = 0;
  if (typeof caches !== 'undefined') {
    const keys = await caches.keys();
    await Promise.all(
      keys.map(async (k) => {
        const deleted = await caches.delete(k);
        if (deleted) cleared += 1;
      })
    );
  }
  return cleared;
}

export async function getStorageSummary(): Promise<{
  historyCount: number;
  slotCount: number;
  memoryCount: number;
  backupCount: number;
}> {
  const [history, slots, memory, backups] = await Promise.all([
    getHistory(),
    getApiSlots(),
    getMemory(),
    listRestorePoints(),
  ]);
  return {
    historyCount: history.length,
    slotCount: slots.length,
    memoryCount: memory.length,
    backupCount: backups.length,
  };
}
