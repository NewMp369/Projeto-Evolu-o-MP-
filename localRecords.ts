import { localDb } from './localDb';
import { createId } from '../lib/ids';
import type { BaseRecord, OutboxOperation, PillarId } from '../types/domain';

export interface LocalIdentity { workspaceId: string; ownerUserId: string }

function queueOperation(record: BaseRecord, operation: OutboxOperation['operation'], baseVersion: number) {
  const item: OutboxOperation = {
    id: createId(), workspaceId: record.workspaceId, ownerUserId: record.ownerUserId,
    recordId: record.id, recordType: record.recordType, operation, payload: record,
    baseVersion, status: 'pending', attempts: 0, nextAttemptAt: Date.now(), createdAt: new Date().toISOString(),
  };
  return localDb.outbox.add(item);
}

export async function saveLocalRecord<T>(identity: LocalIdentity, pillar: PillarId | 'shared', recordType: string, payload: T, existing?: BaseRecord<T>) {
  const now = new Date().toISOString();
  const record: BaseRecord<T> = {
    id: existing?.id ?? createId(), workspaceId: identity.workspaceId, ownerUserId: identity.ownerUserId,
    pillar, recordType, payload, status: 'active', createdAt: existing?.createdAt ?? now,
    updatedAt: now, deletedAt: null, version: (existing?.version ?? 0) + 1,
  };
  await localDb.transaction('rw', localDb.records, localDb.outbox, async () => {
    await localDb.records.put(record as BaseRecord);
    await queueOperation(record as BaseRecord, 'upsert', existing?.version ?? 0);
  });
  return record;
}

export async function archiveLocalRecord(recordId: string) {
  await localDb.transaction('rw', localDb.records, localDb.outbox, async () => {
    const record = await localDb.records.get(recordId);
    if (!record || record.status === 'archived') return;
    const archived: BaseRecord = { ...record, status: 'archived', deletedAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: record.version + 1 };
    await localDb.records.put(archived);
    await queueOperation(archived, 'archive', record.version);
  });
}

export async function restoreLocalRecord(recordId: string) {
  await localDb.transaction('rw', localDb.records, localDb.outbox, async () => {
    const record = await localDb.records.get(recordId);
    if (!record || record.status !== 'archived') return;
    const restored: BaseRecord = { ...record, status: 'active', deletedAt: null, updatedAt: new Date().toISOString(), version: record.version + 1 };
    await localDb.records.put(restored);
    await queueOperation(restored, 'restore', record.version);
  });
}

export async function permanentlyDeleteLocalRecord(recordId: string, confirmation: string) {
  if (confirmation !== 'EXCLUIR DEFINITIVAMENTE') throw new Error('Confirmação adicional obrigatória.');
  await localDb.transaction('rw', localDb.records, localDb.outbox, async () => {
    const record = await localDb.records.get(recordId);
    if (!record || record.status !== 'archived') throw new Error('Arquive o registro antes da exclusão definitiva.');
    const tombstone: BaseRecord = { ...record, status: 'archived', deletedAt: new Date().toISOString(), updatedAt: new Date().toISOString(), version: record.version + 1, payload: { _tombstone: true } };
    await localDb.records.put(tombstone);
    await queueOperation(tombstone, 'delete', record.version);
  });
}
