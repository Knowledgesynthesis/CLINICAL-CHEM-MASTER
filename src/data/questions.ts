export const moduleLabels = {
  foundations: 'Foundations',
  instrumentation: 'Instrumentation',
  quality: 'Quality management',
  'chem-panels': 'Core chemistry panels',
  endocrine: 'Endocrine testing',
  'special-chem': 'Special chemistry',
  toxicology: 'Toxicology and drug monitoring',
  errors: 'Errors and interferences',
  automation: 'Automation and lab systems',
  consults: 'Clinical consultation',
}

export interface Question {
  id: string
  module: keyof typeof moduleLabels
  question: string
  options: { text: string; feedback?: string }[]
  correctIndex: number
  rationale: string
  source: { title: string; url: string }
}

const hemolysis = {
  title: 'EFLM Working Group for the Preanalytical Phase · Managing hemolyzed samples',
  url: 'https://pubmed.ncbi.nlm.nih.gov/29373316/',
}
const sodium = {
  title: 'Aziz et al. · Mechanism and diagnosis of pseudohyponatremia',
  url: 'https://pubmed.ncbi.nlm.nih.gov/37373769/',
}
const biotin = {
  title: 'AACC Academy · Biotin interference in laboratory tests',
  url: 'https://myadlm.org/science-and-research/academy-guidance/biotin-interference-in-laboratory-tests',
}
const thyroid = {
  title: 'NICE NG145 · Tests when thyroid dysfunction is suspected, recommendations 1.2.8–1.2.9',
  url: 'https://www.nice.org.uk/guidance/ng145/chapter/Recommendations#tests-when-thyroid-dysfunction-is-suspected',
}
const reporting = {
  title: '42 CFR § 493.1291 · Test reports, paragraphs (g) and (k)',
  url: 'https://www.ecfr.gov/current/title-42/section-493.1291',
}

export const questions: Question[] = [
  {
    id: 'found_1', module: 'foundations',
    question: 'The name on a routine serum tube differs from the name on its request. Which action preserves the link between specimen and patient?',
    options: [
      { text: 'Use the request name if the collection times match', feedback: 'Different patients can have specimens collected at the same time.' },
      { text: 'Hold testing and resolve the discrepancy under the specimen-identification policy' },
      { text: 'Use the tube name and attach a comment to the report', feedback: 'A comment leaves the recipient unsure whose result they are using.' },
    ],
    correctIndex: 1,
    rationale: 'The laboratory must be able to identify the specimen throughout collection, testing and reporting. If identity cannot be established under policy, request a properly identified specimen.',
    source: { title: '42 CFR § 493.1232 · Specimen identification and integrity', url: 'https://www.ecfr.gov/current/title-42/section-493.1232' },
  },
  {
    id: 'found_2', module: 'foundations',
    question: 'Potassium is 6.4 mmol/L and the hemolysis index exceeds this method’s validated limit for reporting potassium. What should the laboratory do?',
    options: [
      { text: 'Withhold the unreliable value, promptly notify the clinical team and request recollection' },
      { text: 'Subtract a standard hemolysis correction from 6.4 mmol/L', feedback: 'The amount of potassium released varies. A fixed correction can conceal true hyperkalemia.' },
      { text: 'Release 6.4 mmol/L as confirmed hyperkalemia', feedback: 'Cell rupture can increase measured potassium. The value exceeds the method’s interference limit.' },
    ],
    correctIndex: 0,
    rationale: 'Hemolysis can raise potassium in the tube, and true hyperkalemia may coexist. Communicate the uncertainty promptly so the team can assess urgency while obtaining a reliable measurement.',
    source: hemolysis,
  },
  {
    id: 'inst_1', module: 'instrumentation',
    question: 'Simultaneous specimens from a patient with severe lipemia give a sodium of 126 mmol/L by indirect ion-selective electrode (ISE) and 138 mmol/L by direct ISE. Which feature explains the discrepancy?',
    options: [
      { text: 'The dilution step in the indirect ISE method' },
      { text: 'Both methods measure only sodium bound to lipoproteins', feedback: 'Ion-selective electrodes respond to sodium ions in the sample water.' },
      { text: 'Lipids create an osmotic water shift that lowers sodium on both methods', feedback: 'A true water shift would also affect sodium measured by direct ISE.' },
    ],
    correctIndex: 0,
    rationale: 'Indirect ISE dilutes a fixed sample volume and assumes a usual water fraction. Excess lipid reduces that fraction. Direct ISE measures the undiluted sample and avoids this displacement artifact.',
    source: sodium,
  },
  {
    id: 'inst_2', module: 'instrumentation',
    question: 'A sandwich immunoassay uses streptavidin to capture a biotin-labeled antibody complex. Excess free biotin prevents capture. Which result is expected?',
    options: [
      { text: 'Falsely high, as in a susceptible competitive assay', feedback: 'In this sandwich format, less captured complex produces less signal.' },
      { text: 'Falsely low, because less signal reaches the detector' },
      { text: 'Unchanged, because biotin is not the measured analyte', feedback: 'Biotin can disrupt the capture reaction even when the instrument measures another analyte.' },
    ],
    correctIndex: 1,
    rationale: 'In a susceptible sandwich assay the signal increases with analyte concentration. Excess circulating biotin competes for streptavidin binding sites, reducing the signal.',
    source: biotin,
  },
  {
    id: 'qual_1', module: 'quality',
    question: 'A lab applies the 4₁s control rule independently across runs. One control level gives +1.2, +1.5, +1.3 and +1.6 standard deviations from its mean in four successive runs. Which pattern is present?',
    options: [
      { text: 'An R₄s violation', feedback: 'R₄s concerns a within-run spread across opposite two-standard-deviation limits.' },
      { text: 'A 1₃s violation', feedback: 'No individual result exceeds three standard deviations.' },
      { text: 'A 4₁s violation suggesting a systematic shift' },
    ],
    correctIndex: 2,
    rationale: 'All four values exceed the same +1 SD limit. Follow the laboratory’s QC response and investigate a possible shift before releasing affected results.',
    source: { title: 'Westgard QC · Multirules and the modern 4₁s rule', url: 'https://www.westgard.com/westgard-rules.html' },
  },
  {
    id: 'qual_2', module: 'quality',
    question: 'A reference material has an assigned concentration of 100 mg/dL. Four repeats in one run give 110, 110, 111 and 110 mg/dL. What do these data show?',
    options: [
      { text: 'Good agreement with the assigned value', feedback: 'The average is about 10 mg/dL above the assigned value.' },
      { text: 'A tight within-run spread with an apparent positive bias' },
      { text: 'Poor within-run precision', feedback: 'The four replicate results span only 1 mg/dL.' },
    ],
    correctIndex: 1,
    rationale: 'Precision describes the agreement between replicates under specified conditions. Compare their mean with the reference value to estimate bias. This small set does not establish long-term method performance.',
    source: { title: 'JCGM International Vocabulary of Metrology · Measurement precision', url: 'https://jcgm.bipm.org/vim/en/2.15.html' },
  },
  {
    id: 'chem_1', module: 'chem-panels',
    question: 'Direct ISE sodium is 130 mmol/L, glucose is 900 mg/dL and effective osmolality is approximately 310 mOsm/kg. What explains the low sodium?',
    options: [
      { text: 'Pseudohyponatremia from the dilution step', feedback: 'Direct ISE uses an undiluted specimen.' },
      { text: 'Hypertonic hyponatremia from glucose drawing water into the extracellular space' },
      { text: 'Hypotonic hyponatremia from excess free water alone', feedback: 'The calculated effective osmolality is elevated.' },
    ],
    correctIndex: 1,
    rationale: 'Effective osmolality is approximately 2 × sodium + glucose/18 with these units. Here, 260 + 50 = 310 mOsm/kg. Extracellular glucose draws water out of cells and lowers measured sodium.',
    source: sodium,
  },
  {
    id: 'chem_2', module: 'chem-panels',
    question: 'An adult has a first estimated glomerular filtration rate (eGFR) of 55 mL/min/1.73 m². No prior kidney measurements are available. What establishes whether the reduction is chronic?',
    options: [
      { text: 'The single eGFR is sufficient to diagnose chronic kidney disease', feedback: 'A single reduced eGFR can reflect an acute or chronic change.' },
      { text: 'A normal urine albumin-to-creatinine ratio excludes chronic disease', feedback: 'Persistent reduction in eGFR can meet CKD criteria even without albuminuria.' },
      { text: 'Look for evidence of at least three months of abnormality and assess for acute causes now' },
    ],
    correctIndex: 2,
    rationale: 'KDIGO requires evidence of chronicity. Prior results, history, imaging or repeat testing can establish duration. Assess possible acute kidney injury on the timeline the presentation requires.',
    source: { title: 'KDIGO 2024 CKD guideline · Practice points 1.1.3.1–1.1.3.2', url: 'https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf' },
  },
  {
    id: 'endo_1', module: 'endocrine',
    question: 'TSH is low and free T4 is high on biotin-sensitive assays. Symptoms do not fit, and the patient takes high-dose biotin. Which laboratory step tests for interference?',
    options: [
      { text: 'Accept the results because two thyroid tests agree', feedback: 'Biotin can bias both assays in directions that mimic hyperthyroidism.' },
      { text: 'Repeat the same specimen on the same analyzer', feedback: 'The specimen still contains biotin and the analyzer uses the same assay design.' },
      { text: 'Retest with a suitable method that does not use the susceptible biotin capture step' },
    ],
    correctIndex: 2,
    rationale: 'Excess biotin can falsely lower sandwich TSH and raise competitive free T4 results on susceptible platforms. If recollection is needed, the interval depends on dose, assay sensitivity and clearance.',
    source: biotin,
  },
  {
    id: 'endo_2', module: 'endocrine',
    question: 'A hospitalized patient with albumin 2.2 g/dL has low total calcium. The team needs to know whether the physiologically active calcium is low. Which measurement answers that question?',
    options: [
      { text: 'Direct ionized calcium on a properly collected specimen' },
      { text: 'Total calcium divided by albumin', feedback: 'A ratio cannot directly measure ionized calcium.' },
      { text: 'Repeat albumin and apply the same correction twice', feedback: 'Repeating albumin does not measure the active calcium fraction.' },
    ],
    correctIndex: 0,
    rationale: 'Total calcium includes a protein-bound fraction. Common albumin corrections misclassified calcium status in a large paired-measurement study, especially in hypoalbuminemia.',
    source: { title: 'Desgagnés et al. · Use of albumin-adjusted calcium measurements in clinical practice (2025)', url: 'https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2829419' },
  },
  {
    id: 'spec_1', module: 'special-chem',
    question: 'A first high-sensitivity cardiac troponin is 48 ng/L. The assay’s applicable sex-specific 99th percentile is 16 ng/L. What does this result establish?',
    options: [
      { text: 'A primary myocardial infarction', feedback: 'The isolated value gives no evidence of acute coronary pathology or ischemia.' },
      { text: 'Chronic injury because only one sample is elevated', feedback: 'A single measurement gives no time course.' },
      { text: 'Myocardial injury, with its timing and cause still to be determined' },
    ],
    correctIndex: 2,
    rationale: 'The value exceeds the applicable upper reference limit. Assess serial change and evidence of ischemia, including symptoms, ECG and imaging, to distinguish acute injury from infarction.',
    source: { title: 'Joint ESC/ACC/AHA/WHF Task Force · Fifth Universal Definition of Myocardial Infarction (2026)', url: 'https://www.ahajournals.org/doi/10.1161/CIR.0000000000001477' },
  },
  {
    id: 'spec_2', module: 'special-chem',
    question: 'Serum protein electrophoresis shows a narrow band in the gamma region. Which test characterizes its immunoglobulin heavy and light chain type?',
    options: [
      { text: 'Serum immunofixation electrophoresis' },
      { text: 'Total serum protein', feedback: 'Total protein gives an overall concentration without identifying individual immunoglobulins.' },
      { text: 'Serum free light chain ratio alone', feedback: 'The ratio assesses free light chain balance. It cannot identify the heavy chain class.' },
    ],
    correctIndex: 0,
    rationale: 'Electrophoresis can quantify an M protein. Immunofixation confirms and types it. The band and its size alone cannot distinguish myeloma from other monoclonal gammopathies.',
    source: { title: 'ARUP Consult · Plasma cell dyscrasias, laboratory testing', url: 'https://arupconsult.com/content/plasma-cell-dyscrasias' },
  },
  {
    id: 'tox_1', module: 'toxicology',
    question: 'A drug concentration ordered as a trough was collected one hour after the dose. The reference target assumes a predose sample. What should the laboratory communicate?',
    options: [
      { text: 'The value is a trough if the order says so', feedback: 'The draw time determines whether a value represents a trough.' },
      { text: 'Document the timing and arrange a predose sample if a trough is still needed' },
      { text: 'A result above the trough range confirms toxicity', feedback: 'A postdose concentration may exceed a trough target even with expected exposure.' },
    ],
    correctIndex: 1,
    rationale: 'Interpret concentrations against the sampling time used to define the target. For a trough, collect just before the next scheduled dose and record both dose and draw times.',
    source: { title: 'ARUP Consult · Therapeutic drug monitoring, timing of collection', url: 'https://arupconsult.com/content/therapeutic-drug-monitoring' },
  },
  {
    id: 'tox_2', module: 'toxicology',
    question: 'An unexpected urine amphetamine immunoassay result would change a patient’s care. Which follow-up best establishes the identity of the analyte?',
    options: [
      { text: 'Infer the dose taken from the screening signal', feedback: 'A urine screening signal cannot establish a dose or reliably identify the compound.' },
      { text: 'Confirm with a definitive mass spectrometry assay covering the suspected analyte' },
      { text: 'Repeat the same immunoassay in duplicate', feedback: 'Repeating a cross-reacting assay can reproduce the same presumptive positive.' },
    ],
    correctIndex: 1,
    rationale: 'Immunoassay screens can cross-react. A targeted definitive test can identify compounds included in its panel. Interpret results with the medication list and clinical findings.',
    source: { title: 'ARUP Consult · Drug testing, presumptive and definitive methods', url: 'https://arupconsult.com/content/drug-testing' },
  },
  {
    id: 'err_1', module: 'errors',
    question: 'A specimen is hemolyzed. The analyzer flags potassium above its reporting limit for hemolysis, but another analyte is within its own validated interference limit. Which policy fits these findings?',
    options: [
      { text: 'Apply each analyte’s validated interference limit and reporting procedure' },
      { text: 'Apply the potassium limit to all analytes', feedback: 'The magnitude and direction of interference depend on the analyte and method.' },
      { text: 'Report all values once the analyzer completes the run', feedback: 'Producing a number does not show that the result satisfies interference limits.' },
    ],
    correctIndex: 0,
    rationale: 'The hemolysis index estimates free hemoglobin. Its impact on reporting depends on the assay and the size of the bias. Communicate any suppressed results and recollection needs.',
    source: hemolysis,
  },
  {
    id: 'err_2', module: 'errors',
    question: 'After a chemistry report is released, the laboratory discovers that an interface assigned the result to the wrong unit of measure. Which action addresses the reporting error?',
    options: [
      { text: 'Change the interface mapping for future reports only', feedback: 'Recipients may still act on the incorrect report.' },
      { text: 'Promptly notify affected users, issue a corrected report and retain both versions' },
      { text: 'Overwrite the original result without notifying the recipient', feedback: 'Overwriting removes the audit trail and may leave the recipient unaware of the change.' },
    ],
    correctIndex: 1,
    rationale: 'Under U.S. CLIA reporting requirements, detected reporting errors require prompt notification, a corrected report and retention of the original and corrected reports. Check which other reports the mapping affected.',
    source: reporting,
  },
  {
    id: 'auto_1', module: 'automation',
    question: 'A validated autoverification rule releases sodium results from 130 through 150 mmol/L, inclusive, when all other checks pass. Which set best tests both boundaries?',
    options: [
      { text: 'Only 140 mmol/L', feedback: 'A midrange result cannot reveal an incorrect comparison at either boundary.' },
      { text: 'Only 129 and 151 mmol/L', feedback: 'These test the hold condition, but would miss a rule that also holds 130 or 150.' },
      { text: '129, 130, 150 and 151 mmol/L' },
    ],
    correctIndex: 2,
    rationale: 'For this simulated integer-valued rule, 129 and 151 should be held while 130 and 150 should release. Validation also needs to challenge the other rules and their interactions.',
    source: { title: 'CLSI AUTO15 · Design and validation of laboratory autoverification', url: 'https://clsi.org/shop/standards/auto15/' },
  },
  {
    id: 'auto_2', module: 'automation',
    question: 'An adult has suspected primary thyroid dysfunction. The laboratory’s reflex protocol follows NICE NG145. TSH is above the reference interval. Which action illustrates reflex testing?',
    options: [
      { text: 'Repeat TSH on every specimen', feedback: 'Unconditional repeat analysis does not select a follow-up test based on the initial result.' },
      { text: 'Automatically release TSH after checking the analyzer flags', feedback: 'Checking release rules is autoverification.' },
      { text: 'Measure free T4 on the same specimen under the predefined rule' },
    ],
    correctIndex: 2,
    rationale: 'An initial result can trigger a prespecified follow-up measurement. In this adult pathway, a raised TSH triggers free T4. Suspected pituitary disease calls for a different initial test selection.',
    source: thyroid,
  },
  {
    id: 'cons_1', module: 'consults',
    question: 'A clinician suspects nutritional vitamin D deficiency in a patient with malabsorption. Which serum marker best addresses that question?',
    options: [
      { text: '1,25-dihydroxyvitamin D', feedback: 'The active hormone is tightly regulated and may remain normal despite depleted stores.' },
      { text: '25-hydroxyvitamin D' },
      { text: 'Calcium alone', feedback: 'Calcium is regulated by multiple hormones and does not directly measure vitamin D status.' },
    ],
    correctIndex: 1,
    rationale: 'Serum 25-hydroxyvitamin D reflects vitamin D from cutaneous production, food and supplements. Specify the intended analyte when discussing a “vitamin D level.”',
    source: { title: 'NIH Office of Dietary Supplements · Assessing vitamin D status', url: 'https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/' },
  },
  {
    id: 'cons_2', module: 'consults',
    question: 'A patient with a pituitary mass has symptoms of hypothyroidism. The clinician requests only TSH. Which testing strategy addresses possible central hypothyroidism?',
    options: [
      { text: 'Measure free T4 only if TSH exceeds its upper reference limit', feedback: 'A TSH-only trigger can miss central hypothyroidism when TSH is inappropriately normal.' },
      { text: 'Measure thyroid peroxidase antibodies alone', feedback: 'Autoantibodies do not establish whether pituitary stimulation and thyroid hormone levels are adequate.' },
      { text: 'Measure both TSH and free T4 at the outset' },
    ],
    correctIndex: 2,
    rationale: 'Pituitary disease changes how TSH should be interpreted. Measuring free T4 alongside TSH can reveal a low free T4 with an inappropriately normal or low TSH.',
    source: thyroid,
  },
]
