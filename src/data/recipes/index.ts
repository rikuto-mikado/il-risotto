import type { Recipe } from '../../types.ts';
import { M1_CORE } from './m1-core.ts';
import { M2_VEG } from './m2-veg.ts';
import { M3_FOREST } from './m3-forest.ts';
import { M4_MEAT } from './m4-meat.ts';
import { M5_SEAFOOD } from './m5-seafood.ts';
import { M6_DIVERGENT } from './m6-divergent.ts';

export const RECIPES: Recipe[] = [
  ...M1_CORE,
  ...M2_VEG,
  ...M3_FOREST,
  ...M4_MEAT,
  ...M5_SEAFOOD,
  ...M6_DIVERGENT,
];
