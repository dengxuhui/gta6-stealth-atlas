import type { TacticalLocation } from '../types/tactical';
import { KOLT_HIDEOUTS } from './hideouts/kolt';
import { KINGFISHERS_HIDEOUTS } from './hideouts/kingfishers';

export const SEED_LOCATIONS: TacticalLocation[] = [
  ...KOLT_HIDEOUTS,
  ...KINGFISHERS_HIDEOUTS,
];
