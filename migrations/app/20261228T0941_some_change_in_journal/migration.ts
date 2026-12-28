#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/b3e529fdda799eadb63c4063d65e03f4cd3a3b4e8b923a76949128ba5ebcb1b9/contract';
import endContract from '../../snapshots/b3e529fdda799eadb63c4063d65e03f4cd3a3b4e8b923a76949128ba5ebcb1b9/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/bbbfd31aecc5005a87c4761b1d94fd81938c0cdde60a36086db8c7045c90f5c7/contract';
import startContract from '../../snapshots/bbbfd31aecc5005a87c4761b1d94fd81938c0cdde60a36086db8c7045c90f5c7/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, col, fn, primaryKey, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({
        schema: 'public',
        table: 'User',
        constraint: 'User_anilistAccessToken_key',
      }),
      this.createTable({
        schema: 'public',
        table: 'Journal',
        columns: [
          col('animeId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('content', 'text', { codecRef: { codecId: 'pg/text@1' } }),
          col('createdAt', 'timestamptz(3)', {
            notNull: true,
            default: fn(sql`now()`),
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('id', 'SERIAL', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
          col('rating', 'int4', { codecRef: { codecId: 'pg/int4@1' } }),
          col('updatedAt', 'timestamptz(3)', {
            notNull: true,
            codecRef: { codecId: 'pg/timestamptz-date@1', typeParams: { precision: 3 } },
          }),
          col('userId', 'int4', { notNull: true, codecRef: { codecId: 'pg/int4@1' } }),
        ],
        constraints: [primaryKey(['id'])],
      }),
      this.addUnique({
        schema: 'public',
        table: 'Journal',
        constraint: 'Journal_userId_animeId_key',
        columns: ['userId', 'animeId'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Journal',
        index: 'Journal_userId_idx_a489d58a',
        columns: ['userId'],
      }),
      this.addForeignKey({
        schema: 'public',
        table: 'Journal',
        foreignKey: {
          name: 'Journal_userId_fkey',
          columns: ['userId'],
          references: { schema: 'public', table: 'User', columns: ['id'] },
        },
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
