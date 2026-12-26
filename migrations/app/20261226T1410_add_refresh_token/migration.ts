#!/usr/bin/env -S node
import type { Contract as Start } from '../../snapshots/1f49181829b08224ee55e74cf9a8baf8ae4585ae9d50f57b2aaded75435ab9ce/contract';
import startContract from '../../snapshots/1f49181829b08224ee55e74cf9a8baf8ae4585ae9d50f57b2aaded75435ab9ce/contract.json' with { type: 'json' };
import type { Contract as End } from '../../snapshots/bbbfd31aecc5005a87c4761b1d94fd81938c0cdde60a36086db8c7045c90f5c7/contract';
import endContract from '../../snapshots/bbbfd31aecc5005a87c4761b1d94fd81938c0cdde60a36086db8c7045c90f5c7/contract.json' with { type: 'json' };
import { Migration, MigrationCLI, sql } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [
      this.addColumnWithTemporaryDefault({
        schema: 'public',
        table: 'User',
        column: 'anilistRefreshToken',
        type: 'text',
        temporaryDefault: sql`''`,
      }),
    ];
  }
}

MigrationCLI.run(import.meta.url, M);
