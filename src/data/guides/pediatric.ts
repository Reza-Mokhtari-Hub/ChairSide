import { ClinicalGuide } from '../../types/clinical';
import { PEDIATRIC_GUIDES_PART1 } from './pediatric/part1';
import { PEDIATRIC_GUIDES_PART2 } from './pediatric/part2';

export const PEDIATRIC_GUIDES: ClinicalGuide[] = [
  ...PEDIATRIC_GUIDES_PART1,
  ...PEDIATRIC_GUIDES_PART2,
];

export { PEDIATRIC_CLAIM_REGISTER } from './pediatric/claimRegister';
