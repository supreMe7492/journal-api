#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/1f49181829b08224ee55e74cf9a8baf8ae4585ae9d50f57b2aaded75435ab9ce/contract';
import endContract from '../../snapshots/1f49181829b08224ee55e74cf9a8baf8ae4585ae9d50f57b2aaded75435ab9ce/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/aac0ffb4b8a19e9ff1d1921b48e70543ed29dcaf30bf2371018adac825ef867f/contract';
import startContract from '../../snapshots/aac0ffb4b8a19e9ff1d1921b48e70543ed29dcaf30bf2371018adac825ef867f/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'User',
        column: 'accessTokenExpiresAt',
        type: 'int8',
        temporaryDefault: sql`0`,
      }),
      this.addRequiredColumnToEmptyTable({
        schema: 'public',
        table: 'User',
        column: 'anilistAccessToken',
        type: 'text',
      }),
      this.addUnique({
        schema: 'public',
        table: 'User',
        constraint: 'User_anilistAccessToken_key',
        columns: ['anilistAccessToken'],
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
