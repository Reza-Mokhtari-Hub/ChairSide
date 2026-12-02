export type PeriodonticsClaimVerificationStatus =
  | 'SOURCE-RECORD-VERIFIED'
  | 'CLAIM-SUPPORTED'
  | 'TEXTBOOK-TOPIC-LEVEL'
  | 'MANUFACTURER-IFU-REQUIRED'
  | 'LOCAL-PROTOCOL-REQUIRED'
  | 'SOURCE-REQUIRED';

export type PeriodonticsEvidenceScope =
  | 'abstract'
  | 'official-guideline'
  | 'textbook-topic'
  | 'manufacturer-ifu'
  | 'local-protocol'
  | 'source-required';

export interface PeriodonticsClaimRecord {
  claimId: string;
  guideId: string;
  splitFromClaimId?: string;
  exactClaim: string;
  sourceId: string;
  authorOrOrganization: string;
  publicationYear: string;
  editionOrJournal: string;
  doiOrUrl?: string;
  inspectedSectionOrScope: string;
  evidenceScope: PeriodonticsEvidenceScope;
  evidenceSummary: string;
  verificationStatus: PeriodonticsClaimVerificationStatus;
  remainingUncertainty: string;
}

export const PERIODONTICS_CLAIM_REGISTER: PeriodonticsClaimRecord[] = [
  // =========================================================================
  // 1. perio-exam (8 claims)
  // =========================================================================
  {
    claimId: 'CLM-PERIO-01',
    guideId: 'perio-exam',
    exactClaim:
      'The 2017/2018 AAP/EFP classification replaces legacy "chronic" and "aggressive" periodontitis labels with a single periodontitis entity characterized by multidimensional Staging (Stages I–IV) and Grading (Grades A–C).',
    sourceId: 'aap-staging',
    authorOrOrganization: 'Papapanou PN, Sanz M, Buduneli N, et al. — AAP & EFP Workgroup 2',
    publicationYear: '2018',
    editionOrJournal: 'J Clin Periodontol 45(Suppl 20):S162–S170',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.12946',
    inspectedSectionOrScope: 'Inspected Workgroup 2 PubMed abstract (PMID: 29926490) and official AAP/EFP staging/grading framework summary',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Workgroup 2 unified previously separate chronic/aggressive diagnoses under a multidimensional staging (severity and complexity) and grading (progression rate, risk, treatment outcome, systemic risk) system.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Specific Stage I–IV and Grade A–C clinical calibration tables should be cross-checked directly in the full Workgroup 2 consensus text rather than relying on the abstract alone.',
  },
  {
    claimId: 'CLM-PERIO-02',
    guideId: 'perio-exam',
    exactClaim:
      'Clinical gingival health is defined by <10% bleeding on probing (BOP) without probing depths ≥4 mm with BOP on either an intact or reduced periodontium, whereas ≥10% BOP defines gingivitis (10–30% localized; >30% generalized).',
    sourceId: 'chapple-2018-gingival',
    authorOrOrganization: 'Chapple ILC, Mealey BL, Van Dyke TE, et al. — AAP & EFP Workgroup 1',
    publicationYear: '2018',
    editionOrJournal: 'J Clin Periodontol 45(Suppl 20):S68–S77',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.12940',
    inspectedSectionOrScope: 'Inspected Workgroup 1 consensus summary & case definitions (PMID: 29926499)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Establishes the <10% BOP cutoff for clinical gingival health (≤3 mm on intact periodontium; ≤4 mm without BOP for stability on a treated reduced periodontium) and separates localized (10–30%) from generalized (>30%) gingivitis.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Probing depths ≥4 mm with BOP on a reduced periodontium denote periodontitis instability rather than simple gingivitis; third-molar exclusions and probe-force calibration require full consensus table checks.',
  },
  {
    claimId: 'CLM-PERIO-03',
    guideId: 'perio-exam',
    exactClaim:
      'Periodontal abscesses, necrotizing periodontal diseases (characterized by papillary ulceration/necrosis, bleeding, and pain), and endo-periodontal lesions (including vertical root fracture or perforation carrying hopeless/poor prognosis) require explicit differential diagnosis.',
    sourceId: 'herrera-2018-acute-perio',
    authorOrOrganization: 'Herrera D, Retamal-Valdes B, Alonso B, Feres M',
    publicationYear: '2018',
    editionOrJournal: 'J Periodontol 89(Suppl 1):S85–S102',
    doiOrUrl: 'https://doi.org/10.1002/JPER.16-0642',
    inspectedSectionOrScope: 'Inspected World Workshop narrative review abstract (PMID: 29926942)',
    evidenceScope: 'abstract',
    evidenceSummary:
      'Summarizes diagnostic distinctions among acute periodontal abscesses, necrotizing periodontal diseases, and endo-periodontal lesions with or without root damage.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Exact prognostic decision trees and urgent drainage/antimicrobial regimens require full-text and patient-specific clinical evaluation.',
  },
  {
    claimId: 'CLM-PERIO-04',
    guideId: 'perio-exam',
    exactClaim:
      'Periodontitis and diabetes mellitus have a bidirectional association, and periodontal treatment has been associated with short-term HbA1c reductions (~0.27%–0.48% at 3 months) while serving strictly as a complement rather than replacement for medical diabetes care.',
    sourceId: 'sanz-2018-perio-diabetes',
    authorOrOrganization: 'Sanz M, Ceriello A, Buysschaert M, Chapple I, et al. — IDF & EFP Joint Workshop',
    publicationYear: '2018',
    editionOrJournal: 'J Clin Periodontol 45(2):138–149',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.12808',
    inspectedSectionOrScope: 'Inspected IDF/EFP Joint Workshop consensus report abstract (PMID: 29280174)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Confirms bidirectional periodontitis–diabetes association and reports 0.27%–0.48% short-term HbA1c improvements following periodontal therapy without claiming systemic disease cure.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Long-term (>6–12 month) glycemic durability varies across cohorts and requires ongoing physician co-management.',
  },
  {
    claimId: 'CLM-PERIO-05',
    guideId: 'perio-exam',
    exactClaim:
      'Antibiotic prophylaxis before dental procedures manipulating gingival tissue or periapical regions is indicated strictly for four highest-risk cardiac categories, while maintaining daily oral hygiene is highlighted as central to reducing bacteremia risk.',
    sourceId: 'aha-2021-ie',
    authorOrOrganization: 'Wilson WR, Gewitz M, Lockhart PB, et al. — American Heart Association (AHA)',
    publicationYear: '2021',
    editionOrJournal: 'Circulation 143(20):e963–e978',
    doiOrUrl: 'https://doi.org/10.1161/CIR.0000000000000969',
    inspectedSectionOrScope: 'Inspected AHA 2021 Scientific Statement abstract & scope summary (PMID: 33853363)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Reaffirms restriction of IE antibiotic prophylaxis to four highest-risk cardiac conditions during gingival/periapical manipulation and prioritizes daily plaque control.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Specific antibiotic agent, dose, and penicillin-allergy alternatives must be verified directly by the prescribing clinician against the full AHA table.',
  },
  {
    claimId: 'CLM-PERIO-06',
    guideId: 'perio-exam',
    exactClaim:
      'Routine discontinuation of oral anticoagulants or antiplatelet agents prior to routine minor dental procedures is generally not recommended because thromboembolic risk exceeds bleeding manageable with local hemostasis.',
    sourceId: 'ada-antithrombotics',
    authorOrOrganization: 'American Dental Association (ADA)',
    publicationYear: '2022',
    editionOrJournal: 'ADA Oral Health Topics: Oral Anticoagulant and Antiplatelet Medications and Dental Procedures',
    doiOrUrl: 'https://www.ada.org/resources/ada-library/oral-health-topics/oral-anticoagulant-and-antiplatelet-medications-and-dental-procedures',
    inspectedSectionOrScope: 'Inspected ADA Oral Health Topic (updated Sept 28, 2022)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Supports continuing prescribed antithrombotics during routine minor dental procedures with local hemostatic measures unless specialized medical coordination dictates otherwise.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Extensive periodontal surgeries, supra-therapeutic INR values, or dual therapy with comorbidities require individualized physician consultation.',
  },
  {
    claimId: 'CLM-PERIO-07',
    guideId: 'perio-exam',
    exactClaim:
      'Horizontal molar furcation involvement is evaluated with a curved Nabers probe and tooth mobility is assessed between two rigid blunt instrument handles rather than soft fingertips.',
    sourceId: 'carranza-perio',
    authorOrOrganization: 'Newman MG, Takei HH, Klokkevold PR, Carranza FA — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "Newman and Carranza's Clinical Periodontology (13th Ed.)",
    inspectedSectionOrScope: 'Textbook topic: Clinical Periodontal Examination, Mobility & Furcation Assessment',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Standard periodontal examination methodology in Newman & Carranza; exact printed chapter and page numbers were not checked directly.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Exact furcation grading criteria (e.g., Hamp vs. Glickman) must be explicitly named in documentation rather than mixing scales.',
  },
  {
    claimId: 'CLM-PERIO-08',
    guideId: 'perio-exam',
    exactClaim:
      'Charting forms, radiographic selection intervals, patient consent records, and trainee supervision thresholds during periodontal examination must follow institutional clinic policies.',
    sourceId: 'local-clinic-protocol-unverified',
    authorOrOrganization: 'Institutional / Regional Clinical Protocol Verification Needed',
    publicationYear: 'Pending',
    editionOrJournal: 'Institutional Clinical Assessment & Supervision Policy',
    inspectedSectionOrScope: 'Local clinic exam form, screening-to-comprehensive trigger policy, and consent workflow',
    evidenceScope: 'local-protocol',
    evidenceSummary: 'Administrative charting templates and supervision sign-offs vary across dental schools and clinics.',
    verificationStatus: 'LOCAL-PROTOCOL-REQUIRED',
    remainingUncertainty: 'Must be aligned with the host clinic charting system and faculty supervision policy.',
  },

  // =========================================================================
  // 2. perio-charting (7 claims)
  // =========================================================================
  {
    claimId: 'CLM-PERIO-09',
    guideId: 'perio-charting',
    exactClaim:
      'Standard 6-site periodontal charting walks a millimeter-calibrated probe (e.g., UNC-15) circumferentially parallel to the long axis of the tooth across six sites per tooth using gentle probing force (~20–25 g).',
    sourceId: 'carranza-perio',
    authorOrOrganization: 'Newman MG, Takei HH, Klokkevold PR, Carranza FA — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "Newman and Carranza's Clinical Periodontology (13th Ed.)",
    inspectedSectionOrScope: 'Textbook topic: Periodontal Probing Technique, Force Calibration & Six-Site Recording',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Established textbook probing protocol; exact printed page citations were not verified directly in this audit.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Manual probes lack built-in force sensors unless pressure-sensitive probes are used; operator tactile calibration varies.',
  },
  {
    claimId: 'CLM-PERIO-10',
    guideId: 'perio-charting',
    exactClaim:
      'Clinical Attachment Level/Loss (CAL) is calculated algebraically from probing depth and gingival margin position relative to the cementoenamel junction (CEJ), rather than inferred from probing depth alone.',
    sourceId: 'carranza-perio',
    authorOrOrganization: 'Newman MG, Takei HH, Klokkevold PR, Carranza FA — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "Newman and Carranza's Clinical Periodontology (13th Ed.)",
    inspectedSectionOrScope: 'Textbook topic: Pocket Depth vs. Clinical Attachment Level Measurement',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Distinguishes pseudopockets (coronal margin) and recession (apical margin) from probing depth so true CAL is recorded.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Subgingival crown margins obscuring the CEJ require using a fixed restoration margin reference for relative attachment tracking.',
  },
  {
    claimId: 'CLM-PERIO-11',
    guideId: 'perio-charting',
    exactClaim:
      'Full-mouth Bleeding on Probing (BOP) percentage is the foundational clinical inflammation parameter separating periodontal health (<10% BOP) from gingivitis (≥10% BOP).',
    sourceId: 'chapple-2018-gingival',
    authorOrOrganization: 'Chapple ILC, Mealey BL, Van Dyke TE, et al. — AAP & EFP Workgroup 1',
    publicationYear: '2018',
    editionOrJournal: 'J Clin Periodontol 45(Suppl 20):S68–S77',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.12940',
    inspectedSectionOrScope: 'Inspected Workgroup 1 consensus abstract (PMID: 29926499)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Confirms BOP percentage as the primary quantitative threshold distinguishing clinical gingival health from plaque-induced gingivitis.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Smoking suppresses clinical BOP expression and requires concurrent evaluation of CAL and radiographs.',
  },
  {
    claimId: 'CLM-PERIO-12',
    guideId: 'perio-charting',
    exactClaim:
      'Around dental implants, there is no single universal numerical healthy probing depth range; peri-implant diagnosis relies on gentle baseline probing at prosthesis delivery, longitudinal probing depth changes, BOP/suppuration, and radiographs.',
    sourceId: 'berglundh-2018-periimplant',
    authorOrOrganization: 'Berglundh T, Armitage G, Araujo MG, et al. — AAP & EFP Workgroup 4',
    publicationYear: '2018',
    editionOrJournal: 'J Clin Periodontol 45(Suppl 20):S286–S291',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.12957',
    inspectedSectionOrScope: 'Inspected Workgroup 4 consensus abstract on peri-implant conditions (PMID: 29926491)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Establishes that healthy peri-implant mucosa varies in probing depth depending on mucosal thickness/implant depth, requiring baseline comparison and BOP/bone surveillance.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Prosthesis contour sometimes prevents accurate 6-site probe access unless screw-retained prostheses are removed when indicated.',
  },
  {
    claimId: 'CLM-PERIO-13',
    guideId: 'perio-charting',
    exactClaim:
      'Interdental Clinical Attachment Loss (CAL) measured during charting and corresponding radiographic alveolar bone loss form the primary criteria for periodontitis case definition and Stage I–IV severity assignment.',
    sourceId: 'aap-staging',
    authorOrOrganization: 'Papapanou PN, Sanz M, et al. — AAP & EFP Workgroup 2',
    publicationYear: '2018',
    editionOrJournal: 'J Clin Periodontol 45(Suppl 20):S162–S170',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.12946',
    inspectedSectionOrScope: 'Inspected Workgroup 2 consensus abstract (PMID: 29926490)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Defines periodontitis clinically via interdental CAL and staging severity/complexity thresholds tied to worst-site CAL and bone loss.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Non-periodontitis causes of CAL (e.g., vertical fracture, impacted third molar extraction distal to 2nd molar) must be excluded clinically.',
  },
  {
    claimId: 'CLM-PERIO-14',
    guideId: 'perio-charting',
    exactClaim:
      'Polymer/plastic implant probe sterilization cycles, chemical disinfection limits, and probe marking replacement criteria must follow the specific probe manufacturer IFU.',
    sourceId: 'manufacturer-ifu-unverified',
    authorOrOrganization: 'Specific Probe Manufacturer (Verify Locally)',
    publicationYear: 'Current',
    editionOrJournal: 'Periodontal Probe & Polymer Tip Instructions for Use (IFU)',
    inspectedSectionOrScope: 'Probe material sterilization and wear-inspection requirements',
    evidenceScope: 'manufacturer-ifu',
    evidenceSummary: 'Autoclave heat distortion and band fading thresholds vary by stainless-steel vs. plastic probe brand.',
    verificationStatus: 'MANUFACTURER-IFU-REQUIRED',
    remainingUncertainty: 'Local clinic must inspect probe markings against vendor IFU before use.',
  },
  {
    claimId: 'CLM-PERIO-15',
    guideId: 'perio-charting',
    exactClaim:
      'The exact post-SRP re-evaluation timing in weeks (commonly scheduled around 4–8 weeks in practice) does not have a single universal rigid cutoff in the inspected primary guidelines and requires primary literature/institutional verification.',
    sourceId: 'local-clinic-protocol-unverified',
    authorOrOrganization: 'Primary Re-Evaluation Timing Evidence & Clinic Policy Verification Needed',
    publicationYear: 'Pending',
    editionOrJournal: 'Post-SRP Healing & Re-Evaluation Scheduling Evidence Gap',
    inspectedSectionOrScope: 'Inspected EFP S3 2020 and ADA 2015 sources without finding a fixed universal 4-vs-6-week cutoff rule',
    evidenceScope: 'source-required',
    evidenceSummary:
      'While soft-tissue healing requires sufficient maturation before re-probing, an exact universal week number (4 vs. 6 vs. 8 weeks) was not verified from a primary guideline trial in this review.',
    verificationStatus: 'SOURCE-REQUIRED',
    remainingUncertainty:
      'Requires inspection of healing-kinetics RCTs/EFP full text or local specialist protocol before prescribing a single week cutoff.',
  },

  // =========================================================================
  // 3. perio-srp (8 claims)
  // =========================================================================
  {
    claimId: 'CLM-PERIO-16',
    guideId: 'perio-srp',
    exactClaim:
      'Treatment of Stage I–III periodontitis follows a stepwise care pathway in which Step 1 (oral hygiene instruction, supragingival biofilm control, and risk-factor modification) precedes or accompanies Step 2 subgingival instrumentation.',
    sourceId: 'efp-s3-perio-2020',
    authorOrOrganization: 'Sanz M, Herrera D, Kebschull M, Chapple I, et al. — European Federation of Periodontology',
    publicationYear: '2020',
    editionOrJournal: 'J Clin Periodontol 47(Suppl 22):4–60',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.13290',
    inspectedSectionOrScope: 'Inspected EFP S3 Guideline abstract & stepwise Steps 1–4 structure (PMID: 32383274)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Defines Step 1 behavioral/risk-factor foundation as prerequisite/companion to Step 2 subgingival instrumentation before evaluating Step 3 surgery.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Applies to Stage I–III periodontitis (Stage IV is addressed in separate 2022 EFP guidance); exact behavioral and smoking-cessation protocols depend on clinic resources.',
  },
  {
    claimId: 'CLM-PERIO-17',
    guideId: 'perio-srp',
    exactClaim:
      'Nonsurgical scaling and root planing (SRP) is recommended as initial treatment for periodontitis, achieving an average clinical attachment level (CAL) gain of roughly 0.5 mm at moderate certainty.',
    sourceId: 'ada-perio-2015',
    authorOrOrganization: 'Smiley CJ, Tracy SL, Abt E, et al. — American Dental Association (ADA)',
    publicationYear: '2015',
    editionOrJournal: 'JADA 146(7):525–535',
    doiOrUrl: 'https://doi.org/10.1016/j.adaj.2015.01.026',
    inspectedSectionOrScope: 'Inspected ADA 2015 Clinical Practice Guideline & companion review abstracts (PMID: 26113100, 26113099)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Strong ADA guideline recommendation (from 72 ≥6-month clinical trials) supporting SRP as initial nonsurgical therapy (~0.5 mm mean CAL improvement at moderate certainty).',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Published in 2015 for adults classified under pre-2017 "chronic periodontitis" criteria; individual response varies by baseline pocket depth, tooth anatomy, furcations, and smoking/diabetes status.',
  },
  {
    claimId: 'CLM-PERIO-18',
    guideId: 'perio-srp',
    exactClaim:
      'Subgingival instrumentation performed with hand instruments, powered (sonic/ultrasonic) instruments, or their combination achieves comparable clinical reductions in probing depth and inflammation.',
    sourceId: 'efp-s3-perio-2020',
    authorOrOrganization: 'Sanz M, Herrera D, Kebschull M, et al. — EFP',
    publicationYear: '2020',
    editionOrJournal: 'J Clin Periodontol 47(Suppl 22):4–60',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.13290',
    inspectedSectionOrScope: 'Inspected EFP S3 Step 2 recommendation summary (PMID: 32383274)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Confirms clinical equivalence of hand vs. sonic/ultrasonic vs. combined subgingival instrumentation when properly executed.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Operator ergonomics, furcation access, and aerosol control preferences still guide modality selection per site.',
  },
  {
    claimId: 'CLM-PERIO-19',
    guideId: 'perio-srp',
    exactClaim:
      'Routine adjunctive systemic antibiotics are recommended against during non-surgical treatment of Stage I–III periodontitis due to antimicrobial stewardship and adverse effect risks, being restricted to specific defined patient categories.',
    sourceId: 'efp-s3-perio-2020',
    authorOrOrganization: 'Sanz M, Herrera D, Kebschull M, et al. — EFP',
    publicationYear: '2020',
    editionOrJournal: 'J Clin Periodontol 47(Suppl 22):4–60',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.13290',
    inspectedSectionOrScope: 'Inspected EFP S3 Step 2 antibiotic stewardship recommendation (PMID: 32383274)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Explicitly advises against routine systemic antibiotic prescription alongside SRP, reserving limited exceptions (e.g., young adults with severe generalized rapid progression) to specialist judgment.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Specific exception criteria and regimen choices require full-text EFP S3 guideline consultation by the prescribing dentist.',
  },
  {
    claimId: 'CLM-PERIO-20',
    guideId: 'perio-srp',
    exactClaim:
      'Area-specific Gracey curettes incorporate a ~70° offset blade face engaged by keeping the terminal shank parallel to the tooth surface with short overlapping pull strokes, and post-SRP healing classically heals via a long junctional epithelium.',
    sourceId: 'carranza-perio',
    authorOrOrganization: 'Newman MG, Takei HH, Klokkevold PR, Carranza FA — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "Newman and Carranza's Clinical Periodontology (13th Ed.)",
    inspectedSectionOrScope: 'Textbook topic: Gracey Curette Instrumentation & Post-SRP Wound Healing Biology',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Standard clinical periodontology principles in Newman & Carranza; exact printed page citations were not verified directly.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty:
      'Avoid excessive root cementum removal while removing calculus/biofilm; printed chapter/page citation pending.',
  },
  {
    claimId: 'CLM-PERIO-21',
    guideId: 'perio-srp',
    exactClaim:
      'Tactile root evaluation with a delicate calculus explorer (such as ODU 11/12) verifies removal of subgingival ledges and prevents leaving burnished residual calculus.',
    sourceId: 'carranza-perio',
    authorOrOrganization: 'Newman MG, Takei HH, Klokkevold PR, Carranza FA — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "Newman and Carranza's Clinical Periodontology (13th Ed.)",
    inspectedSectionOrScope: 'Textbook topic: Subgingival Calculus Detection & Tactile Endpoint Evaluation',
    evidenceScope: 'textbook-topic',
    evidenceSummary: 'Standard instrumentation evaluation principle in Newman & Carranza.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty: 'Subgingival visibility limits mean tactile detection remains operator-dependent in deep furcations.',
  },
  {
    claimId: 'CLM-PERIO-22',
    guideId: 'perio-srp',
    exactClaim:
      'Local anesthetic selection and maximum recommended dose (MRD) calculation for quadrant SRP must be individualized by patient body weight and medical status.',
    sourceId: 'little-falace',
    authorOrOrganization: 'Little JW, Miller CS, Rhodus NL — Elsevier',
    publicationYear: '2023',
    editionOrJournal: 'Dental Management of the Medically Compromised Patient (10th Ed.)',
    inspectedSectionOrScope: 'Textbook topic: Local Anesthetic Medical Risk Assessment & Dose Limits',
    evidenceScope: 'textbook-topic',
    evidenceSummary: 'Supports weight- and comorbidity-adjusted anesthetic safety limits rather than fixed cartridge counts.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty: 'Clinician must verify exact mg/kg MRD tables and vasoconstrictor limits per patient.',
  },
  {
    claimId: 'CLM-PERIO-23',
    guideId: 'perio-srp',
    exactClaim:
      'Quadrant vs. full-mouth SRP scheduling, informed consent documentation, and definitive restorative impression delay after SRP must follow clinic protocols and interdisciplinary planning.',
    sourceId: 'local-clinic-protocol-unverified',
    authorOrOrganization: 'Institutional / Regional Clinical Protocol Verification Needed',
    publicationYear: 'Pending',
    editionOrJournal: 'Institutional SRP Scheduling & Interdisciplinary Referral Policy',
    inspectedSectionOrScope: 'Local clinic visit structure, consent forms, and restorative coordination timeline',
    evidenceScope: 'local-protocol',
    evidenceSummary: 'Visit sequencing and documentation standards depend on the host institution and clinician plan.',
    verificationStatus: 'LOCAL-PROTOCOL-REQUIRED',
    remainingUncertainty: 'Must follow clinic policy and restorative-periodontic case conference timelines.',
  },

  // =========================================================================
  // 4. perio-ultrasonic (8 claims)
  // =========================================================================
  {
    claimId: 'CLM-PERIO-24',
    guideId: 'perio-ultrasonic',
    exactClaim:
      'While close-proximity in vitro testing detected electromagnetic noise, systematic review of in vivo clinical studies found no clinically significant interference from dental ultrasonic scalers on modern cardiac implantable electronic devices (CIEDs) at standard clinical distance.',
    sourceId: 'niu-2020-cied',
    authorOrOrganization: 'Niu Y, Chen Y, Li W, Xie R, Deng X',
    publicationYear: '2020',
    editionOrJournal: 'Pacing Clin Electrophysiol 43(12):1588–1598',
    doiOrUrl: 'https://doi.org/10.1111/pace.14051',
    inspectedSectionOrScope: 'Inspected systematic review abstract (PMID: 32852847)',
    evidenceScope: 'abstract',
    evidenceSummary:
      'Synthesizes 18 studies (12 in vitro, 6 in vivo through May 2020): in vitro close-proximity/high-sensitivity tests detected EMI noise, whereas 6 in vivo clinical studies found no clinically significant CIED interference at routine clinical distance.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'In vivo sample comprises 6 included clinical studies through May 2020; older unshielded CIED models, cardiology advisories, and device-specific manufacturer IFUs still require verification.',
  },
  {
    claimId: 'CLM-PERIO-25',
    guideId: 'perio-ultrasonic',
    exactClaim:
      'Ultrasonic tip wear-gauge retirement thresholds (e.g., 1–2 mm loss), torque-wrench tightening, power dial correspondence, and vendor-specific pacemaker advisories must follow the ultrasonic device IFU.',
    sourceId: 'manufacturer-ifu-unverified',
    authorOrOrganization: 'Specific Ultrasonic Unit Manufacturer (Verify Locally)',
    publicationYear: 'Current',
    editionOrJournal: 'Ultrasonic Scaler Unit & Tip Instructions for Use (IFU)',
    inspectedSectionOrScope: 'Device-specific tip wear limits, torque requirements, and medical device warnings',
    evidenceScope: 'manufacturer-ifu',
    evidenceSummary: 'Amplitude loss, thread torque, and contraindication wording vary across piezoelectric and magnetostrictive brands.',
    verificationStatus: 'MANUFACTURER-IFU-REQUIRED',
    remainingUncertainty: 'Operator must check the exact tip card and unit manual stocked in the operatory.',
  },
  {
    claimId: 'CLM-PERIO-26',
    guideId: 'perio-ultrasonic',
    exactClaim:
      'Dental unit waterlines (DUWLs) supplying ultrasonic scalers during non-surgical care must achieve EPA drinking-water microbial standards (≤500 CFU/mL) and be flushed for 20–30 seconds after each patient.',
    sourceId: 'cdc-infection',
    authorOrOrganization: 'Centers for Disease Control and Prevention (CDC)',
    publicationYear: '2016',
    editionOrJournal: 'Summary of Infection Prevention Practices in Dental Settings',
    doiOrUrl: 'https://www.cdc.gov/dental-infection-control/hcp/summary/',
    inspectedSectionOrScope: 'Inspected CDC Dental Unit Water Quality summary recommendations & 2003 MMWR alignment',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Confirms ≤500 CFU/mL heterotrophic water standard and 20–30 second post-patient flushing for waterline-connected devices.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Clinic-specific waterline disinfection tablets/filters require adherence to unit and water-treatment IFUs.',
  },
  {
    claimId: 'CLM-PERIO-27',
    guideId: 'perio-ultrasonic',
    exactClaim:
      'Detachable ultrasonic handpieces and scaler tips contacting oral tissues must be cleaned and heat-sterilized between patients strictly per manufacturer instructions.',
    sourceId: 'cdc-infection',
    authorOrOrganization: 'Centers for Disease Control and Prevention (CDC)',
    publicationYear: '2016',
    editionOrJournal: 'Summary of Infection Prevention Practices in Dental Settings',
    doiOrUrl: 'https://www.cdc.gov/dental-infection-control/hcp/summary/',
    inspectedSectionOrScope: 'Inspected CDC Sterilization & Disinfection of Patient-Care Devices guidance',
    evidenceScope: 'official-guideline',
    evidenceSummary: 'Prohibits mere surface wiping of detachable handpieces/tips and mandates heat sterilization per IFU.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty: 'Some older integrated handpiece sleeves vary by vendor and require local IFU inspection.',
  },
  {
    claimId: 'CLM-PERIO-28',
    guideId: 'perio-ultrasonic',
    exactClaim:
      'Standard bare stainless-steel ultrasonic tips should not be used to scale titanium implant surfaces; peri-implant maintenance requires implant-compatible non-scratch tips or low-abrasive decontamination modalities.',
    sourceId: 'efp-s3-periimplant-2023',
    authorOrOrganization: 'Herrera D, Berglundh T, Schwarz F, et al. — European Federation of Periodontology',
    publicationYear: '2023',
    editionOrJournal: 'J Clin Periodontol 50(Suppl 26):4–76',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.13823',
    inspectedSectionOrScope: 'Inspected EFP S3 Peri-Implant Guideline summary on PMPR tools (PMID: 37271498; full text not audited for an absolute bare-steel tip ban)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'EFP S3 2023 discusses titanium curettes, ultrasonic/PEEK tips, stainless-steel curettes, and glycine/erythritol air-polishing for peri-implant PMPR, but the inspected guideline summary does not verify an absolute prohibition on bare stainless-steel ultrasonic tips or prove polymer superiority.',
    verificationStatus: 'SOURCE-RECORD-VERIFIED',
    remainingUncertainty:
      'Surface-scratch precautions against bare metal tips derive from implant-surface textbook/manufacturer IFU guidance rather than a directly verified categorical ban in EFP S3 2023.',
  },
  {
    claimId: 'CLM-PERIO-29',
    guideId: 'perio-ultrasonic',
    exactClaim:
      'Magnetostrictive inserts move in an elliptical path with four active tip surfaces whereas piezoelectric tips move primarily linearly with two active lateral edges; both require adapting the terminal 2–3 mm lateral tip parallel to the root.',
    sourceId: 'carranza-perio',
    authorOrOrganization: 'Newman MG, Takei HH, Klokkevold PR, Carranza FA — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "Newman and Carranza's Clinical Periodontology (13th Ed.)",
    inspectedSectionOrScope: 'Textbook topic: Principles of Sonic and Ultrasonic Instrumentation',
    evidenceScope: 'textbook-topic',
    evidenceSummary:
      'Standard kinematic differentiation between magnetostrictive and piezoelectric ultrasonic scalers in Newman & Carranza.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty: 'Exact printed page citation was not inspected directly.',
  },
  {
    claimId: 'CLM-PERIO-30',
    guideId: 'perio-ultrasonic',
    exactClaim:
      'Continuous water coolant lavage prevents thermal root/pulpal injury during ultrasonic oscillation, and high-volume evacuation (HVE) reduces aerosol escape.',
    sourceId: 'carranza-perio',
    authorOrOrganization: 'Newman MG, Takei HH, Klokkevold PR, Carranza FA — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "Newman and Carranza's Clinical Periodontology (13th Ed.)",
    inspectedSectionOrScope: 'Textbook topic: Ultrasonic Coolant Delivery & Aerosol Control',
    evidenceScope: 'textbook-topic',
    evidenceSummary: 'Core thermal-safety and aerosol-reduction rationale for HVE + misted coolant.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty: 'Operatory aerosol clearance metrics depend on clinic HVAC/HVE airflow setup.',
  },
  {
    claimId: 'CLM-PERIO-31',
    guideId: 'perio-ultrasonic',
    exactClaim:
      'Routine DUWL microbial testing frequency, waterline purge logs, and handpiece maintenance records must follow institutional infection-control protocols.',
    sourceId: 'local-clinic-protocol-unverified',
    authorOrOrganization: 'Institutional / Regional Clinical Protocol Verification Needed',
    publicationYear: 'Pending',
    editionOrJournal: 'Institutional DUWL Testing & Equipment Maintenance Policy',
    inspectedSectionOrScope: 'Clinic water testing schedule and equipment logs',
    evidenceScope: 'local-protocol',
    evidenceSummary: 'Testing cadence and compliance documentation vary by clinic jurisdiction.',
    verificationStatus: 'LOCAL-PROTOCOL-REQUIRED',
    remainingUncertainty: 'Must follow host clinic infection prevention manual.',
  },

  // =========================================================================
  // 5. perio-instruments (7 claims)
  // =========================================================================
  {
    claimId: 'CLM-PERIO-32',
    guideId: 'perio-instruments',
    exactClaim:
      'Sickle scalers feature a triangular cross-section, flat face with two cutting edges at 90° to the lower shank, and a sharp pointed tip that restricts their use strictly to supragingival areas.',
    sourceId: 'carranza-perio',
    authorOrOrganization: 'Newman MG, Takei HH, Klokkevold PR, Carranza FA — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "Newman and Carranza's Clinical Periodontology (13th Ed.)",
    inspectedSectionOrScope: 'Textbook topic: Classification & Design of Sickle Scalers',
    evidenceScope: 'textbook-topic',
    evidenceSummary: 'Standard instrument geometry preventing subgingival insertion of pointed sickle scalers.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty: 'Exact printed page citation not audited directly.',
  },
  {
    claimId: 'CLM-PERIO-33',
    guideId: 'perio-instruments',
    exactClaim:
      'Universal curettes feature a 90° face-to-lower-shank angle with two usable cutting edges and a rounded toe, whereas area-specific Gracey curettes have an ~70° offset face with only the lower outer cutting edge active.',
    sourceId: 'carranza-perio',
    authorOrOrganization: 'Newman MG, Takei HH, Klokkevold PR, Carranza FA — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "Newman and Carranza's Clinical Periodontology (13th Ed.)",
    inspectedSectionOrScope: 'Textbook topic: Universal vs. Area-Specific Gracey Curette Geometry',
    evidenceScope: 'textbook-topic',
    evidenceSummary: 'Core design differentiation dictating terminal shank orientation and active cutting edge selection.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty: 'Extended-shank (After Five) and mini-bladed (Mini Five) variants have subtype-specific depth adaptations.',
  },
  {
    claimId: 'CLM-PERIO-34',
    guideId: 'perio-instruments',
    exactClaim:
      'Instrument sharpening maintains a 70°–80° internal blade face-to-lateral-surface angle (100°–110° face-to-stone angle), preserves the rounded curette toe, and finishes with wire-edge burr removal.',
    sourceId: 'carranza-perio',
    authorOrOrganization: 'Newman MG, Takei HH, Klokkevold PR, Carranza FA — Elsevier',
    publicationYear: '2019',
    editionOrJournal: "Newman and Carranza's Clinical Periodontology (13th Ed.)",
    inspectedSectionOrScope: 'Textbook topic: Principles of Periodontal Instrument Sharpening',
    evidenceScope: 'textbook-topic',
    evidenceSummary: 'Standard geometric sharpening principles preserving strength and rounded safety contours.',
    verificationStatus: 'TEXTBOOK-TOPIC-LEVEL',
    remainingUncertainty: 'Exact printed page numbers not audited; newer sharpen-free coated blades have different rules.',
  },
  {
    claimId: 'CLM-PERIO-35',
    guideId: 'perio-instruments',
    exactClaim:
      'Instruments contaminated with oral fluids must be cleaned and heat-sterilized before bench sharpening, or sharpened exclusively with sterile stones within aseptic protocols to prevent percutaneous injury and cross-contamination.',
    sourceId: 'cdc-infection',
    authorOrOrganization: 'Centers for Disease Control and Prevention (CDC)',
    publicationYear: '2016',
    editionOrJournal: 'Summary of Infection Prevention Practices in Dental Settings',
    doiOrUrl: 'https://www.cdc.gov/dental-infection-control/hcp/summary/',
    inspectedSectionOrScope: 'Inspected CDC 2016 Summary on critical/semicritical cleaning & heat sterilization (no verbatim bench-sharpening vs. sterile-stone protocol passage in summary)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'CDC 2016 mandates cleaning (preferably automated) and heat sterilization of critical/semicritical instruments and sharps injury prevention, whereas specific pre- vs. post-sterilization sharpening-stone sequences derive from regional dental SOPs rather than CDC 2016 summary text.',
    verificationStatus: 'SOURCE-RECORD-VERIFIED',
    remainingUncertainty:
      'Exact workflow (pre-autoclave sharpening after ultrasonic wash vs. point-of-care sterile-stone sharpening) must be verified against CDC 2003 full text and institutional reprocessing SOPs.',
  },
  {
    claimId: 'CLM-PERIO-36',
    guideId: 'perio-instruments',
    exactClaim:
      'Sharpening stone lubrication (oil vs. water vs. dry ceramic), sharpen-free coating bans on stone grinding, and blade-thinning retirement criteria must follow instrument manufacturer IFUs.',
    sourceId: 'manufacturer-ifu-unverified',
    authorOrOrganization: 'Specific Instrument & Sharpening Stone Manufacturer (Verify Locally)',
    publicationYear: 'Current',
    editionOrJournal: 'Hand Instrument & Stone Instructions for Use (IFU)',
    inspectedSectionOrScope: 'Stone lubrication, coated-blade contraindications, and blade replacement criteria',
    evidenceScope: 'manufacturer-ifu',
    evidenceSummary: 'Coated/carbide-bonded curettes can be ruined by conventional stones; stone media vary by composition.',
    verificationStatus: 'MANUFACTURER-IFU-REQUIRED',
    remainingUncertainty: 'Verify instrument metallurgy (stainless, carbon steel, PEEK, diamond-coated) against vendor IFU.',
  },
  {
    claimId: 'CLM-PERIO-37',
    guideId: 'perio-instruments',
    exactClaim:
      'Steam autoclave cycle duration, temperature, pouch sealing, and drying phases for periodontal hand instrument cassettes must follow sterilizer and packaging IFUs.',
    sourceId: 'manufacturer-ifu-unverified',
    authorOrOrganization: 'Specific Sterilizer & Cassette Manufacturer (Verify Locally)',
    publicationYear: 'Current',
    editionOrJournal: 'Autoclave & Sterilization Cassette IFU',
    inspectedSectionOrScope: 'Sterilization load parameters and chemical/biological indicator placement',
    evidenceScope: 'manufacturer-ifu',
    evidenceSummary: 'Cycle specs differ across gravity vs. pre-vacuum autoclaves and wrapped vs. rigid cassettes.',
    verificationStatus: 'MANUFACTURER-IFU-REQUIRED',
    remainingUncertainty: 'Must adhere to clinic sterilizer validation parameters.',
  },
  {
    claimId: 'CLM-PERIO-38',
    guideId: 'perio-instruments',
    exactClaim:
      'Cassette inventory tracking, retirement of over-thinned curettes, and sharps disposal follow local clinic sterilization and occupational safety protocols.',
    sourceId: 'local-clinic-protocol-unverified',
    authorOrOrganization: 'Institutional / Regional Clinical Protocol Verification Needed',
    publicationYear: 'Pending',
    editionOrJournal: 'Institutional Sterilization & Instrument Asset Policy',
    inspectedSectionOrScope: 'Local clinic cassette audit and retirement logs',
    evidenceScope: 'local-protocol',
    evidenceSummary: 'Administrative tracking and sharps workflows are clinic-specific.',
    verificationStatus: 'LOCAL-PROTOCOL-REQUIRED',
    remainingUncertainty: 'Verify against institutional sterilization center SOP.',
  },

  // =========================================================================
  // 6. perio-maintenance (8 claims)
  // =========================================================================
  {
    claimId: 'CLM-PERIO-39',
    guideId: 'perio-maintenance',
    exactClaim:
      'Successfully treated periodontitis patients (<10% BOP without bleeding pockets ≥4 mm) remain in a state of periodontal health on a reduced periodontium and carry a lifelong elevated risk of disease recurrence.',
    sourceId: 'chapple-2018-gingival',
    authorOrOrganization: 'Chapple ILC, Mealey BL, Van Dyke TE, et al. — AAP & EFP Workgroup 1',
    publicationYear: '2018',
    editionOrJournal: 'J Clin Periodontol 45(Suppl 20):S68–S77',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.12940',
    inspectedSectionOrScope: 'Inspected Workgroup 1 consensus abstract (PMID: 29926499)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Explicitly separates a stable periodontitis patient (reduced periodontium with lifelong recurrence risk) from an intact-periodontium preventive patient.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Individualized risk profile determines recall cadence rather than static diagnostic status alone.',
  },
  {
    claimId: 'CLM-PERIO-40',
    guideId: 'perio-maintenance',
    exactClaim:
      'Step 4 Supportive Periodontal Care (SPC) recall intervals should be tailored to individual risk factors (typically 3 to 12 months) rather than assigned identically to all patients, and interdental brushes are advised where anatomically feasible.',
    sourceId: 'efp-s3-perio-2020',
    authorOrOrganization: 'Sanz M, Herrera D, Kebschull M, et al. — EFP',
    publicationYear: '2020',
    editionOrJournal: 'J Clin Periodontol 47(Suppl 22):4–60',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.13290',
    inspectedSectionOrScope: 'Inspected EFP S3 Step 4 SPC & Step 1 interdental cleaning summary (PMID: 32383274)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Supports individualized risk-tailored SPC intervals (3 to max 12 months) and prioritizes interdental brushes in open embrasures over floss alone.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Specific patient risk-scoring tools vary across clinical centers.',
  },
  {
    claimId: 'CLM-PERIO-41',
    guideId: 'perio-maintenance',
    exactClaim:
      'Peri-implant health (absence of clinical inflammation, BOP, and suppuration), peri-implant mucositis (BOP/inflammation without bone loss beyond initial remodeling), and peri-implantitis (inflammation with progressive crestal bone loss) are distinct clinical entities.',
    sourceId: 'berglundh-2018-periimplant',
    authorOrOrganization: 'Berglundh T, Armitage G, et al. — AAP & EFP Workgroup 4',
    publicationYear: '2018',
    editionOrJournal: 'J Clin Periodontol 45(Suppl 20):S286–S291',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.12957',
    inspectedSectionOrScope: 'Inspected Workgroup 4 consensus abstract (PMID: 29926491)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Defines diagnostic thresholds separating reversible peri-implant mucositis from bone-destructive peri-implantitis.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Baseline radiographs at prosthetic loading are essential; in their absence, standardized threshold rules apply per full consensus text.',
  },
  {
    claimId: 'CLM-PERIO-42',
    guideId: 'perio-maintenance',
    exactClaim:
      'Organized Supportive Peri-Implant Care (SPIC) including professional biofilm removal and inspection for/elimination of excess subgingival cement prevents peri-implant mucositis and limits progression to peri-implantitis.',
    sourceId: 'efp-s3-periimplant-2023',
    authorOrOrganization: 'Herrera D, Berglundh T, Schwarz F, et al. — EFP',
    publicationYear: '2023',
    editionOrJournal: 'J Clin Periodontol 50(Suppl 26):4–76',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.13823',
    inspectedSectionOrScope: 'Inspected EFP S3 Peri-Implant Guideline abstract (PMID: 37271498)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Recommends structured SPIC protocols and identifies excess cement elimination and biofilm decontamination as key preventive/mucositis interventions.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Optimal recall intervals specifically for implants without periodontitis history remain risk-stratified.',
  },
  {
    claimId: 'CLM-PERIO-43',
    guideId: 'perio-maintenance',
    exactClaim:
      'In Wilson’s (2009) prospective clinical endoscopic study of 39 consecutive patients, excess dental cement was associated with signs of peri-implant disease in 34 of 42 test implants (81%), and signs resolved in 25 of 33 implants (74%) re-evaluated after cement removal.',
    sourceId: 'wilson-2009-cement',
    authorOrOrganization: 'Wilson TG Jr',
    publicationYear: '2009',
    editionOrJournal: 'J Periodontol 80(9):1388–1392',
    doiOrUrl: 'https://doi.org/10.1902/jop.2009.090115',
    inspectedSectionOrScope: 'Inspected PubMed abstract (PMID: 19722787) explicitly framed to study cohort sample',
    evidenceScope: 'abstract',
    evidenceSummary:
      'Establishes the 81% (34/42) excess-cement association and 74% (25/33) post-removal clinical resolution strictly within this 39-patient cohort.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Figures reflect this specific referred endoscopic cohort and should not be extrapolated as universal prevalence across all cemented implants.',
  },
  {
    claimId: 'CLM-PERIO-44',
    guideId: 'perio-maintenance',
    exactClaim:
      'Directing pressurized air or air-polishing jets directly into deep pockets or ulcerated/bleeding sulci creates risk of soft-tissue air dissection and iatrogenic subcutaneous emphysema.',
    sourceId: 'mckenzie-2009-emphysema',
    authorOrOrganization: 'McKenzie WS, Rosenberg M',
    publicationYear: '2009',
    editionOrJournal: 'J Oral Maxillofac Surg 67(6):1265–1268',
    doiOrUrl: 'https://doi.org/10.1016/j.joms.2008.12.050',
    inspectedSectionOrScope: 'Inspected PubMed abstract (PMID: 19446214): 32 dental/surgical emphysema cases (16 air-driven handpieces; other cases including an air abrasive system); full JOMS text not inspected verbatim',
    evidenceScope: 'abstract',
    evidenceSummary:
      'Abstract confirms 32 reported iatrogenic subcutaneous emphysema cases (including air-driven handpieces and an air abrasive system, 5 with significant complications), without detailing specific subgingival pocket-depth or nozzle thresholds.',
    verificationStatus: 'SOURCE-RECORD-VERIFIED',
    remainingUncertainty:
      'Full-text JOMS case breakdown and specific air-polishing device vs. periodontal pocket subgroup parameters were not inspected verbatim.',
  },
  {
    claimId: 'CLM-PERIO-45',
    guideId: 'perio-maintenance',
    exactClaim:
      'Implant-safe PEEK/polymer scaler tips, air-polishing powder selection (glycine/erythritol), nozzle angulation, and air-pressure settings must adhere to manufacturer IFUs.',
    sourceId: 'manufacturer-ifu-unverified',
    authorOrOrganization: 'Specific Air-Polishing & Implant Instrument Manufacturer (Verify Locally)',
    publicationYear: 'Current',
    editionOrJournal: 'Air-Polishing Unit, Powder & PEEK Tip IFU',
    inspectedSectionOrScope: 'Nozzle distance/angle, subgingival pocket depth limits, and powder expiration rules',
    evidenceScope: 'manufacturer-ifu',
    evidenceSummary: 'Subgingival nozzle adapters and maximum pocket depth approvals differ substantially across commercial systems.',
    verificationStatus: 'MANUFACTURER-IFU-REQUIRED',
    remainingUncertainty: 'Clinician must inspect the specific nozzle and powder IFU before subgingival air-polishing.',
  },
  {
    claimId: 'CLM-PERIO-46',
    guideId: 'perio-maintenance',
    exactClaim:
      'SPC/SPIC recall scheduling reminders, missed-visit escalation, and criteria for referral back to a periodontist must align with local clinic protocols.',
    sourceId: 'local-clinic-protocol-unverified',
    authorOrOrganization: 'Institutional / Regional Clinical Protocol Verification Needed',
    publicationYear: 'Pending',
    editionOrJournal: 'Institutional Recall & Specialist Referral Policy',
    inspectedSectionOrScope: 'Recall registry and specialist co-management workflow',
    evidenceScope: 'local-protocol',
    evidenceSummary: 'Co-management splits between general dentist, hygienist, and periodontist vary by clinic.',
    verificationStatus: 'LOCAL-PROTOCOL-REQUIRED',
    remainingUncertainty: 'Must follow clinic recall and referral SOPs.',
  },

  // =========================================================================
  // 7. perio-surgery-prep (8 claims)
  // =========================================================================
  {
    claimId: 'CLM-PERIO-47',
    guideId: 'perio-surgery-prep',
    exactClaim:
      'The 2017/2018 World Workshop replaced the legacy term "biologic width" with "supracrestal tissue attachment" (junctional epithelium plus supracrestal connective tissue attachment) and reaffirmed that restorative margin infringement induces inflammation and supporting tissue loss.',
    sourceId: 'jepsen-2018-supracrestal',
    authorOrOrganization: 'Jepsen S, Caton JG, Albandar JM, et al. — AAP & EFP Workgroup 3',
    publicationYear: '2018',
    editionOrJournal: 'J Clin Periodontol 45(Suppl 20):S219–S229',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.12951',
    inspectedSectionOrScope: 'Inspected Workgroup 3 consensus summary & terminology update (PMID: 29926949; co-published DOI: 10.1111/jcpe.12951)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Formally replaces "biologic width" with supracrestal tissue attachment (junctional epithelium + supracrestal connective tissue attachment) and links restorative margin infringement to local inflammation and loss of supporting tissue.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Individual site supracrestal dimensions vary anatomically; exact surgical bone-removal prescriptions are outside this preparation guide.',
  },
  {
    claimId: 'CLM-PERIO-48',
    guideId: 'perio-surgery-prep',
    exactClaim:
      'Step 3 surgical periodontal intervention for persistent deep pockets is indicated only after non-surgical Steps 1–2 and should be avoided in patients who have not achieved adequate oral hygiene and plaque control.',
    sourceId: 'efp-s3-perio-2020',
    authorOrOrganization: 'Sanz M, Herrera D, Kebschull M, et al. — EFP',
    publicationYear: '2020',
    editionOrJournal: 'J Clin Periodontol 47(Suppl 22):4–60',
    doiOrUrl: 'https://doi.org/10.1111/jcpe.13290',
    inspectedSectionOrScope: 'Inspected EFP S3 Step 3 surgical prerequisite summary (PMID: 32383274)',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Conditions Step 3 flap/access/regenerative surgery upon prior Phase I completion and satisfactory self-performed plaque control.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Clinic-specific plaque score thresholds (without imposing a single rigid percentage) guide surgical clearance.',
  },
  {
    claimId: 'CLM-PERIO-49',
    guideId: 'perio-surgery-prep',
    exactClaim:
      'Oral surgical procedures involving bone exposure or penetration into normally sterile tissues require sterile normal saline or sterile water delivered through a dedicated sterile delivery system bypassing conventional dental unit waterlines.',
    sourceId: 'cdc-2003',
    authorOrOrganization: 'Centers for Disease Control and Prevention (CDC)',
    publicationYear: '2003',
    editionOrJournal: 'MMWR 52(RR-17): Guidelines for Infection Control in Dental Health-Care Settings',
    doiOrUrl: 'https://stacks.cdc.gov/view/cdc/6743/cdc_6743_DS1.pdf',
    inspectedSectionOrScope: 'Inspected CDC Oral Surgical Procedures Water Quality Recommendation (aligned with CDC 2016)',
    evidenceScope: 'official-guideline',
    evidenceSummary: 'Mandates sterile surgical irrigants via dedicated sterile tubing independent of DUWLs during surgical bone exposure.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Exact disposable tubing and surgical motor setup depends on clinic surgical equipment.',
  },
  {
    claimId: 'CLM-PERIO-50',
    guideId: 'perio-surgery-prep',
    exactClaim:
      'Routine discontinuation of oral anticoagulants or antiplatelets prior to routine minor dental/periodontal procedures is generally avoided in favor of local hemostasis, while extensive periodontal surgery requires coordinated medical review.',
    sourceId: 'ada-antithrombotics',
    authorOrOrganization: 'American Dental Association (ADA)',
    publicationYear: '2022',
    editionOrJournal: 'ADA Oral Health Topics: Oral Anticoagulant and Antiplatelet Medications and Dental Procedures',
    doiOrUrl: 'https://www.ada.org/resources/ada-library/oral-health-topics/oral-anticoagulant-and-antiplatelet-medications-and-dental-procedures',
    inspectedSectionOrScope: 'Inspected ADA Oral Health Topic (2022) on antithrombotic continuity & physician coordination',
    evidenceScope: 'official-guideline',
    evidenceSummary:
      'Supports continuing antithrombotics for routine minor procedures and highlights physician consultation for extensive multi-site surgical plans or abnormal coagulation.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty:
      'Extensive osseous/mucogingival grafting procedures involving palatal donor sites require heightened local hemostatic preparedness and individualized physician input.',
  },
  {
    claimId: 'CLM-PERIO-51',
    guideId: 'perio-surgery-prep',
    exactClaim:
      'Infective endocarditis antibiotic prophylaxis prior to periodontal surgical manipulation is strictly restricted to patients in the four highest-risk cardiac categories defined by the AHA 2021 statement.',
    sourceId: 'aha-2021-ie',
    authorOrOrganization: 'Wilson WR, Gewitz M, Lockhart PB, et al. — American Heart Association (AHA)',
    publicationYear: '2021',
    editionOrJournal: 'Circulation 143(20):e963–e978',
    doiOrUrl: 'https://doi.org/10.1161/CIR.0000000000000969',
    inspectedSectionOrScope: 'Inspected AHA 2021 Scientific Statement abstract (PMID: 33853363)',
    evidenceScope: 'official-guideline',
    evidenceSummary: 'Limits IE antibiotic prophylaxis to highest-risk cardiac groups even during invasive gingival procedures.',
    verificationStatus: 'CLAIM-SUPPORTED',
    remainingUncertainty: 'Specific prophylaxis drug/dose selection remains the prescribing clinician’s responsibility.',
  },
  {
    claimId: 'CLM-PERIO-52',
    guideId: 'perio-surgery-prep',
    exactClaim:
      'Air-exhaust high-speed dental turbines must not be operated beneath open mucoperiosteal flaps because pressurized air can dissect tissue planes and cause iatrogenic subcutaneous or mediastinal emphysema.',
    sourceId: 'mckenzie-2009-emphysema',
    authorOrOrganization: 'McKenzie WS, Rosenberg M',
    publicationYear: '2009',
    editionOrJournal: 'J Oral Maxillofac Surg 67(6):1265–1268',
    doiOrUrl: 'https://doi.org/10.1016/j.joms.2008.12.050',
    inspectedSectionOrScope: 'Inspected PubMed abstract (PMID: 19446214): 16 of 32 dental/surgical subcutaneous emphysema cases linked to air-driven handpieces; full JOMS text not inspected verbatim',
    evidenceScope: 'abstract',
    evidenceSummary:
      'PubMed abstract confirms 16 of 32 iatrogenic dental/surgical subcutaneous emphysema cases involved air-driven handpieces (5 cases overall had significant complications); retained at SOURCE-RECORD-VERIFIED pending full JOMS text audit.',
    verificationStatus: 'SOURCE-RECORD-VERIFIED',
    remainingUncertainty: 'Full JOMS review text and open-flap periodontal subgroup counts were not inspected verbatim.',
  },
  {
    claimId: 'CLM-PERIO-53',
    guideId: 'perio-surgery-prep',
    exactClaim:
      'Surgical suture material/gauge selection, needle dimensions, periodontal dressing preparation/removal limits, and sterile surgical irrigation tubing compatibility must follow manufacturer IFUs.',
    sourceId: 'manufacturer-ifu-unverified',
    authorOrOrganization: 'Specific Suture, Dressing & Surgical Motor Manufacturer (Verify Locally)',
    publicationYear: 'Current',
    editionOrJournal: 'Suture, Periodontal Dressing & Surgical Motor IFUs',
    inspectedSectionOrScope: 'Product tensile retention, allergen alerts (e.g., eugenol/colophony), and sterile irrigation setup',
    evidenceScope: 'manufacturer-ifu',
    evidenceSummary: 'Suture absorption curves and dressing compositions differ across vendors.',
    verificationStatus: 'MANUFACTURER-IFU-REQUIRED',
    remainingUncertainty: 'Clinician must confirm vendor IFU for selected suture and dressing products.',
  },
  {
    claimId: 'CLM-PERIO-54',
    guideId: 'perio-surgery-prep',
    exactClaim:
      'Whether a specific pre-operative chlorhexidine rinse concentration/duration is mandated prior to elective periodontal surgery and any numeric pre-surgical plaque cutoff require primary guideline verification and institutional protocol alignment.',
    sourceId: 'local-clinic-protocol-unverified',
    authorOrOrganization: 'Primary Guideline & Institutional Surgical Protocol Verification Needed',
    publicationYear: 'Pending',
    editionOrJournal: 'Pre-Surgical Antiseptic Rinse & Plaque Cutoff Evidence Gap',
    inspectedSectionOrScope: 'Avoids prescribing unverified fixed 0.12% CHX rinse or arbitrary <20% plaque mandates without inspected primary trial/protocol support',
    evidenceScope: 'source-required',
    evidenceSummary:
      'No dedicated periodontal-surgery pre-op CHX RCT or universal plaque percentage cutoff was inspected during this review; clinic surgical prep relies on clinician selection and local policy.',
    verificationStatus: 'SOURCE-REQUIRED',
    remainingUncertainty:
      'Requires direct verification of institutional surgical prep policy or dedicated periodontal pre-op antisepsis trials.',
  },
];
