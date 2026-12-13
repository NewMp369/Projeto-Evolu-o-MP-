export type PillarId = 'body' | 'mind' | 'spirit' | 'finance';
export type ThemeMode = 'dark' | 'light' | 'graphite';
export type SyncStatus = 'pending' | 'sending' | 'confirmed' | 'conflict' | 'failed';
export type RecordStatus = 'active' | 'archived';

export interface WorkspaceRef {
  id: string;
  ownerUserId: string;
  kind: 'personal';
}

export interface BaseRecord<TPayload = unknown> {
  id: string;
  workspaceId: string;
  ownerUserId: string;
  pillar: PillarId | 'shared';
  recordType: string;
  payload: TPayload;
  status: RecordStatus;
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  version: number;
}

export interface OutboxOperation {
  id: string;
  workspaceId: string;
  ownerUserId: string;
  recordId: string;
  recordType: string;
  operation: 'upsert' | 'archive' | 'restore' | 'delete';
  payload: unknown;
  baseVersion: number;
  status: SyncStatus;
  attempts: number;
  nextAttemptAt: number;
  createdAt: string;
  lastError?: string;
}

export interface UserPreferences {
  id: 'user';
  theme: ThemeMode;
  pillarThemes: Record<PillarId, string>;
  reducedMotion: boolean;
  updatedAt: string;
}

export interface DailyNotePayload {
  text: string;
  mood?: number;
}

export const PILLARS: Record<PillarId, { label: string; subtitle: string; color: string }> = {
  body: { label: 'Corpo', subtitle: 'Força, saúde e desempenho', color: '#e05252' },
  mind: { label: 'Mente', subtitle: 'Conhecimento e estratégia', color: '#438ff5' },
  spirit: { label: 'Espírito', subtitle: 'Presença e equilíbrio', color: '#a477e8' },
  finance: { label: 'Financeiro', subtitle: 'Organização e prosperidade', color: '#d6b45c' },
};
