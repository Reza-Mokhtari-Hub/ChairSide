export type OralRadiologyClaimVerificationStatus =
  | 'SOURCE-RECORD-VERIFIED'
  | 'CLAIM-SUPPORTED'
  | 'TEXTBOOK-TOPIC-LEVEL'
  | 'MANUFACTURER-IFU-REQUIRED'
  | 'LOCAL-PROTOCOL-REQUIRED'
  | 'SOURCE-REQUIRED';

export type OralRadiologyEvidenceScope =
  | 'abstract'
  | 'official-guideline'
  | 'textbook-topic'
  | 'manufacturer-ifu'
  | 'local-protocol'
  | 'source-required';

export interface OralRadiologyClaimRecord {
  claimId: string;
  guideId: string;
  exactClaim: string;
  sourceId: string;
  authorOrOrganization: string;
  publicationYear: string;
  editionOrJournal: string;
  doiOrUrl?: string;
  inspectedSectionOrScope: string;
  evidenceScope: OralRadiologyEvidenceScope;
  evidenceSummary: string;
  verificationStatus: OralRadiologyClaimVerificationStatus;
  remainingUncertainty: string;
}

export const ORAL_RADIOLOGY_CLAIM_REGISTER: OralRadiologyClaimRecord[] = [
  // =========================================================================
  // 1. radio-paralleling-pa (8 claims)
  // =========================================================================
  {
    claimId: 'CLM-RAD-01',
    guideId: 'radio-paralleling-pa',
    exactClaim:
      'Intraoral periapical and occlusal radiographs must be ordered only after patient history and clinical examination establish an individualized diagnostic indication rather than routine blanket scheduling.',
    sourceId: 'ada-rad',
    authorOrOrganization: 'American Dental Association (ADA) & U.S. FDA',
    publicationYear: '2012',
    editionOrJournal: 'ADA/FDA Dental Radiographic Examinations Recommendations',
    inspectedSectionOrScope: 'Inspected official ADA/FDA selection criteria framework summary',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Establishes that radiographic examinations must follow clinical examination and risk assessment rather than predetermined calendar-based intervals.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Specific patient-risk recall interval tables require full-guideline table consultation paired with clinical caries/periodontal judgment.',
  },
  {
    claimId: 'CLM-RAD-02',
    guideId: 'radio-paralleling-pa',
    exactClaim:
      'The paralleling (right-angle) technique minimizes magnification and dimensional distortion by aligning the receptor parallel to the tooth long axis, directing the central ray perpendicular to both, and using an increased source-to-receptor distance with XCP alignment.',
    sourceId: 'white-pharoah-rad',
    authorOrOrganization: 'Mallya SM, Lam EWN — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "White and Pharoah's Oral Radiology: Principles and Interpretation (8th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Intraoral Projection Geometry & Paralleling Technique (no page-level audit)',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Standard oral radiology textbook reference defining the five geometric principles of paralleling radiography compared with bisecting-angle limitations.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Exact textbook chapter/page numbers and experimental distortion figures were not audited page-by-page.',
  },
  {
    claimId: 'CLM-RAD-03',
    guideId: 'radio-paralleling-pa',
    exactClaim:
      'Supplemental occlusal radiography aids buccolingual/palatal localization of impacted teeth, detection of floor-of-mouth sialoliths, jaw fracture assessment, and intraoral imaging when trismus or pediatric tolerance precludes XCP holders.',
    sourceId: 'white-pharoah-rad',
    authorOrOrganization: 'Mallya SM, Lam EWN — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "White and Pharoah's Oral Radiology: Principles and Interpretation (8th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Occlusal Radiographic Projections (no page-level audit)',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Identifies clinical indications and beam angulation concepts for maxillary and mandibular occlusal views as complements to periapical films.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Exact occlusal angulation tables and pediatric positioning variations were not verified at page level.',
  },
  {
    claimId: 'CLM-RAD-04',
    guideId: 'radio-paralleling-pa',
    exactClaim:
      'When 2D periapical landmarks or multiple canals overlap, shifting horizontal tubehead angulation using the SLOB (Same Lingual, Opposite Buccal) rule separates superimposed roots, canals, and anatomic structures.',
    sourceId: 'cohen-endo',
    authorOrOrganization: 'Berman LH, Hargreaves KM — Elsevier',
    publicationYear: '2021',
    editionOrJournal: "Cohen's Pathways of the Pulp (12th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Radiographic Localization & Buccal Object / SLOB Rule',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Core textbook localization principle differentiating buccal vs. lingual/palatal objects via horizontal X-ray beam shift.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Exact page-level illustrations and multi-angle root-fracture diagnostic sensitivity limits were not inspected.',
  },
  {
    claimId: 'CLM-RAD-05',
    guideId: 'radio-paralleling-pa',
    exactClaim:
      'Digital intraoral radiographic sensors and phosphor plates contact mucous membranes as semi-critical devices and require FDA-cleared single-use barriers followed by cleaning and intermediate-level disinfection if not heat-sterilizable.',
    sourceId: 'cdc-infection',
    authorOrOrganization: 'Centers for Disease Control and Prevention (CDC)',
    publicationYear: '2016',
    editionOrJournal: 'Summary of Infection Prevention Practices in Dental Settings',
    doiOrUrl: 'https://www.cdc.gov/dental-infection-control/hcp/summary/',
    inspectedSectionOrScope: 'Inspected CDC Dental Summary guidance on semi-critical digital radiography sensors',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Classifies intraoral sensors as semi-critical instruments requiring protective barriers plus cleaning and EPA-registered intermediate-level (tuberculocidal) disinfection between patients.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Chemical compatibility with specific CMOS sensors or PSP phosphor coatings must still be confirmed in each manufacturer IFU.',
  },
  {
    claimId: 'CLM-RAD-06',
    guideId: 'radio-paralleling-pa',
    exactClaim:
      'Fetal radiation dose from justified dental radiography is negligible, so pregnancy is not a contraindication to essential or urgent periapical imaging when optimized under ALARA principles.',
    sourceId: 'ec-rp136-2004',
    authorOrOrganization: 'European Commission, Directorate-General for Energy and Transport',
    publicationYear: '2004',
    editionOrJournal: 'Radiation Protection No. 136: European Guidelines on Radiation Protection in Dental Radiology',
    inspectedSectionOrScope: 'Bibliographic identity (ISBN: 92-894-5958-1) & IAEA/EU secondary summary only; full EC RP 136 PDF not inspected verbatim',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Secondary official radiation-protection summaries report negligible fetal dose from dental radiography under EC RP 136, while exact primary PDF text and quantitative annex tables were not opened.',
    verificationStatus: 'SOURCE-RECORD-VERIFIED',
    remainingUncertainty:
      'Full EC RP 136 PDF pregnancy chapter and quantitative fetal dose tables must be inspected directly before upgrading to CLAIM-SUPPORTED.',
  },
  {
    claimId: 'CLM-RAD-07',
    guideId: 'radio-paralleling-pa',
    exactClaim:
      'Exact periapical kVp, mA, and exposure-time presets for adult and pediatric sensors/PSP plates must be taken strictly from each X-ray generator and receptor manufacturer IFU rather than universal fixed estimates.',
    sourceId: 'manufacturer-ifu-unverified',
    authorOrOrganization: 'Specific Device / Receptor Manufacturer (Verify Locally)',
    publicationYear: 'Current',
    editionOrJournal: 'Official Product Instructions for Use (IFU)',
    inspectedSectionOrScope: 'Device-specific exposure parameter boundary',
    evidenceScope: 'manufacturer-ifu',
    evidenceSummary:
      'Generator waveform, source-to-skin distance, and digital receptor sensitivity vary widely across systems, forbidding invented universal kVp/mA/second numbers.',
    verificationStatus: 'MANUFACTURER-IFU-REQUIRED',
    remainingUncertainty:
      'Each clinic must bind its posted technique chart to the exact installed intraoral unit and sensor/plate IFU.',
  },
  {
    claimId: 'CLM-RAD-08',
    guideId: 'radio-paralleling-pa',
    exactClaim:
      'Exact percentage dose reduction achieved by rectangular collimation relative to circular cones in specific intraoral setups varies by receptor size and beam geometry and was not verified from primary dosimetry tables.',
    sourceId: 'ncrp-177-2019',
    authorOrOrganization: 'National Council on Radiation Protection and Measurements (NCRP)',
    publicationYear: '2019',
    editionOrJournal: 'NCRP Report No. 177: Radiation Protection in Dentistry and Oral & Maxillofacial Imaging',
    inspectedSectionOrScope: 'Bibliographic record verified; exact numerical reduction tables in full report not inspected verbatim',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'NCRP 177 establishes rectangular collimation as a major patient dose-reduction practice, while exact percentage ranges depend on cone diameter and film/sensor dimensions.',
    verificationStatus: 'SOURCE-RECORD-VERIFIED',
    remainingUncertainty:
      'Full-text NCRP 177 chapter tables must be inspected before quoting any fixed percentage reduction range.',
  },

  // =========================================================================
  // 2. rad-bitewing (8 claims)
  // =========================================================================
  {
    claimId: 'CLM-RAD-09',
    guideId: 'rad-bitewing',
    exactClaim:
      'Bitewing radiography uses approximately +10° downward vertical angulation with the horizontal central ray aimed directly through interproximal contacts to avoid horizontal overlap.',
    sourceId: 'white-pharoah-rad',
    authorOrOrganization: 'Mallya SM, Lam EWN — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "White and Pharoah's Oral Radiology: Principles and Interpretation (8th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Bitewing Technique & Angulation Principles',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Standard textbook rule compensating for maxillary palatal crown inclination and palatal curve to display both arches and open proximal contacts.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Individual arch curvature variations (e.g., separate premolar vs. molar projections) depend on clinical arch geometry and exact textbook section review.',
  },
  {
    claimId: 'CLM-RAD-10',
    guideId: 'rad-bitewing',
    exactClaim:
      'Vertical bitewings orient the receptor vertically to capture deeper alveolar bone crests in patients with moderate-to-severe periodontal bone loss where horizontal bitewings truncate crestal bone.',
    sourceId: 'white-pharoah-rad',
    authorOrOrganization: 'Mallya SM, Lam EWN — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "White and Pharoah's Oral Radiology: Principles and Interpretation (8th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Vertical Bitewing Indications in Periodontitis',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Describes vertical receptor orientation when horizontal bitewings fail to encompass recessed interdental alveolar bone levels.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Exact bone-loss millimeter thresholds triggering switch to vertical bitewings require textbook/perio guideline cross-check.',
  },
  {
    claimId: 'CLM-RAD-11',
    guideId: 'rad-bitewing',
    exactClaim:
      'Bitewing recall intervals must be individualized according to patient caries risk, age, and clinical examination findings rather than fixed universal 6- or 12-month intervals.',
    sourceId: 'ada-rad',
    authorOrOrganization: 'American Dental Association (ADA) & U.S. FDA',
    publicationYear: '2012',
    editionOrJournal: 'ADA/FDA Dental Radiographic Examinations Recommendations',
    inspectedSectionOrScope: 'Inspected official ADA/FDA recall selection criteria framework',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Replaces uniform routine bitewing intervals with caries-risk and dentition-stage intervals following clinical inspection.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Exact month-range brackets for primary, transitional, adolescent, and adult low/high caries risk require checking the ADA/FDA selection table directly.',
  },
  {
    claimId: 'CLM-RAD-12',
    guideId: 'rad-bitewing',
    exactClaim:
      'Routine thyroid collars and lead abdominal aprons are recommended to be discontinued during intraoral dental radiography (including pediatric and pregnant patients) under ADA (2024) clinical recommendations, subject to applicable federal, state, and local laws.',
    sourceId: 'ada-radiation-safety-2024',
    authorOrOrganization: 'Benavides E, Krecioch JR, Connolly RT, et al. — ADA Council on Scientific Affairs',
    publicationYear: '2024',
    editionOrJournal: 'JADA 155(4):280–293.e4',
    doiOrUrl: 'https://doi.org/10.1016/j.adaj.2023.12.002',
    inspectedSectionOrScope: 'Inspected PubMed abstract (PMID: 38300176) and official ADA.org Feb 2024 clinical recommendation release (full JADA PDF not inspected)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Official ADA 2024 guidance release advises discontinuing routine patient lead aprons and thyroid collars across dental radiography including children and pregnant patients while emphasizing rectangular collimation and regulatory compliance.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Full JADA PDF evidence grading tables were not inspected; clinics must verify overriding regional or state statutory shielding mandates.',
  },
  {
    claimId: 'CLM-RAD-13',
    guideId: 'rad-bitewing',
    exactClaim:
      'Radiographs complement but do not replace clinical periodontal probing or direct caries examination, because 2D bitewings underestimate early buccal/lingual enamel demineralization and miss three-dimensional osseous defect morphology.',
    sourceId: 'white-pharoah-rad',
    authorOrOrganization: 'Mallya SM, Lam EWN — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "White and Pharoah's Oral Radiology: Principles and Interpretation (8th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Radiographic Caries & Periodontal Interpretation Limits',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Explains projection geometry limits requiring mineral loss prior to radiolucency visibility and buccal-lingual plate superimposition.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Exact mineral-loss percentage figures and sensitivity comparisons across enamel caries depths were not verified at full-text level.',
  },
  {
    claimId: 'CLM-RAD-14',
    guideId: 'rad-bitewing',
    exactClaim:
      'NCRP Report No. 177 strongly recommends using rectangular collimation rather than round collimation for intraoral radiography unless anatomic or patient-tolerance factors prevent it.',
    sourceId: 'ncrp-177-2019',
    authorOrOrganization: 'National Council on Radiation Protection and Measurements (NCRP)',
    publicationYear: '2019',
    editionOrJournal: 'NCRP Report No. 177: Radiation Protection in Dentistry and Oral & Maxillofacial Imaging',
    inspectedSectionOrScope: 'Inspected official NCRP/AAPM catalog summary for NCRP Report No. 177 (paywalled full report not inspected)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Official NCRP/AAPM catalog summary explicitly states that rectangular collimation is strongly recommended instead of round collimation in intraoral radiography.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Specific cone-cut mitigation techniques and exact XCP aiming-ring alignment details reside in textbooks and the paywalled full NCRP report.',
  },
  {
    claimId: 'CLM-RAD-15',
    guideId: 'rad-bitewing',
    exactClaim:
      'Pediatric bitewing receptor sizing (#0/#1 vs. #2), exposure presets, and bite-tab compatibility must follow the sensor/PSP and X-ray manufacturer IFU.',
    sourceId: 'manufacturer-ifu-unverified',
    authorOrOrganization: 'Specific Receptor & X-ray Manufacturer (Verify Locally)',
    publicationYear: 'Current',
    editionOrJournal: 'Official Product Instructions for Use (IFU)',
    inspectedSectionOrScope: 'Hardware dimension and exposure preset boundary',
    evidenceScope: 'manufacturer-ifu',
    evidenceSummary:
      'Physical sensor dimensions, housing edge thickness, and low-dose child settings differ across vendors.',
    verificationStatus: 'MANUFACTURER-IFU-REQUIRED',
    remainingUncertainty:
      'Requires direct verification against clinic-owned sensor/PSP sizes and generator technique chart.',
  },
  {
    claimId: 'CLM-RAD-16',
    guideId: 'rad-bitewing',
    exactClaim:
      'Criteria specifying when minor single-contact overlap on a bitewing requires a targeted second view versus acceptance without retake depend on diagnostic need and local clinic QA protocol.',
    sourceId: 'local-clinic-protocol-unverified',
    authorOrOrganization: 'Institutional QA / Clinic Protocol Verification Needed',
    publicationYear: 'Pending',
    editionOrJournal: 'Local Dental Radiology Quality Assurance Protocol',
    inspectedSectionOrScope: 'Clinic QA retake governance boundary',
    evidenceScope: 'local-protocol',
    evidenceSummary:
      'Retake acceptance thresholds balance caries-risk diagnostic urgency against radiation dose reduction under clinic QA auditing.',
    verificationStatus: 'LOCAL-PROTOCOL-REQUIRED',
    remainingUncertainty:
      'No universal automated numeric threshold dictates bitewing acceptance vs. retake across all clinical scenarios.',
  },

  // =========================================================================
  // 3. rad-panoramic (8 claims)
  // =========================================================================
  {
    claimId: 'CLM-RAD-17',
    guideId: 'rad-panoramic',
    exactClaim:
      'Accurate panoramic image geometry depends on positioning anterior teeth within the focal trough, leveling the Frankfort horizontal plane, maintaining an upright cervical spine, and pressing the full tongue against the hard palate.',
    sourceId: 'white-pharoah-rad',
    authorOrOrganization: 'Mallya SM, Lam EWN — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "White and Pharoah's Oral Radiology: Principles and Interpretation (8th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Panoramic Positioning, Focal Trough & Error Patterns',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Establishes characteristic distortion signatures when chin tilt, anteroposterior focal trough position, tongue contact, or spinal posture deviate.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Machine-specific focal trough widths and laser landmarks vary slightly across panoramic unit models.',
  },
  {
    claimId: 'CLM-RAD-18',
    guideId: 'rad-panoramic',
    exactClaim:
      'Panoramic radiography exhibits unequal horizontal/vertical magnification and lower spatial resolution than intraoral films, so it cannot replace bitewings/periapicals for incipient proximal caries or fine endodontic detail.',
    sourceId: 'white-pharoah-rad',
    authorOrOrganization: 'Mallya SM, Lam EWN — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "White and Pharoah's Oral Radiology: Principles and Interpretation (8th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Panoramic Image Limitations & Magnification',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Details intrinsic tomographic blurring outside the focal trough and anisotropic magnification preventing uncalibrated linear measurements.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Exact magnification factors depend on unit geometry and patient positioning.',
  },
  {
    claimId: 'CLM-RAD-19',
    guideId: 'rad-panoramic',
    exactClaim:
      'AAOMR (2023) recommends discontinuing gonadal, pelvic, and fetal shielding in all dentomaxillofacial imaging and discontinuing routine thyroid shielding during intraoral, panoramic, cephalometric, and CBCT imaging, subject to local laws.',
    sourceId: 'aaomr-2023-shielding',
    authorOrOrganization: 'Benavides E et al. — AAOMR',
    publicationYear: '2023',
    editionOrJournal: 'JADA 154(9):826–835.e2',
    doiOrUrl: 'https://doi.org/10.1016/j.adaj.2023.06.015',
    inspectedSectionOrScope: 'Inspected PubMed abstract (PMID: 37530694; full JADA PDF not inspected)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'PubMed abstract explicitly states risks of thyroid cancer and heritable radiation effects are negligible and recommends discontinuing gonadal/pelvic/fetal and thyroid shielding across all listed modalities.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Full JADA text was not inspected for modality-specific beam-artifact or retake rate discussions; clinics remain bound by applicable statutory shielding rules.',
  },
  {
    claimId: 'CLM-RAD-20',
    guideId: 'rad-panoramic',
    exactClaim:
      'In a cohort of 607 patients older than 60 years (>60 years), panoramic radiography detected incidental carotid artery calcifications (compared with CBCT) with 90.6% accuracy, 99.5% specificity, and 67.5% sensitivity (27.8% overall detection rate), supporting early vascular-disease screening relevance.',
    sourceId: 'most-2023-carotid',
    authorOrOrganization: 'Möst T, Winter L, Ballheimer YE, et al.',
    publicationYear: '2023',
    editionOrJournal: 'BMC Oral Health 23:949',
    doiOrUrl: 'https://doi.org/10.1186/s12903-023-03564-0',
    inspectedSectionOrScope: 'Inspected PubMed abstract (PMID: 38037004 / PMCID: PMC10691106) and key numeric findings',
    evidenceScope: 'abstract',
    evidenceSummary:
      'Demonstrates high specificity (99.5%) and moderate sensitivity (67.5%) of panoramic radiographs for incidental carotid artery calcifications relative to CBCT in patients >60 years, noting dentists can aid early vascular-disease detection.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Cohort restricted to patients >60 years; panoramic CAC alerts do not diagnose hemodynamic carotid stenosis, and specific medical duplex Doppler referral workflows were not evaluated in this study abstract.',
  },
  {
    claimId: 'CLM-RAD-21',
    guideId: 'rad-panoramic',
    exactClaim:
      'Panoramic and cephalometric radiographs in growing orthodontic patients must be ordered after clinical examination based on individualized diagnostic indication rather than routine blanket baseline or calendar scheduling.',
    sourceId: 'ada-rad',
    authorOrOrganization: 'American Dental Association (ADA) & U.S. FDA',
    publicationYear: '2012',
    editionOrJournal: 'ADA/FDA Dental Radiographic Examinations Recommendations',
    inspectedSectionOrScope: 'Inspected official ADA/FDA radiographic selection criteria summary (individualized post-exam justification)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Applies individualized clinical selection criteria to extraoral/orthodontic imaging rather than routine screening, keeping orthodontic CBCT recommendations strictly separated under AAOMR (2013).',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Specific orthodontic anomaly selection grids require consulting the full ADA/FDA selection tables directly.',
  },
  {
    claimId: 'CLM-RAD-22',
    guideId: 'rad-panoramic',
    exactClaim:
      'Clinical contact surfaces and reusable oral-contact accessories in dental radiography require single-use disposable barriers or cleaning and EPA-registered intermediate-level disinfection/sterilization between patients under CDC infection-prevention standards.',
    sourceId: 'cdc-infection',
    authorOrOrganization: 'Centers for Disease Control and Prevention (CDC)',
    publicationYear: '2016',
    editionOrJournal: 'Summary of Infection Prevention Practices in Dental Settings',
    doiOrUrl: 'https://www.cdc.gov/dental-infection-control/hcp/summary/',
    inspectedSectionOrScope: 'Inspected CDC dental infection-prevention summary on semi-critical instruments and clinical contact surfaces',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Supports single-use barriers, heat sterilization/disinfection of reusable intraoral components, and EPA intermediate-level surface disinfection of patient-contact equipment parts.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Exact chemical tolerance of specific panoramic acrylic chin rests, bite sticks, and laser windows must follow the unit manufacturer IFU.',
  },
  {
    claimId: 'CLM-RAD-23',
    guideId: 'rad-panoramic',
    exactClaim:
      'Panoramic adult, pediatric, TMJ, and segmented scan presets (and their specific laser line landmarks) must be selected strictly from the unit manufacturer IFU.',
    sourceId: 'manufacturer-ifu-unverified',
    authorOrOrganization: 'Panoramic Unit Manufacturer (Verify Locally)',
    publicationYear: 'Current',
    editionOrJournal: 'Official Equipment Instructions for Use (IFU)',
    inspectedSectionOrScope: 'Unit-specific laser and scan-mode configuration boundary',
    evidenceScope: 'manufacturer-ifu',
    evidenceSummary:
      'Laser positions (e.g., canine vs. lateral incisor focal trough line) and kVp/mA profiles vary across panoramic manufacturers.',
    verificationStatus: 'MANUFACTURER-IFU-REQUIRED',
    remainingUncertainty:
      'Clinic staff must verify unit-specific focal trough notch indicators and pediatric preset ranges in the installed manual.',
  },
  {
    claimId: 'CLM-RAD-24',
    guideId: 'rad-panoramic',
    exactClaim:
      'Institutional referral workflows for incidental panoramic findings (such as suspected carotid calcifications, tonsilloliths, or sinus masses) must be defined in clinic-specific SOPs.',
    sourceId: 'local-clinic-protocol-unverified',
    authorOrOrganization: 'Institutional / Regional Clinical Referral Protocol Needed',
    publicationYear: 'Pending',
    editionOrJournal: 'Local Clinic Medical/OMFR Referral SOP',
    inspectedSectionOrScope: 'External physician/OMFR communication workflow boundary',
    evidenceScope: 'local-protocol',
    evidenceSummary:
      'While medical referral is clinically required for suspicious incidental opacities, exact template letters and local physician networks vary by clinic.',
    verificationStatus: 'LOCAL-PROTOCOL-REQUIRED',
    remainingUncertainty:
      'Requires documented clinic-level referral pathways and patient notification sign-off policy.',
  },

  // =========================================================================
  // 4. rad-cbct-prep (8 claims)
  // =========================================================================
  {
    claimId: 'CLM-RAD-25',
    guideId: 'rad-cbct-prep',
    exactClaim:
      'CBCT is not automatically preferable to 2D imaging; it must be prescribed only when clinical exam and lower-dose 2D radiographs cannot adequately answer the diagnostic question, using the smallest adequate Field of View (FOV).',
    sourceId: 'ec-rp172-2012',
    authorOrOrganization: 'European Commission / SEDENTEXCT Consortium',
    publicationYear: '2012',
    editionOrJournal: 'Radiation Protection No. 172: Cone Beam CT for Dental and Maxillofacial Radiology',
    inspectedSectionOrScope: 'Inspected official EC/SEDENTEXCT guideline summaries for Radiation Protection No. 172 (full PDF not audited page-by-page)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Requires individualized justification over conventional 2D views and restricts FOV strictly to the region of clinical interest.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Indication-specific evidence grading levels across every surgical/orthodontic scenario reside in the full SEDENTEXCT guideline PDF.',
  },
  {
    claimId: 'CLM-RAD-26',
    guideId: 'rad-cbct-prep',
    exactClaim:
      'In endodontics, 2D intraoral radiography remains first-line imaging, and limited-FOV CBCT is reserved for selected complex diagnostic or management questions (e.g., missed canals, resorption, vertical root fracture suspicion, retreatment).',
    sourceId: 'aae-aaomr-2015-cbct',
    authorOrOrganization: 'American Association of Endodontists (AAE) & AAOMR',
    publicationYear: '2015',
    editionOrJournal: 'Joint Position Statement on CBCT in Endodontics 2015 Update',
    doiOrUrl: 'https://doi.org/10.1016/j.oooo.2015.07.033',
    inspectedSectionOrScope: 'Inspected AAE/AAOMR 2015 official position statement abstract (PMID: 26346911)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Advocates intraoral radiographs as primary endodontic imaging and specifies limited-FOV CBCT only when 3D detail alters diagnosis or treatment.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Individual endodontic clinical scenarios (Recommendations 1–12) should be reviewed directly in the joint statement.',
  },
  {
    claimId: 'CLM-RAD-27',
    guideId: 'rad-cbct-prep',
    exactClaim:
      'AAOMR (2012) recommends cross-sectional imaging for assessment of all dental implant sites and identifies CBCT as the imaging method of choice to gain three-dimensional preoperative information.',
    sourceId: 'aaomr-2012-cbct',
    authorOrOrganization: 'Tyndall DA, Price JB, Tetradis S, et al. — AAOMR',
    publicationYear: '2012',
    editionOrJournal: 'Oral Surg Oral Med Oral Pathol Oral Radiol 113(6):817–826',
    doiOrUrl: 'https://pubmed.ncbi.nlm.nih.gov/22668710/',
    inspectedSectionOrScope: 'Inspected AAOMR 2012 implant CBCT abstract (PMID: 22668710)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Abstract explicitly recommends cross-sectional imaging for assessment of all dental implant sites and designates CBCT as the imaging method of choice.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'EC RP 172 (2012) applies a more restrictive conditional stance relative to 2D imaging; specific post-implant complication scanning rules require full-statement review.',
  },
  {
    claimId: 'CLM-RAD-28',
    guideId: 'rad-cbct-prep',
    exactClaim:
      'The entire acquired CBCT volume—not solely the target tooth or implant site—must be systematically interpreted, with medium/large FOVs or unexpected extra-alveolar findings referred to an OMFR specialist or appropriate clinician.',
    sourceId: 'ec-rp172-2012',
    authorOrOrganization: 'European Commission / SEDENTEXCT Consortium',
    publicationYear: '2012',
    editionOrJournal: 'Radiation Protection No. 172: Cone Beam CT for Dental and Maxillofacial Radiology',
    inspectedSectionOrScope: 'Inspected official EC/SEDENTEXCT guideline summaries on full-volume evaluation and specialist referral (full PDF not audited page-by-page)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Mandates reporting of the full imaged dataset and formal specialist radiologist evaluation for larger FOVs or abnormal extra-dental findings.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'National credentialing thresholds separating small vs. medium/large dentoalveolar interpretation duties vary by jurisdiction; full PDF section wording was not opened directly.',
  },
  {
    claimId: 'CLM-RAD-29',
    guideId: 'rad-cbct-prep',
    exactClaim:
      'Routine thyroid collars and lead aprons are discontinued during CBCT acquisition because shields entering the cone beam can induce severe artifacts or trigger automatic exposure control (AEC) tube-current escalation.',
    sourceId: 'ada-radiation-safety-2024',
    authorOrOrganization: 'Benavides E, Krecioch JR, Connolly RT, et al. — ADA Council on Scientific Affairs',
    publicationYear: '2024',
    editionOrJournal: 'JADA 155(4):280–293.e4',
    doiOrUrl: 'https://doi.org/10.1016/j.adaj.2023.12.002',
    inspectedSectionOrScope: 'Bibliographic record, PubMed abstract (PMID: 38300176) & ADA.org release inspected; specific AEC tube-current escalation mechanics in full JADA PDF not inspected verbatim',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Inspected ADA 2024 summary confirms discontinuing routine patient aprons and thyroid collars in CBCT, while exact technical AEC tube-current escalation details require direct full-text JADA inspection.',
    verificationStatus: 'SOURCE-RECORD-VERIFIED',
    remainingUncertainty:
      'Inspect the full JADA PDF CBCT/AEC rationale section directly before upgrading technical AEC artifact/dose-spike mechanisms to CLAIM-SUPPORTED.',
  },
  {
    claimId: 'CLM-RAD-30',
    guideId: 'rad-cbct-prep',
    exactClaim:
      'Dental CBCT provides inferior low-contrast soft-tissue resolution and lacks calibrated, true Hounsfield Unit (HU) accuracy compared with medical multidetector CT (MDCT), limiting standalone bone-density grading or soft-tissue tumor diagnosis.',
    sourceId: 'ec-rp172-2012',
    authorOrOrganization: 'European Commission / SEDENTEXCT Consortium',
    publicationYear: '2012',
    editionOrJournal: 'Radiation Protection No. 172: Cone Beam CT for Dental and Maxillofacial Radiology',
    inspectedSectionOrScope: 'Bibliographic record verified; exact physics calibration tolerances for greyscale-to-HU conversion not inspected verbatim',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Identifies limited soft-tissue contrast and non-standardized CBCT grey values relative to medical CT, warranting MDCT/MRI for soft-tissue lesions.',
    verificationStatus: 'SOURCE-RECORD-VERIFIED',
    remainingUncertainty:
      'Specific quantitative HU deviation formulas across cone-beam reconstruction algorithms were not inspected in the full physics section.',
  },
  {
    claimId: 'CLM-RAD-31',
    guideId: 'rad-cbct-prep',
    exactClaim:
      'Pediatric and adolescent orthodontic patients require individualized CBCT clinical justification, smallest-FOV ALARA optimization, and radiation-dose risk assessment rather than routine baseline scanning.',
    sourceId: 'aaomr-2013-ortho-cbct',
    authorOrOrganization: 'American Academy of Oral and Maxillofacial Radiology (AAOMR)',
    publicationYear: '2013',
    editionOrJournal: 'Oral Surg Oral Med Oral Pathol Oral Radiol 116(2):238–257',
    doiOrUrl: 'https://doi.org/10.1016/j.oooo.2013.06.002',
    inspectedSectionOrScope: 'Inspected AAOMR 2013 orthodontic CBCT position statement abstract (PMID: 23849378)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Strictly addresses orthodontic CBCT use (especially in growing populations), mandating patient-specific justification, minimal FOV, and radiation-dose risk awareness.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Scope excludes non-orthodontic trauma indications; age-stratified effective dose figures vary considerably across scanner models and FOV protocols.',
  },
  {
    claimId: 'CLM-RAD-32',
    guideId: 'rad-cbct-prep',
    exactClaim:
      'CBCT voxel dimensions, rotation arc (180° vs. 360°), scout-view triggers, Metal Artifact Reduction (MAR) toggles, and phantom QA schedules must follow the specific scanner manufacturer IFU.',
    sourceId: 'manufacturer-ifu-unverified',
    authorOrOrganization: 'CBCT Equipment Manufacturer (Verify Locally)',
    publicationYear: 'Current',
    editionOrJournal: 'Official CBCT Instructions for Use (IFU)',
    inspectedSectionOrScope: 'Device-specific acquisition and QA setup boundary',
    evidenceScope: 'manufacturer-ifu',
    evidenceSummary:
      'CBCT reconstruction presets, quick-scan low-dose modes, and daily/monthly calibration phantoms are proprietary to each manufacturer.',
    verificationStatus: 'MANUFACTURER-IFU-REQUIRED',
    remainingUncertainty:
      'Operators must use clinic-installed scanner manuals rather than generic cross-brand voxel/dose recipes.',
  },

  // =========================================================================
  // 5. rad-positioning (8 claims)
  // =========================================================================
  {
    claimId: 'CLM-RAD-33',
    guideId: 'rad-positioning',
    exactClaim:
      'Intraoral geometric faults follow deterministic correction rules: foreshortening results from excessive vertical angulation or receptor bending, elongation from insufficient vertical angulation, cone-cut from PID-ring misalignment, and horizontal overlap from non-parallel mesiodistal beam alignment.',
    sourceId: 'white-pharoah-rad',
    authorOrOrganization: 'Mallya SM, Lam EWN — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "White and Pharoah's Oral Radiology: Principles and Interpretation (8th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Intraoral Projection Errors & Troubleshooting',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Standard oral radiology troubleshooting mapping directly links visible distortion patterns to specific receptor or PID corrections.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Specific troubleshooting plates and bisecting vs. paralleling comparison diagrams were not checked page-by-page.',
  },
  {
    claimId: 'CLM-RAD-34',
    guideId: 'rad-positioning',
    exactClaim:
      'Rigid CMOS/CCD intraoral sensors cannot be bent in shallow palates or tight arches; accommodation requires deeper midline palatal/sublingual placement, cotton-roll bite-block support, or smaller (#0/#1) sensors.',
    sourceId: 'white-pharoah-rad',
    authorOrOrganization: 'Mallya SM, Lam EWN — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "White and Pharoah's Oral Radiology: Principles and Interpretation (8th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Digital Sensor Anatomical Modifications',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Addresses anatomic adaptation of rigid wired CMOS/CCD sensors in narrow arches, shallow vaults, and mandibular tori.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Exact sensor thickness and active-area housing dimensions depend on manufacturer specifications.',
  },
  {
    claimId: 'CLM-RAD-35',
    guideId: 'rad-positioning',
    exactClaim:
      'Across 15,912 scanned photostimulable phosphor (PSP) images, Chiu et al. (2008) identified 643 artifacts—554 operator errors (most common), 60 plate defects, and 29 scanning errors—and showed a modified double-sided tape covering technique reduced physical wear-and-tear artifacts by approximately 20%.',
    sourceId: 'chiu-2008-psp',
    authorOrOrganization: 'Chiu HL, Lin SH, Chen CH, et al.',
    publicationYear: '2008',
    editionOrJournal: 'Oral Surg Oral Med Oral Pathol Oral Radiol Endod 106(5):749–756',
    inspectedSectionOrScope: 'Inspected PubMed abstract & quantitative artifact findings (PMID: 18547836)',
    evidenceScope: 'abstract',
    evidenceSummary:
      'Abstract explicitly reports 643 artifacts in 15,912 scanned PSP images (554 operator errors, 60 plate defects, 29 scanning errors) and ~20% wear-and-tear artifact reduction using the modified double-sided tape covering technique (Roberts and Mol).',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Exact sub-category counts within the 554 operator errors (e.g., individual scratch, bend, or backward-loading counts) require full-text table inspection.',
  },
  {
    claimId: 'CLM-RAD-36',
    guideId: 'rad-positioning',
    exactClaim:
      'Exact numerical percentages of individual PSP defect subtypes (e.g., peeling edges vs. dust vs. scanner roller line proportions) within the 643 reported artifacts require full-text table inspection beyond the abstract.',
    sourceId: 'chiu-2008-psp',
    authorOrOrganization: 'Chiu HL, Lin SH, Chen CH, et al.',
    publicationYear: '2008',
    editionOrJournal: 'Oral Surg Oral Med Oral Pathol Oral Radiol Endod 106(5):749–756',
    inspectedSectionOrScope: 'Bibliographic record and PubMed abstract verified (PMID: 18547836); full-text artifact distribution table not inspected',
    evidenceScope: 'abstract',
    evidenceSummary:
      'Avoids extrapolating unverified subgroup percentages beyond the major totals (554/60/29) reported in the inspected abstract.',
    verificationStatus: 'SOURCE-RECORD-VERIFIED',
    remainingUncertainty:
      'Consult the full journal tables before citing numeric subtype rates across PSP plates.',
  },
  {
    claimId: 'CLM-RAD-37',
    guideId: 'rad-positioning',
    exactClaim:
      'Diagnostically interpretable intraoral radiographs with minor peripheral borders or cosmetic imperfections must never be repeated solely for aesthetic framing, as unnecessary retakes violate ALARA optimization.',
    sourceId: 'ada-radiation-safety-2024',
    authorOrOrganization: 'Benavides E, Krecioch JR, Connolly RT, et al. — ADA Council on Scientific Affairs',
    publicationYear: '2024',
    editionOrJournal: 'JADA 155(4):280–293.e4',
    doiOrUrl: 'https://doi.org/10.1016/j.adaj.2023.12.002',
    inspectedSectionOrScope: 'Bibliographic record, PubMed abstract (PMID: 38300176) & ADA.org release inspected; specific minor cosmetic-border retake wording in full JADA PDF not inspected verbatim',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Official ADA 2024 release emphasizes limiting exposure to clinically necessary images and avoiding unnecessary repeat exposures, but exact rules on minor peripheral cosmetic imperfections were not inspected verbatim in the full JADA PDF.',
    verificationStatus: 'SOURCE-RECORD-VERIFIED',
    remainingUncertainty:
      'Inspect the full JADA PDF diagnostic-adequacy/retake section directly; individual diagnostic adequacy remains a case-by-case clinical judgment.',
  },
  {
    claimId: 'CLM-RAD-38',
    guideId: 'rad-positioning',
    exactClaim:
      'Both rigid digital sensors and reusable PSP plates must be encased in intact single-use barrier envelopes and cleaned/disinfected or processed cleanly according to CDC semi-critical device infection-control standards.',
    sourceId: 'cdc-infection',
    authorOrOrganization: 'Centers for Disease Control and Prevention (CDC)',
    publicationYear: '2016',
    editionOrJournal: 'Summary of Infection Prevention Practices in Dental Settings',
    doiOrUrl: 'https://www.cdc.gov/dental-infection-control/hcp/summary/',
    inspectedSectionOrScope: 'Inspected CDC dental radiography sensor/PSP infection-control recommendations',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Prevents cross-contamination during PSP plate removal from barriers before laser scanning and between patient sensor transfers.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Exact chemical wipe ingredients safe for phosphor coatings must follow the PSP manufacturer IFU.',
  },
  {
    claimId: 'CLM-RAD-39',
    guideId: 'rad-positioning',
    exactClaim:
      'Maximum delay before scanning exposed PSP plates, bright-light erasure settings, and approved disinfectant agents that will not delaminate sensors or phosphor surfaces must be verified in the manufacturer IFU.',
    sourceId: 'manufacturer-ifu-unverified',
    authorOrOrganization: 'Digital Sensor / PSP Scanner Manufacturer (Verify Locally)',
    publicationYear: 'Current',
    editionOrJournal: 'Official Receptor & Scanner Instructions for Use (IFU)',
    inspectedSectionOrScope: 'Receptor handling, light sensitivity, and chemical compatibility boundary',
    evidenceScope: 'manufacturer-ifu',
    evidenceSummary:
      'Phosphor fading kinetics, erasure lamp intensity, and sensor cable strain tolerances differ by brand.',
    verificationStatus: 'MANUFACTURER-IFU-REQUIRED',
    remainingUncertainty:
      'Operators must follow specific scanner cleaning schedules and IFU-approved wipe lists.',
  },
  {
    claimId: 'CLM-RAD-40',
    guideId: 'rad-positioning',
    exactClaim:
      'Establishing a quantitative universal clinic retake-rate threshold (e.g., an exact acceptable maximum percentage of rejected intraoral films) requires an institutional QA benchmark rather than a single unverified universal cutoff.',
    sourceId: 'local-clinic-protocol-unverified',
    authorOrOrganization: 'Institutional QA / Physics Audit Reference Required',
    publicationYear: 'Pending',
    editionOrJournal: 'Unverified Universal Numeric Cutoffs Require Local QA Source',
    inspectedSectionOrScope: 'Unresolved universal retake-rate percentage threshold boundary',
    evidenceScope: 'source-required',
    evidenceSummary:
      'While retake logging and root-cause auditing are required under IAEA RPOP, no universal single percentage retake ceiling was verified across all clinic types.',
    verificationStatus: 'SOURCE-REQUIRED',
    remainingUncertainty:
      'Adopt national radiation-authority QA benchmarks or institutional radiology rejection-rate targets.',
  },

  // =========================================================================
  // 6. rad-protection (8 claims)
  // =========================================================================
  {
    claimId: 'CLM-RAD-41',
    guideId: 'rad-protection',
    exactClaim:
      'ICRP Publication 103 defines three radiation-protection principles: Justification, Optimization (ALARA), and Application of Dose Limits—where dose limits apply strictly to occupational and public exposures, not to justified patient medical exposures.',
    sourceId: 'icrp-103-2007',
    authorOrOrganization: 'International Commission on Radiological Protection (ICRP)',
    publicationYear: '2007',
    editionOrJournal: 'Ann ICRP 37(2–4):1–332 (ICRP Publication 103)',
    doiOrUrl: 'https://doi.org/10.1016/j.icrp.2007.10.003',
    inspectedSectionOrScope: 'Inspected PubMed abstract (PMID: 18082557) and official ICRP 103 protection-principles summary (full Ann ICRP monograph not audited page-by-page)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Distinguishes patient medical exposure governance (justification + optimization/DRLs) from statutory occupational and public dose limits.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Jurisdictional numerical occupational mSv limits must still be cross-checked with local radiation protection law.',
  },
  {
    claimId: 'CLM-RAD-42',
    guideId: 'rad-protection',
    exactClaim:
      'The ADA (2024) clinical recommendation panel advises discontinuing routine patient lead abdominal aprons and thyroid collars during intraoral, panoramic, cephalometric, and CBCT imaging—including for pediatric and pregnant patients—subject to local laws.',
    sourceId: 'ada-radiation-safety-2024',
    authorOrOrganization: 'Benavides E, Krecioch JR, Connolly RT, et al. — ADA Council on Scientific Affairs',
    publicationYear: '2024',
    editionOrJournal: 'JADA 155(4):280–293.e4',
    doiOrUrl: 'https://doi.org/10.1016/j.adaj.2023.12.002',
    inspectedSectionOrScope: 'Inspected PubMed abstract (PMID: 38300176) and official ADA.org Feb 2024 clinical guidance release (full JADA PDF not inspected)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Official ADA 2024 clinical guidance release advises discontinuing routine lead abdominal aprons and thyroid collars across all patients and standard dental modalities, noting rectangular collimation and regulatory compliance.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Full JADA PDF evidence tables were not inspected; clinicians must obey conflicting state or national statutes until regulatory rules align with ADA 2024.',
  },
  {
    claimId: 'CLM-RAD-43',
    guideId: 'rad-protection',
    exactClaim:
      'AAOMR (2023) independently recommends discontinuing gonadal, pelvic, fetal, and routine thyroid patient shielding across dentomaxillofacial radiography while maintaining individualized clinical justification and technical beam optimization.',
    sourceId: 'aaomr-2023-shielding',
    authorOrOrganization: 'Benavides E et al. — AAOMR',
    publicationYear: '2023',
    editionOrJournal: 'JADA 154(9):826–835.e2',
    doiOrUrl: 'https://doi.org/10.1016/j.adaj.2023.06.015',
    inspectedSectionOrScope: 'Inspected AAOMR 2023 position statement abstract & core recommendations (PMID: 37530694)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Confirms specialty-society alignment ending routine patient lead/thyroid shielding across all standard dental imaging modalities.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Patient counseling may still be needed when patients expect traditional lead aprons.',
  },
  {
    claimId: 'CLM-RAD-44',
    guideId: 'rad-protection',
    exactClaim:
      'For operator safety without a structural shielded barrier, NCRP Report No. 177 specifies standing at least 6 feet (1.8–2 m) from the patient at 90°–135° to the primary beam, never hand-holding receptors/tubeheads, and using integral backscatter shields on handheld units.',
    sourceId: 'ncrp-177-2019',
    authorOrOrganization: 'National Council on Radiation Protection and Measurements (NCRP)',
    publicationYear: '2019',
    editionOrJournal: 'NCRP Report No. 177: Radiation Protection in Dentistry and Oral & Maxillofacial Imaging',
    inspectedSectionOrScope: 'Bibliographic record and official NCRP/AAPM catalog summary verified (paywalled full NCRP Report No. 177 not inspected); numeric operator distance/angle rule seen only in secondary summaries',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Secondary training and physics summaries cite NCRP 177 for the 6 ft / 90°–135° rule and handheld integral backscatter shields, but the paywalled primary report was not inspected verbatim.',
    verificationStatus: 'SOURCE-RECORD-VERIFIED',
    remainingUncertainty:
      'Direct inspection of the primary NCRP Report No. 177 text and structural wall shielding thickness plans by a certified health physicist is required before upgrading to CLAIM-SUPPORTED.',
  },
  {
    claimId: 'CLM-RAD-45',
    guideId: 'rad-protection',
    exactClaim:
      'Children carry higher radiation risk per unit dose than adults, requiring heightened pediatric justification; for pregnant occupational dental workers, post-declaration work controls must keep fetal dose within the 1 mSv public threshold.',
    sourceId: 'ec-rp136-2004',
    authorOrOrganization: 'European Commission, Directorate-General for Energy and Transport',
    publicationYear: '2004',
    editionOrJournal: 'Radiation Protection No. 136: European Guidelines on Radiation Protection in Dental Radiology',
    inspectedSectionOrScope: 'Bibliographic record (ISBN: 92-894-5958-1) & IAEA/EU secondary summary only; full EC RP 136 PDF not inspected verbatim',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Secondary IAEA/EU radiation-protection summaries reflect EC RP 136 pediatric risk and declared pregnant worker 1 mSv fetal dose controls, but primary PDF sections were not opened verbatim.',
    verificationStatus: 'SOURCE-RECORD-VERIFIED',
    remainingUncertainty:
      'Inspect the primary EC RP 136 PDF text directly and verify national administrative occupational pregnancy declaration rules.',
  },
  {
    claimId: 'CLM-RAD-46',
    guideId: 'rad-protection',
    exactClaim:
      'Dental radiation QA programs use Diagnostic Reference Levels (DRLs), equipment acceptance/periodic testing, and retake analysis under IAEA RPOP guidance to maintain optimization without compromising diagnostic quality.',
    sourceId: 'iaea-rpop-dental',
    authorOrOrganization: 'International Atomic Energy Agency (IAEA)',
    publicationYear: 'Current',
    editionOrJournal: 'IAEA Radiation Protection of Patients (RPOP) — Dental Radiology',
    inspectedSectionOrScope: 'Inspected official IAEA RPOP dental radiation protection web guidance (DRLs, QA, reject/repeat analysis)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Official IAEA RPOP web pages establish DRLs (ESD/air kerma/DAP), equipment acceptance/periodic QA testing, and reject/repeat analysis as pillars of dental optimization.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Specific numeric DRL values (e.g., DAP/ESD values) differ by national regulatory body.',
  },
  {
    claimId: 'CLM-RAD-47',
    guideId: 'rad-protection',
    exactClaim:
      'Handheld portable X-ray unit exposure presets, backscatter-ring alignment angles, and battery/leakage maintenance intervals must follow the manufacturer IFU.',
    sourceId: 'manufacturer-ifu-unverified',
    authorOrOrganization: 'X-Ray & Portable Unit Manufacturer (Verify Locally)',
    publicationYear: 'Current',
    editionOrJournal: 'Official Equipment Instructions for Use (IFU)',
    inspectedSectionOrScope: 'Equipment-specific safety hardware & preset boundary',
    evidenceScope: 'manufacturer-ifu',
    evidenceSummary:
      'Avoids inventing cross-brand kVp/mA exposure recipes or proprietary portable backscatter geometries.',
    verificationStatus: 'MANUFACTURER-IFU-REQUIRED',
    remainingUncertainty:
      'Each clinic must inspect its device IFU and local licensing approval for portable units.',
  },
  {
    claimId: 'CLM-RAD-48',
    guideId: 'rad-protection',
    exactClaim:
      'Personnel TLD/OSL dosimeter badge eligibility thresholds, quarterly/monthly readout cycles, and residual state shielding mandates are governed by local regulatory and clinic protocols.',
    sourceId: 'local-clinic-protocol-unverified',
    authorOrOrganization: 'Regional Radiation Regulator / Clinic Safety SOP Needed',
    publicationYear: 'Pending',
    editionOrJournal: 'Local Radiation Safety & Occupational Dosimetry Protocol',
    inspectedSectionOrScope: 'Jurisdictional dosimetry & statutory compliance boundary',
    evidenceScope: 'local-protocol',
    evidenceSummary:
      'Separates international scientific recommendations from mandatory regional radiation-safety compliance schedules.',
    verificationStatus: 'LOCAL-PROTOCOL-REQUIRED',
    remainingUncertainty:
      'Clinic radiation safety officers must document local regulatory rules on dosimetry and lead-apron policies.',
  },

  // =========================================================================
  // 7. rad-anatomy (8 claims)
  // =========================================================================
  {
    claimId: 'CLM-RAD-49',
    guideId: 'rad-anatomy',
    exactClaim:
      'Enamel exhibits the highest radiopacity of dental tissues, dentin shows intermediate radiopacity, pulp appears centrally radiolucent, and healthy roots exhibit a continuous uniform radiolucent PDL space bounded by an intact radiopaque lamina dura.',
    sourceId: 'white-pharoah-rad',
    authorOrOrganization: 'Mallya SM, Lam EWN — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "White and Pharoah's Oral Radiology: Principles and Interpretation (8th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Normal Radiographic Appearance of Teeth & Supporting Structures',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Baseline radiographic tissue-density and lamina dura continuity criteria used to detect periodontal or periapical disease.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Projection angle variations can artificially interrupt lamina dura continuity on oblique views without true pathosis.',
  },
  {
    claimId: 'CLM-RAD-50',
    guideId: 'rad-anatomy',
    exactClaim:
      'Superimposed normal landmarks—including the incisive foramen, maxillary sinus floor/septa, zygomatic and coronoid processes, mental foramen, and inferior alveolar canal—must be differentiated from periapical lesions by tracing corticated margins, testing pulp vitality, and applying SLOB shifts.',
    sourceId: 'white-pharoah-rad',
    authorOrOrganization: 'Mallya SM, Lam EWN — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "White and Pharoah's Oral Radiology: Principles and Interpretation (8th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Normal Maxillary & Mandibular Anatomic Landmarks',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Prevents false-positive periapical disease diagnoses caused by anatomic radiolucencies and radiopacities overlying root apices.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Exact variant morphology frequencies across panoramic and periapical views were not audited from textbook tables.',
  },
  {
    claimId: 'CLM-RAD-51',
    guideId: 'rad-anatomy',
    exactClaim:
      'A Stafne static bone defect presents as a well-corticated radiolucency located inferior to the inferior alveolar nerve canal near the mandibular angle, whereas idiopathic osteosclerosis presents as a well-defined radiopacity without a radiolucent rim around vital teeth.',
    sourceId: 'white-pharoah-rad',
    authorOrOrganization: 'Mallya SM, Lam EWN — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "White and Pharoah's Oral Radiology: Principles and Interpretation (8th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Benign Jaw Variants & Developmental Depressions',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Key anatomic localization rules distinguishing benign static salivary depressions and dense bone islands from odontogenic cysts or sclerosing osteitis.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Atypical locations above the canal or symptomatic lesions still warrant 3D imaging or OMFR consultation.',
  },
  {
    claimId: 'CLM-RAD-52',
    guideId: 'rad-anatomy',
    exactClaim:
      'Cervical burnout (reduced X-ray attenuation between dense coronal enamel and the alveolar crest) and Mach bands (edge-contrast optical illusions) mimic root caries or recurrent decay unless verified clinically and radiographically.',
    sourceId: 'white-pharoah-rad',
    authorOrOrganization: 'Mallya SM, Lam EWN — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "White and Pharoah's Oral Radiology: Principles and Interpretation (8th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Radiographic Optical Illusions & Caries Mimics',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Explains physical attenuation and visual Mach-band artifacts preventing unnecessary operative excavation on sound root dentin.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Direct tactile root inspection and angular confirmation remain essential when true root caries cannot be excluded.',
  },
  {
    claimId: 'CLM-RAD-53',
    guideId: 'rad-anatomy',
    exactClaim:
      'Early radiolucent periapical cemento-osseous dysplasia (PCOD) and superimposed radiolucent landmarks must be correlated with objective pulp sensibility testing (cold/EPT) and SLOB shift projections before endodontic treatment is ever initiated.',
    sourceId: 'cohen-endo',
    authorOrOrganization: 'Berman LH, Hargreaves KM — Elsevier',
    publicationYear: '2021',
    editionOrJournal: "Cohen's Pathways of the Pulp (12th Ed.)",
    inspectedSectionOrScope: 'Textbook topic identification: Non-Endodontic Periapical Radiolucencies & Vitality Correlation',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Emphasizes mandatory pulp vitality verification so vital teeth with early PCOD or mental/incisive foramen overlap are never mistreated with root canal therapy.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Specific longitudinal follow-up intervals for PCOD maturation stages were not audited at page level.',
  },
  {
    claimId: 'CLM-RAD-54',
    guideId: 'rad-anatomy',
    exactClaim:
      'Incidental carotid artery calcifications detected on panoramic radiographs demonstrate high specificity (99.5%) and moderate sensitivity (67.5%) compared with CBCT in older adults (>60 years) and serve as early vascular screening alerts rather than definitive vascular diagnosis.',
    sourceId: 'most-2023-carotid',
    authorOrOrganization: 'Möst T, Winter L, Ballheimer YE, et al.',
    publicationYear: '2023',
    editionOrJournal: 'BMC Oral Health 23:949',
    doiOrUrl: 'https://doi.org/10.1186/s12903-023-03564-0',
    inspectedSectionOrScope: 'Inspected PubMed abstract (PMID: 38037004 / PMCID: PMC10691106) and statistical diagnostic metrics',
    evidenceScope: 'abstract',
    evidenceSummary:
      'Substantiates panoramic CAC screening specificity (99.5%) and sensitivity (67.5%) relative to CBCT in adults >60 years and notes dentists can aid early vascular-disease detection.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Does not establish panoramic capability to measure arterial lumen stenosis percentage or evaluate clinical Doppler referral workflows directly.',
  },
  {
    claimId: 'CLM-RAD-55',
    guideId: 'rad-anatomy',
    exactClaim:
      'Unexpected extra-alveolar or complex osseous findings identified on CBCT datasets (especially medium/large FOV scans) require full-volume reporting and specialist evaluation by an Oral and Maxillofacial Radiologist (OMFR) or appropriate clinician.',
    sourceId: 'ec-rp172-2012',
    authorOrOrganization: 'European Commission / SEDENTEXCT Consortium',
    publicationYear: '2012',
    editionOrJournal: 'Radiation Protection No. 172: Cone Beam CT for Dental and Maxillofacial Radiology',
    inspectedSectionOrScope: 'Inspected official EC/SEDENTEXCT guideline summaries on CBCT full-volume review and specialist referral (full PDF not audited page-by-page)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Official EC RP 172 summaries mandate comprehensive reading of the entire CBCT dataset and specialist OMFR evaluation for larger FOVs or complex extra-alveolar findings (scope strictly CBCT, not 2D panoramic films).',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Local specialist referral availability and reporting turnaround standards depend on clinic jurisdiction; full PDF text was not opened page-by-page.',
  },
  {
    claimId: 'CLM-RAD-56',
    guideId: 'rad-anatomy',
    exactClaim:
      'Specific quantitative diagnostic monitor luminance, gray-scale calibration tolerances, and ambient room lux limits for dental radiographic interpretation require verified medical physics display QA standards rather than unverified fixed cutoffs.',
    sourceId: 'local-clinic-protocol-unverified',
    authorOrOrganization: 'Medical Physics Display QA Standard / Clinic SOP Required',
    publicationYear: 'Pending',
    editionOrJournal: 'Unverified Universal Display Luminance/Lux Cutoffs Require Formal QA Standard',
    inspectedSectionOrScope: 'Unresolved universal quantitative display QA parameter boundary',
    evidenceScope: 'source-required',
    evidenceSummary:
      'While dimmed non-glare viewing and calibrated monitors are standard practice, exact universal nit/lux numeric thresholds were not verified from a dedicated display QA standard (e.g., AAPM TG18/TG270).',
    verificationStatus: 'SOURCE-REQUIRED',
    remainingUncertainty:
      'Clinic QA manuals should cite national/medical-physics display calibration standards for exact numeric targets.',
  },
  {
    claimId: 'CLM-RAD-57',
    guideId: 'rad-bitewing',
    exactClaim:
      'The 2026 ADA/AAOMR clinical practice guideline recommends patient-specific radiographic selection following clinical history and oral examination—rejecting blanket routine screening intervals—paired with rectangular collimation and digital receptor optimization.',
    sourceId: 'ada-aaomr-2026-selection',
    authorOrOrganization: 'Benavides E, Krecioch JR, Allareddy T, et al. — ADA & AAOMR',
    publicationYear: '2026',
    editionOrJournal: 'JADA 157(1):20–35.e5 (PMID: 41500761 / PMC13580382)',
    doiOrUrl: 'https://doi.org/10.1016/j.adaj.2025.10.013',
    inspectedSectionOrScope:
      'PubMed/PMC Summary (PMID: 41500761): 2026 ADA/AAOMR Clinical Recommendations on Diagnostic Imaging Selection & Rectangular Collimation',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Establishes contemporary patient-specific diagnostic imaging prescription criteria rather than fixed calendar intervals, alongside rectangular collimation.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Individual recall intervals remain governed by patient caries/periodontal risk trajectories and clinical exam findings.',
  },
  {
    claimId: 'CLM-RAD-58',
    guideId: 'rad-protection',
    exactClaim:
      'The 2026 ADA/AAOMR clinical practice guideline reinforces discontinuing routine patient lead abdominal aprons and thyroid collars during dental radiography across modern imaging modalities, subject to overriding local or regional statutory regulations.',
    sourceId: 'ada-aaomr-2026-selection',
    authorOrOrganization: 'Benavides E, Krecioch JR, Allareddy T, et al. — ADA & AAOMR',
    publicationYear: '2026',
    editionOrJournal: 'JADA 157(1):20–35.e5 (PMID: 41500761 / PMC13580382)',
    doiOrUrl: 'https://doi.org/10.1016/j.adaj.2025.10.013',
    inspectedSectionOrScope:
      'PubMed/PMC Summary (PMID: 41500761): 2026 ADA/AAOMR Patient Shielding & Radiation Safety Recommendations',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Aligns the 2026 ADA/AAOMR diagnostic imaging guideline with ADA (2024) and AAOMR (2023) shielding updates prioritizing justification and collimation.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Clinicians must verify and comply with governing state, national, or institutional radiation statutes until harmonized.',
  },
];
