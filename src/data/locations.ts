import type { TacticalLocation } from '../types/tactical';
import { KOLT_HIDEOUTS } from './hideouts/kolt';
import { KINGFISHERS_HIDEOUTS } from './hideouts/kingfishers';
import { M7_HIDEOUTS } from './hideouts/m7';
import { POLILLA_HIDEOUTS } from './hideouts/polilla';
import { GUARDIA_HIDEOUTS } from './hideouts/guardia';
import { FINAL_CHAPTER_HIDEOUTS } from './hideouts/finalChapter';
import { PTT_HIDEOUTS } from './hideouts/ptt';
import { SAN4SAN_HIDEOUTS } from './hideouts/san4san';
import { INDEPENDENT_PART1_HIDEOUTS } from './hideouts/independent1';
import { INDEPENDENT_PART2_HIDEOUTS } from './hideouts/independent2';
import { PAYDAY_LOAN_LOCATIONS } from './robberies/paydayLoans';
import { MAJOR_BANK_LOCATIONS } from './robberies/majorBanks';
import { SMALL_BANK_LOCATIONS } from './robberies/smallBanks';
import { PAWN_SHOP_LOCATIONS } from './robberies/pawnShops';
import { JEWELRY_PART1_LOCATIONS } from './robberies/jewelryPart1';
import { JEWELRY_PART2_LOCATIONS } from './robberies/jewelryPart2';

export const SEED_LOCATIONS: TacticalLocation[] = [
  ...KOLT_HIDEOUTS,
  ...KINGFISHERS_HIDEOUTS,
  ...M7_HIDEOUTS,
  ...POLILLA_HIDEOUTS,
  ...GUARDIA_HIDEOUTS,
  ...FINAL_CHAPTER_HIDEOUTS,
  ...PTT_HIDEOUTS,
  ...SAN4SAN_HIDEOUTS,
  ...INDEPENDENT_PART1_HIDEOUTS,
  ...INDEPENDENT_PART2_HIDEOUTS,
  ...PAYDAY_LOAN_LOCATIONS,
  ...MAJOR_BANK_LOCATIONS,
  ...SMALL_BANK_LOCATIONS,
  ...PAWN_SHOP_LOCATIONS,
  ...JEWELRY_PART1_LOCATIONS,
  ...JEWELRY_PART2_LOCATIONS,
];
