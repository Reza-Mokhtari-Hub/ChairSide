import { ClinicalGuide } from '../../types/clinical';
import { ENDODONTICS_GUIDES_PART1 } from './endo/part1';
import { ENDODONTICS_GUIDES_PART2 } from './endo/part2';
import { ENDODONTICS_GUIDES_PART3 } from './endo/part3';

export const ENDODONTICS_GUIDES: ClinicalGuide[] = [
  ...ENDODONTICS_GUIDES_PART1,
  ...ENDODONTICS_GUIDES_PART2,
  ...ENDODONTICS_GUIDES_PART3,
];

export { ENDODONTICS_CLAIM_REGISTER } from './endo/claimRegister';

