import * as migration_20261204_132952_initial from './20261204_132952_initial';
import * as migration_20261204_174009_content_model from './20261204_174009_content_model';
import * as migration_20261204_200813_rate_limits from './20261204_200813_rate_limits';
import * as migration_20261206_195809_slide_blocks from './20261206_195809_slide_blocks';
import * as migration_20261206_195814_remove_old_blocks from './20261206_195814_remove_old_blocks';
import * as migration_20261206_202059 from './20261206_202059';
import * as migration_20261207_160511_gallery_stack from './20261207_160511_gallery_stack';
import * as migration_20261207_161513_objections from './20261207_161513_objections';

export const migrations = [
  {
    up: migration_20261204_132952_initial.up,
    down: migration_20261204_132952_initial.down,
    name: '20261204_132952_initial',
  },
  {
    up: migration_20261204_174009_content_model.up,
    down: migration_20261204_174009_content_model.down,
    name: '20261204_174009_content_model',
  },
  {
    up: migration_20261204_200813_rate_limits.up,
    down: migration_20261204_200813_rate_limits.down,
    name: '20261204_200813_rate_limits',
  },
  {
    up: migration_20261206_195809_slide_blocks.up,
    down: migration_20261206_195809_slide_blocks.down,
    name: '20261206_195809_slide_blocks',
  },
  {
    up: migration_20261206_195814_remove_old_blocks.up,
    down: migration_20261206_195814_remove_old_blocks.down,
    name: '20261206_195814_remove_old_blocks',
  },
  {
    up: migration_20261206_202059.up,
    down: migration_20261206_202059.down,
    name: '20261206_202059',
  },
  {
    up: migration_20261207_160511_gallery_stack.up,
    down: migration_20261207_160511_gallery_stack.down,
    name: '20261207_160511_gallery_stack',
  },
  {
    up: migration_20261207_161513_objections.up,
    down: migration_20261207_161513_objections.down,
    name: '20261207_161513_objections'
  },
];
