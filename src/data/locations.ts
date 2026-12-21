import type { TacticalLocation } from '../types/tactical';
import { KOLT_HIDEOUTS } from './hideouts/kolt';
import { KINGFISHERS_HIDEOUTS } from './hideouts/kingfishers';
import { M7_HIDEOUTS } from './hideouts/m7';
import { POLILLA_HIDEOUTS } from './hideouts/polilla';
import { GUARDIA_HIDEOUTS } from './hideouts/guardia';

export const SEED_LOCATIONS: TacticalLocation[] = [
  ...KOLT_HIDEOUTS,
  ...KINGFISHERS_HIDEOUTS,
  ...M7_HIDEOUTS,
  ...POLILLA_HIDEOUTS,
  ...GUARDIA_HIDEOUTS,
];
