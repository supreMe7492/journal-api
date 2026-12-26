#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/40135f2f4689b4c5a016c2d0853c0aae392e85044e5a004836be8661a0201336/contract';
import endContract from '../../snapshots/40135f2f4689b4c5a016c2d0853c0aae392e85044e5a004836be8661a0201336/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/f725860937df99a4a614c47525a62e47e8aa1659159d5cc59c514c085c608d26/contract';
import startContract from '../../snapshots/f725860937df99a4a614c47525a62e47e8aa1659159d5cc59c514c085c608d26/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, primaryKey } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.createTable({
        schema: 'public',
        table: 'Session',
        columns: [
          col('data', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('expiresAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
          col('sid', 'text', { notNull: true, codecRef: { codecId: 'pg/text@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Session',
        constraint: 'Session_sid_key',
        columns: ['sid'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
