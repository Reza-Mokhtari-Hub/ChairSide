import { ClinicalGuide } from '../../types/clinical';
import { ANESTHESIA_GUIDES_PART1 } from './anesthesia/part1';
import { ANESTHESIA_GUIDES_PART2 } from './anesthesia/part2';
export { ANESTHESIA_CLAIM_REGISTER } from './anesthesia/claimRegister';
export type {
  AnesthesiaClaimRecord,
  AnesthesiaClaimVerificationStatus,
  AnesthesiaEvidenceScope,
} from './anesthesia/claimRegister';

export const ANESTHESIA_GUIDES: ClinicalGuide[] = [
  ...ANESTHESIA_GUIDES_PART1,
  ...ANESTHESIA_GUIDES_PART2,
];
