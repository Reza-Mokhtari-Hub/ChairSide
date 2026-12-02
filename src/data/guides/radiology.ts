import { ClinicalGuide } from '../../types/clinical';
import { RADIOLOGY_GUIDES_PART1 } from './rad/part1';
import { RADIOLOGY_GUIDES_PART2 } from './rad/part2';
import { RADIOLOGY_GUIDES_PART3 } from './rad/part3';

export {
  ORAL_RADIOLOGY_CLAIM_REGISTER,
  type OralRadiologyClaimRecord,
  type OralRadiologyClaimVerificationStatus,
  type OralRadiologyEvidenceScope,
} from './rad/claimRegister';

export const RADIOLOGY_GUIDES: ClinicalGuide[] = [
  ...RADIOLOGY_GUIDES_PART1,
  ...RADIOLOGY_GUIDES_PART2,
  ...RADIOLOGY_GUIDES_PART3,
];
