import { ClinicalGuide } from '../../types/clinical';
import { ANESTHESIA_GUIDES } from './anesthesia';
import { DENTAL_MATERIALS_GUIDES } from './dentalMaterials';
import { ENDODONTICS_GUIDES } from './endodontics';
import { GENERAL_DENTISTRY_GUIDES } from './generalDentistry';
import { INFECTION_CONTROL_GUIDES } from './infectionControl';
import { ORAL_SURGERY_GUIDES } from './oralSurgery';
import { ORTHODONTICS_GUIDES } from './orthodontics';
import { PEDIATRIC_GUIDES } from './pediatric';
import { PERIODONTICS_GUIDES } from './periodontics';
import { PROSTHODONTICS_GUIDES } from './prosthodontics';
import { RADIOLOGY_GUIDES } from './radiology';
import { RESTORATIVE_GUIDES } from './restorative';

export const CLINICAL_GUIDES: ClinicalGuide[] = [
  ...ENDODONTICS_GUIDES,
  ...RESTORATIVE_GUIDES,
  ...PROSTHODONTICS_GUIDES,
  ...PERIODONTICS_GUIDES,
  ...ORAL_SURGERY_GUIDES,
  ...PEDIATRIC_GUIDES,
  ...ORTHODONTICS_GUIDES,
  ...RADIOLOGY_GUIDES,
  ...ANESTHESIA_GUIDES,
  ...INFECTION_CONTROL_GUIDES,
  ...DENTAL_MATERIALS_GUIDES,
  ...GENERAL_DENTISTRY_GUIDES,
];

export {
  ANESTHESIA_GUIDES,
  DENTAL_MATERIALS_GUIDES,
  ENDODONTICS_GUIDES,
  GENERAL_DENTISTRY_GUIDES,
  INFECTION_CONTROL_GUIDES,
  ORAL_SURGERY_GUIDES,
  ORTHODONTICS_GUIDES,
  PEDIATRIC_GUIDES,
  PERIODONTICS_GUIDES,
  PROSTHODONTICS_GUIDES,
  RADIOLOGY_GUIDES,
  RESTORATIVE_GUIDES,
};
