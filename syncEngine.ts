import { localDb } from './localDb';
import type { OutboxOperation } from '../types/domain';

export type SyncResult = { kind: 'confirmed'; serverVersion: number } | { kind: 'conflict'; serverVersion: number; serverPayload: unknown };
export interface SyncAdapter { push(operation: OutboxOperation): Promise<SyncResult> }

const MAX_ATTEMPTS = 8;
const BASE_DELAY_MS = 2_000;

function retryDelay(attempt: number) {
  const exponential = Math.min(BASE_DELAY_MS * 2 ** Math.max(0, attempt - 1), 15 * 60_000);
  return exponential + Math.floor(Math.random() * 1_000);
}

/** Local-first outbox processor. The adapter is intentionally injected; cloud writes stay disabled until RLS and auth are configured. */
export async function processOutbox(adapter: SyncAdapter, ownerUserId: string) {
  const now = Date.now();
  const pending = await localDb.outbox.where('status').equals('pending').sortBy('createdAt');
  const batch = pending.filter(item => item.ownerUserId === ownerUserId && item.nextAttemptAt <= now).slice(0, 20);
  const results: Array<{ id: string; status: string }> = [];

  for (const operation of batch) {
    await localDb.outbox.update(operation.id, { status: 'sending' });
    try {
      const result = await adapter.push(operation);
      if (result.kind === 'conflict') {
        await localDb.outbox.update(operation.id, { status: 'conflict', lastError: `Conflito com versão ${result.serverVersion}` });
        results.push({ id: operation.id, status: 'conflict' });
        continue;
      }
      await localDb.transaction('rw', localDb.outbox, localDb.records, async () => {
        await localDb.outbox.update(operation.id, { status: 'confirmed' });
        const record = await localDb.records.get(operation.recordId);
        if (record && record.version === operation.baseVersion + 1) {
          await localDb.records.update(record.id, { version: Math.max(record.version, result.serverVersion) });
        }
      });
      results.push({ id: operation.id, status: 'confirmed' });
    } catch (error) {
      const attempts = operation.attempts + 1;
      await localDb.outbox.update(operation.id, {
        status: attempts >= MAX_ATTEMPTS ? 'failed' : 'pending', attempts,
        nextAttemptAt: Date.now() + retryDelay(attempts),
        lastError: error instanceof Error ? error.message.slice(0, 300) : 'Falha de sincronização',
      });
      results.push({ id: operation.id, status: 'retry' });
    }
  }
  return results;
}
