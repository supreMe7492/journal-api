#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/40135f2f4689b4c5a016c2d0853c0aae392e85044e5a004836be8661a0201336/contract';
import startContract from '../../snapshots/40135f2f4689b4c5a016c2d0853c0aae392e85044e5a004836be8661a0201336/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/aac0ffb4b8a19e9ff1d1921b48e70543ed29dcaf30bf2371018adac825ef867f/contract';
import endContract from '../../snapshots/aac0ffb4b8a19e9ff1d1921b48e70543ed29dcaf30bf2371018adac825ef867f/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.dropConstraint({ schema: 'public', table: 'Session', constraint: 'Session_sid_key' }),
      this.dropConstraint({
        schema: 'public',
        table: 'Session',
        constraint: 'Session_pkey',
        kind: 'primaryKey',
      }),
      this.dropColumn({ schema: 'public', table: 'Session', column: 'data' }),
      this.dropColumn({ schema: 'public', table: 'Session', column: 'expiresAt' }),
      this.dropColumn({ schema: 'public', table: 'Session', column: 'id' }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Session',
        column: 'expire',
        type: 'timestamptz(3)',
        temporaryDefault: sql`'epoch'`,
      }),
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'Session',
        column: 'sess',
        type: 'json',
        temporaryDefault: sql`'{}'::json`,
      }),
      this.addPrimaryKey({
        schema: 'public',
        table: 'Session',
        constraint: 'Session_pkey',
        columns: ['sid'],
      }),
      this.createIndex({
        schema: 'public',
        table: 'Session',
        index: 'Session_expire_idx_de184067',
        columns: ['expire'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
