import { ClinicalGuide } from '../../types/clinical';
import { MATERIALS_GUIDES_PART1 } from './materials/part1';
import { MATERIALS_GUIDES_PART2 } from './materials/part2';
import { MATERIALS_GUIDES_PART3 } from './materials/part3';

export {
  DENTAL_MATERIALS_CLAIM_REGISTER,
  type DentalMaterialsClaimRecord,
  type DentalMaterialsClaimVerificationStatus,
  type DentalMaterialsEvidenceScope,
} from './materials/claimRegister';

export const DENTAL_MATERIALS_GUIDES: ClinicalGuide[] = [
  ...MATERIALS_GUIDES_PART1,
  ...MATERIALS_GUIDES_PART2,
  ...MATERIALS_GUIDES_PART3,
];
