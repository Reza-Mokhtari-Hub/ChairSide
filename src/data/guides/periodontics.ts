import { ClinicalGuide } from '../../types/clinical';
import { PERIODONTICS_GUIDES_PART1 } from './perio/part1';
import { PERIODONTICS_GUIDES_PART2 } from './perio/part2';
import { PERIODONTICS_GUIDES_PART3 } from './perio/part3';

export {
  PERIODONTICS_CLAIM_REGISTER,
  type PeriodonticsClaimRecord,
  type PeriodonticsClaimVerificationStatus,
  type PeriodonticsEvidenceScope,
} from './perio/claimRegister';

export const PERIODONTICS_GUIDES: ClinicalGuide[] = [
  ...PERIODONTICS_GUIDES_PART1,
  ...PERIODONTICS_GUIDES_PART2,
  ...PERIODONTICS_GUIDES_PART3,
];
