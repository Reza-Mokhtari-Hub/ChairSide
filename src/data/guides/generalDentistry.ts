import { ClinicalGuide } from '../../types/clinical';
import { GENERAL_GUIDES_PART1 } from './general/part1';
import { GENERAL_GUIDES_PART2 } from './general/part2';

export {
  GENERAL_DENTISTRY_CLAIM_REGISTER,
  type GeneralDentistryClaimRecord,
  type GeneralDentistryClaimVerificationStatus,
  type GeneralDentistryEvidenceScope,
} from './general/claimRegister';

export const GENERAL_DENTISTRY_GUIDES: ClinicalGuide[] = [
  ...GENERAL_GUIDES_PART1,
  ...GENERAL_GUIDES_PART2,
];
