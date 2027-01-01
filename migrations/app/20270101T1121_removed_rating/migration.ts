#!/usr/bin/env -S node
import type { Contract as End } from '../../snapshots/21732de1988aca4ea708d660b23823adab0b2a31015ed176e9f2ee1d8271eb21/contract';
import endContract from '../../snapshots/21732de1988aca4ea708d660b23823adab0b2a31015ed176e9f2ee1d8271eb21/contract.json' with { type: 'json' };
import type { Contract as Start } from '../../snapshots/b3e529fdda799eadb63c4063d65e03f4cd3a3b4e8b923a76949128ba5ebcb1b9/contract';
import startContract from '../../snapshots/b3e529fdda799eadb63c4063d65e03f4cd3a3b4e8b923a76949128ba5ebcb1b9/contract.json' with { type: 'json' };
import { Migration, MigrationCLI } from '@prisma/orm-postgres/migration';

export default class M extends Migration<Start, End> {
  override readonly startContractJson = startContract;
  override readonly endContractJson = endContract;

  override get operations() {
    return [this.dropColumn({ schema: 'public', table: 'Journal', column: 'rating' })];
  }
}

MigrationCLI.run(import.meta.url, M);
