import * as migration_20261124_171550_initial from './20261124_171550_initial'
import * as migration_20261204_201057_v5_portfolio from './20261204_201057_v5_portfolio'

export const migrations = [
  {
    up: migration_20261124_171550_initial.up,
    down: migration_20261124_171550_initial.down,
    name: '20261124_171550_initial',
  },
  {
    up: migration_20261204_201057_v5_portfolio.up,
    down: migration_20261204_201057_v5_portfolio.down,
    name: '20261204_201057_v5_portfolio',
  },
]
