import type { TacticalLocation } from '../types/tactical';
import { KOLT_HIDEOUTS } from './hideouts/kolt';
import { KINGFISHERS_HIDEOUTS } from './hideouts/kingfishers';
import { M7_HIDEOUTS } from './hideouts/m7';
import { POLILLA_HIDEOUTS } from './hideouts/polilla';
import { GUARDIA_HIDEOUTS } from './hideouts/guardia';
import { FINAL_CHAPTER_HIDEOUTS } from './hideouts/finalChapter';
import { PTT_HIDEOUTS } from './hideouts/ptt';

export const SEED_LOCATIONS: TacticalLocation[] = [
  ...KOLT_HIDEOUTS,
  ...KINGFISHERS_HIDEOUTS,
  ...M7_HIDEOUTS,
  ...POLILLA_HIDEOUTS,
  ...GUARDIA_HIDEOUTS,
  ...FINAL_CHAPTER_HIDEOUTS,
  ...PTT_HIDEOUTS,
];
