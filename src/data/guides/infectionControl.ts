import { ClinicalGuide } from '../../types/clinical';
import { INFECTION_GUIDES_PART1 } from './infection/part1';
import { INFECTION_GUIDES_PART2 } from './infection/part2';
export { INFECTION_CONTROL_CLAIM_REGISTER } from './infection/claimRegister';
export type {
  InfectionClaimRecord,
  InfectionClaimVerificationStatus,
  InfectionEvidenceScope,
} from './infection/claimRegister';

export const INFECTION_CONTROL_GUIDES: ClinicalGuide[] = [
  ...INFECTION_GUIDES_PART1,
  ...INFECTION_GUIDES_PART2,
];
