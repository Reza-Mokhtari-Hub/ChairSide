import { ClinicalGuide } from '../../types/clinical';
import { PROSTHODONTICS_GUIDES_PART1 } from './prostho/part1';
import { PROSTHODONTICS_GUIDES_PART2 } from './prostho/part2';
import { PROSTHODONTICS_GUIDES_PART3 } from './prostho/part3';

export {
  PROSTHODONTICS_CLAIM_REGISTER,
  type ClaimVerificationStatus,
  type ProsthodonticClaimRecord,
} from './prostho/claimRegister';

export const PROSTHODONTICS_GUIDES: ClinicalGuide[] = [
  ...PROSTHODONTICS_GUIDES_PART1,
  ...PROSTHODONTICS_GUIDES_PART2,
  ...PROSTHODONTICS_GUIDES_PART3,
];
