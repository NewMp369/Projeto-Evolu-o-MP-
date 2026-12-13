import Dexie, { type Table } from 'dexie';
import type { BaseRecord, OutboxOperation, UserPreferences } from '../types/domain';

class EvolutionDatabase extends Dexie {
  records!: Table<BaseRecord, string>;
  outbox!: Table<OutboxOperation, string>;
  preferences!: Table<UserPreferences, string>;

  constructor() {
    super('projeto-evolucao-2-local');
    this.version(1).stores({
      records: 'id, workspaceId, ownerUserId, pillar, recordType, status, updatedAt, [workspaceId+recordType], [workspaceId+status]',
      outbox: 'id, workspaceId, ownerUserId, recordId, status, nextAttemptAt, createdAt',
      preferences: 'id',
    });
  }
}

export const localDb = new EvolutionDatabase();
