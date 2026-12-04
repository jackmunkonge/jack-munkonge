import * as migration_20261204_132952_initial from './20261204_132952_initial';
import * as migration_20261204_174009_content_model from './20261204_174009_content_model';

export const migrations = [
  {
    up: migration_20261204_132952_initial.up,
    down: migration_20261204_132952_initial.down,
    name: '20261204_132952_initial',
  },
  {
    up: migration_20261204_174009_content_model.up,
    down: migration_20261204_174009_content_model.down,
    name: '20261204_174009_content_model'
  },
];
