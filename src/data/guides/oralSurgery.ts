import { ClinicalGuide } from '../../types/clinical';
import { ORAL_SURGERY_GUIDES_PART1 } from './oralSurg/part1';
import { ORAL_SURGERY_GUIDES_PART2 } from './oralSurg/part2';
import { ORAL_SURGERY_GUIDES_PART3 } from './oralSurg/part3';

export {
  ORAL_SURGERY_CLAIM_REGISTER,
  type OralSurgeryClaimRecord,
  type OralSurgeryClaimVerificationStatus,
} from './oralSurg/claimRegister';

export const ORAL_SURGERY_GUIDES: ClinicalGuide[] = [
  ...ORAL_SURGERY_GUIDES_PART1,
  ...ORAL_SURGERY_GUIDES_PART2,
  ...ORAL_SURGERY_GUIDES_PART3,
];
