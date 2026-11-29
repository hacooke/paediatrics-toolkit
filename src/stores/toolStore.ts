/**
 * IndexedDB store for tool persistence using Dexie.
 * All data stays on the user's device — no network sync.
 */

import Dexie, { type Table } from 'dexie';

// Type for a saved tool entry
export interface ToolEntry {
  id?: number;
  toolId: string;              // e.g., 'maintenance-fluids', 'neonatal-jaundice', 'bp-percentile'
  patientId?: string;          // Optional patient identifier (local only)
  inputData: Record<string, unknown>;
  outputData: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}

// Type for app settings
export interface AppSettings {
  id: string;                  // 'app-settings'
  theme?: 'light' | 'dark' | 'system';
  reducedMotion?: boolean;
  dataRetentionDays?: number;  // Auto-clear old entries
  lastClearedAt?: Date;
}

class ToolDatabase extends Dexie {
  entries!: Table<ToolEntry>;
  settings!: Table<AppSettings>;

  constructor() {
    super('paediatrics-toolkit-db');
    this.version(1).stores({
      entries: '++id, toolId, patientId, createdAt, updatedAt',
      settings: 'id',
    });
  }
}

export const db = new ToolDatabase();

// ========================================================================
// Repository Functions
// ========================================================================

/** Save or update a tool entry */
export async function saveToolEntry(entry: Omit<ToolEntry, 'id' | 'createdAt' | 'updatedAt'> & { id?: number }): Promise<number> {
  const now = new Date();
  const payload: ToolEntry = {
    ...entry,
    createdAt: entry.id ? (await db.entries.get(entry.id))?.createdAt ?? now : now,
    updatedAt: now,
  };
  if (payload.id) {
    // Dexie update expects a partial object, not the full entity
    const { id, createdAt, ...updateData } = payload;
    await db.entries.update(payload.id, updateData);
    return payload.id;
  }
  return await db.entries.add(payload);
}

/** Get the most recent entry for a tool */
export async function getLatestToolEntry(toolId: string, patientId?: string): Promise<ToolEntry | undefined> {
  return await db.entries
    .where('toolId')
    .equals(toolId)
    .and(entry => !patientId || entry.patientId === patientId)
    .reverse()
    .sortBy('updatedAt')
    .then(arr => arr[0]);
}

/** Get all entries for a tool (for history) */
export async function getToolHistory(toolId: string, patientId?: string, limit = 50): Promise<ToolEntry[]> {
  return await db.entries
    .where('toolId')
    .equals(toolId)
    .and(entry => !patientId || entry.patientId === patientId)
    .reverse()
    .sortBy('updatedAt')
    .then(arr => arr.slice(0, limit));
}

/** Delete a specific entry */
export async function deleteToolEntry(id: number): Promise<void> {
  await db.entries.delete(id);
}

/** Clear all entries for a tool (or all if toolId not provided) */
export async function clearToolData(toolId?: string): Promise<number> {
  if (toolId) {
    const count = await db.entries.where('toolId').equals(toolId).count();
    await db.entries.where('toolId').equals(toolId).delete();
    return count;
  }
  const count = await db.entries.count();
  await db.entries.clear();
  return count;
}

/** Get app settings */
export async function getSettings(): Promise<AppSettings> {
  let settings = await db.settings.get('app-settings');
  if (!settings) {
    settings = { id: 'app-settings', theme: 'system', reducedMotion: false, dataRetentionDays: 365 };
    await db.settings.put(settings);
  }
  return settings;
}

/** Update app settings */
export async function updateSettings(partial: Partial<AppSettings>): Promise<void> {
  const settings = await getSettings();
  await db.settings.put({ ...settings, ...partial });
}

/** Auto-cleanup old entries based on retention setting.
 *  Call explicitly from onMount in App.svelte, not on module import.
 */
export async function cleanupOldEntries(): Promise<number> {
  const settings = await getSettings();
  if (!settings.dataRetentionDays) return 0;

  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - settings.dataRetentionDays);

  return await db.entries.where('updatedAt').below(cutoff).delete();
}

// NOTE: cleanupOldEntries() is no longer called on import.
// Call it explicitly from App.svelte onMount after router init.
