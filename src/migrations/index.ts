import * as migration_20261204_201057_initial from './20261204_201057_initial'

export const migrations = [
  {
    up: migration_20261204_201057_initial.up,
    down: migration_20261204_201057_initial.down,
    name: '20261204_201057_initial',
  },
]
