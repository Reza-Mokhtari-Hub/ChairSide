import { ClinicalGuide } from '../../types/clinical';
import { ORTHODONTICS_GUIDES_PART1 } from './ortho/part1';
import { ORTHODONTICS_GUIDES_PART2 } from './ortho/part2';

export const ORTHODONTICS_GUIDES: ClinicalGuide[] = [
  ...ORTHODONTICS_GUIDES_PART1,
  ...ORTHODONTICS_GUIDES_PART2,
];

export { ORTHODONTICS_CLAIM_REGISTER } from './ortho/claimRegister';
