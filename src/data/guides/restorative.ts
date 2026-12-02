import { ClinicalGuide } from '../../types/clinical';
import { RESTORATIVE_GUIDES_PART1 } from './restorative/part1';
import { RESTORATIVE_GUIDES_PART2 } from './restorative/part2';
import { RESTORATIVE_GUIDES_PART3 } from './restorative/part3';

export const RESTORATIVE_GUIDES: ClinicalGuide[] = [
  ...RESTORATIVE_GUIDES_PART1,
  ...RESTORATIVE_GUIDES_PART2,
  ...RESTORATIVE_GUIDES_PART3,
];

export { RESTORATIVE_CLAIM_REGISTER } from './restorative/claimRegister';

