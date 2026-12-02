export interface CaseDecision {
  update?: string
  question: string
  choices: { label: string; feedback: string }[]
  correct: number
}

export interface ClinicalCase {
  id: string
  title: string
  topic: string
  lesson: string
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced'
  presentation: string
  findings: [measurement: string, result: string, context: string][]
  decisions: [CaseDecision, CaseDecision]
  sources: { title: string; url: string }[]
}

const hemolysisGuidance = {
  title: 'EFLM Working Group for the Preanalytical Phase · Managing hemolyzed samples',
  url: 'https://www.eflm.eu/upload/docs/2.%20CCLM%202018%20WG-PRE.pdf',
}

export const cases: ClinicalCase[] = [
  {
    id: 'potassium',
    title: 'An unexpected potassium result',
    topic: 'Specimen integrity',
    lesson: '/errors',
    difficulty: 'Beginner',
    presentation: 'The emergency department calls about an adult with a difficult blood draw. The patient feels well and the initial ECG shows no changes typical of hyperkalemia.',
    findings: [
      ['Plasma potassium', '6.8 mmol/L', 'Local critical limit ≥6.5 mmol/L'],
      ['Hemolysis index', 'Flagged', 'Above the potassium reporting limit for this assay'],
      ['Potassium controls', 'In range', 'Both control levels'],
    ],
    decisions: [
      {
        question: 'What can you conclude from the available result?',
        choices: [
          { label: 'The ECG excludes severe hyperkalemia.', feedback: 'A patient with severe hyperkalemia can have a normal ECG.' },
          { label: 'Hemolysis may have raised the result. The true potassium is uncertain.', feedback: 'Potassium released from red cells can raise the measured concentration. The flag leaves true hyperkalemia possible, even with a normal ECG.' },
          { label: 'Passing controls confirm the potassium concentration in this patient.', feedback: 'Control material checks the analytical run. It cannot detect damage during collection of a patient specimen.' },
        ],
        correct: 1,
      },
      {
        update: 'The team asks for a number while it assesses the patient. The laboratory has no validated correction for this degree of hemolysis.',
        question: 'What is the most useful laboratory response?',
        choices: [
          { label: 'Communicate the uncertainty immediately and arrange an urgent fresh draw under the critical-result protocol.', feedback: 'Explain the interference to the team and request a promptly processed, carefully collected sample. The team can assess clinical urgency while awaiting a reliable result.' },
          { label: 'Subtract a standard amount based on the hemolysis index.', feedback: 'The potassium bias varies between specimens. A fixed correction can hide a clinically important elevation.' },
          { label: 'Suppress the value and leave the team to discover the flag on its next chart review.', feedback: 'Silent suppression could delay evaluation of a critical potassium. Contact the team and arrange recollection.' },
        ],
        correct: 0,
      },
    ],
    sources: [hemolysisGuidance, {
      title: 'UK Kidney Association · Hospital assessment of hyperkalemia and ECG findings',
      url: 'https://guidelines.ukkidney.org/hyperkalaemia/11-1-ii-hyperkalaemia-in-hospital/11-1-2-ii-hyperkalaemia-in-hospital-14-1-14-2/',
    }],
  },
  {
    id: 'sodium',
    title: 'Low sodium with marked hyperglycemia',
    topic: 'Tonicity',
    lesson: '/chem-panels',
    difficulty: 'Intermediate',
    presentation: 'An adult with diabetes presents with thirst, polyuria and dehydration. A direct ion-selective electrode confirms the low sodium.',
    findings: [
      ['Sodium', '128 mmol/L', 'Local interval 135–145 mmol/L'],
      ['Glucose', '810 mg/dL', '45 mmol/L'],
      ['Blood urea nitrogen', '28 mg/dL', 'Urea ≈10 mmol/L'],
      ['Measured osmolality', '312 mOsm/kg', 'Local interval 275–295 mOsm/kg'],
    ],
    decisions: [
      {
        question: 'Which estimate describes the effective osmolality (tonicity)?',
        choices: [
          { label: '256 mOsm/kg', feedback: 'Twice the sodium accounts for sodium and its accompanying anions. The high extracellular glucose also contributes to tonicity.' },
          { label: '311 mOsm/kg', feedback: 'Adding urea gives the calculated total osmolality. Urea equilibrates across cell membranes and is omitted from the usual estimate of tonicity.' },
          { label: '301 mOsm/kg', feedback: 'Use 2 × measured sodium + glucose in mmol/L. Here, 2 × 128 + 45 = 301 mOsm/kg. Extracellular glucose draws water out of cells, lowering the measured sodium.' },
        ],
        correct: 2,
      },
      {
        update: 'Effective osmolality is 301 mOsm/kg. The team asks whether these results alone establish hyperosmolar hyperglycemic state (HHS).',
        question: 'Which additional results matter most for classification?',
        choices: [
          { label: 'Serum triglycerides and total protein', feedback: 'These help investigate pseudohyponatremia with indirect methods. Here the direct measurement confirms the sodium, and the glucose accounts for the hypertonicity.' },
          { label: 'Blood beta-hydroxybutyrate, venous pH and bicarbonate', feedback: 'The glucose and effective osmolality meet the 2024 adult HHS thresholds. Assess ketonemia and acidosis to distinguish HHS from diabetic ketoacidosis or a mixed presentation.' },
          { label: 'A sodium concentration corrected for hyperglycemia', feedback: 'Corrected sodium estimates the water-shift effect. It cannot reveal ketonemia or acidosis, both of which are needed to classify this crisis.' },
        ],
        correct: 1,
      },
    ],
    sources: [{
      title: 'ADA, EASD, JBDS, AACE and DTS · Hyperglycemic Crises in Adults With Diabetes (2024 consensus, Figure 2)',
      url: 'https://diabetesjournals.org/care/article/47/8/1257/156808/Hyperglycemic-Crises-in-Adults-With-Diabetes-A',
    }],
  },
  {
    id: 'ast',
    title: 'An isolated AST elevation',
    topic: 'Enzymes and hemolysis',
    lesson: '/chem-panels',
    difficulty: 'Beginner',
    presentation: 'An outpatient has an unexpected rise in aspartate aminotransferase (AST). The specimen arrived visibly hemolyzed. The laboratory uses test-specific interference limits.',
    findings: [
      ['AST', '162 U/L', 'Local upper limit 40 U/L'],
      ['ALT', '30 U/L', 'Local upper limit 45 U/L'],
      ['Hemolysis index', 'High', 'Exceeds the local AST reporting limit'],
    ],
    decisions: [
      {
        question: 'How should the laboratory handle the AST?',
        choices: [
          { label: 'Withhold the affected result under the local policy and request a fresh specimen.', feedback: 'Red cells contain AST. Hemolysis can raise its measured activity above the assay’s acceptable bias. Evaluate the remaining tests against their own limits.' },
          { label: 'Attribute the rise to liver injury because AST is liver-specific.', feedback: 'AST also occurs in skeletal muscle and other tissues. Red cell injury during collection can increase serum AST.' },
          { label: 'Report AST because ALT is within its interval.', feedback: 'A normal ALT cannot establish that the AST assay tolerated this specimen’s hemolysis.' },
        ],
        correct: 0,
      },
      {
        update: 'AST on a fresh, nonhemolyzed specimen is 148 U/L. ALT remains within the local interval. The patient reports intense exercise and muscle soreness.',
        question: 'Which next step addresses the new evidence?',
        choices: [
          { label: 'Close the investigation as a collection artifact.', feedback: 'The new sample meets the specimen-quality criteria and still shows increased AST. The initial hemolysis cannot explain both results.' },
          { label: 'Diagnose a specific liver disease from the AST-to-ALT ratio.', feedback: 'This ratio alone cannot localize the source of AST. The muscle history deserves evaluation.' },
          { label: 'Discuss a muscle source and consider a creatine kinase measurement.', feedback: 'Skeletal muscle contains AST. The exercise history and persistent elevation make creatine kinase a useful next test alongside the clinical assessment.' },
        ],
        correct: 2,
      },
    ],
    sources: [hemolysisGuidance, {
      title: 'Mayo Clinic Laboratories · Aspartate aminotransferase, serum',
      url: 'https://www.mayocliniclabs.com/test-catalog/overview/8360',
    }, {
      title: 'Pettersson et al. · Changes in aminotransferases and creatine kinase after weightlifting',
      url: 'https://doi.org/10.1111/j.1365-2125.2007.03001.x',
    }],
  },
  {
    id: 'thyroid',
    title: 'Thyroid results that do not fit the history',
    topic: 'Immunoassay interference',
    lesson: '/endocrine',
    difficulty: 'Intermediate',
    presentation: 'An adult being evaluated for fatigue took a 10 mg biotin supplement two hours before the draw. The laboratory confirms that its TSH sandwich assay and free T4 competitive assay both use biotin–streptavidin capture and are susceptible to interference.',
    findings: [
      ['TSH', '0.08 mIU/L', 'Local interval 0.4–4.0 mIU/L'],
      ['Free T4', '2.8 ng/dL', 'Local interval 0.8–1.8 ng/dL'],
    ],
    decisions: [
      {
        question: 'What direction of bias could excess biotin produce in these two assays?',
        choices: [
          { label: 'High TSH and low free T4', feedback: 'Excess biotin reduces binding to the capture surface. With these designs, the sandwich assay reads lower and the competitive assay reads higher.' },
          { label: 'Low TSH and high free T4', feedback: 'Reduced capture lowers signal in both designs. Lower signal corresponds to less analyte in this sandwich TSH assay and more analyte in the competitive free T4 assay.' },
          { label: 'Both TSH and free T4 read low', feedback: 'The readout of a competitive assay runs in the opposite direction from that of a sandwich assay.' },
        ],
        correct: 1,
      },
      {
        update: 'The clinician would like clarification today. Enough serum remains, and the laboratory has access to methods unaffected by biotin.',
        question: 'Which check would distinguish interference most directly?',
        choices: [
          { label: 'Measure both analytes on the unaffected methods and compare the interpretations.', feedback: 'A comparison using an unaffected design can resolve the discrepancy without waiting for clearance. If recollection is needed, the timing depends on the dose, assay and patient factors such as renal function.' },
          { label: 'Repeat the original assays on the same instrument and average them.', feedback: 'Repeated measurements can reproduce the same bias while appearing precise.' },
          { label: 'Rerun the routine controls and release the original values if the controls pass.', feedback: 'Routine controls do not reproduce the patient’s circulating biotin concentration.' },
        ],
        correct: 0,
      },
    ],
    sources: [{
      title: 'AACC Academy · Guidance Document on Biotin Interference in Laboratory Tests',
      url: 'https://myadlm.org/science-and-research/academy-guidance/biotin-interference-in-laboratory-tests',
    }],
  },
  {
    id: 'qc',
    title: 'Ten controls above the mean',
    topic: 'Quality control',
    lesson: '/quality',
    difficulty: 'Advanced',
    presentation: 'A laboratory applies the 10x rule independently in its validated sodium QC plan. One control level gives the following deviations from its established mean in ten consecutive runs.',
    findings: [
      ['Runs 1–5', '+0.8, +1.1, +0.5, +1.2, +0.7', 'Standard deviations from the mean'],
      ['Runs 6–10', '+1.3, +0.9, +1.1, +0.6, +1.0', 'Standard deviations from the mean'],
    ],
    decisions: [
      {
        question: 'Which pattern do these results show?',
        choices: [
          { label: 'A progressive upward trend', feedback: 'The results rise and fall. A trend would require directional movement over successive measurements.' },
          { label: 'A single result outside three standard deviations', feedback: 'The largest deviation is +1.3 SD. The alert depends on the sequence of results.' },
          { label: 'A same-side sequence consistent with a positive shift', feedback: 'All ten observations fall above the control mean, meeting this laboratory’s 10x rule. The pattern suggests systematic error and cannot identify the cause on its own.' },
        ],
        correct: 2,
      },
      {
        update: 'The reagent lot changed before the first high point. The laboratory’s procedure treats this 10x signal as rejection.',
        question: 'What should happen before routine patient reporting resumes?',
        choices: [
          { label: 'Reset the control mean to the ten new observations.', feedback: 'Moving the target before investigating could conceal assay bias introduced with the new lot.' },
          { label: 'Hold affected reports, investigate the lot change, verify acceptable QC and assess affected patient results.', feedback: 'The timing makes the lot a lead. Check calibration, control material and lot verification. Evaluate patient results since the last acceptable run and correct affected reports when indicated.' },
          { label: 'Repeat the control until a result falls below the mean.', feedback: 'A single acceptable repeat can occur by chance while a source of systematic bias persists.' },
        ],
        correct: 1,
      },
    ],
    sources: [{
      title: 'Westgard QC · Multirule quality control and the 10x rule',
      url: 'https://www.westgard.com/westgard-rules.html',
    }, {
      title: '42 CFR § 493.1282 · Corrective actions',
      url: 'https://www.ecfr.gov/current/title-42/chapter-IV/subchapter-G/part-493/subpart-K/subject-group-ECFRc96daead380f6ed/section-493.1282',
    }],
  },
  {
    id: 'digoxin',
    title: 'A digoxin level drawn after breakfast',
    topic: 'Therapeutic drug monitoring',
    lesson: '/toxicology',
    difficulty: 'Intermediate',
    presentation: 'A patient taking daily oral digoxin has a concentration checked after a decline in renal function. The patient took the morning dose at 08:00 and blood was drawn at 09:00.',
    findings: [
      ['Serum digoxin', '3.8 ng/mL', 'Sample collected 1 hour after the dose'],
      ['Potassium', '4.2 mmol/L', 'Local interval 3.5–5.0 mmol/L'],
    ],
    decisions: [
      {
        question: 'Which detail most limits comparison with a post-distribution target?',
        choices: [
          { label: 'The short interval since the oral dose', feedback: 'Digoxin is still distributing from blood to tissues. A high early concentration can be analytically accurate yet unsuitable for comparison with a post-distribution target.' },
          { label: 'The potassium is within the reference interval.', feedback: 'Potassium informs toxicity risk but cannot make a one-hour level suitable for monitoring.' },
          { label: 'The level was reported in ng/mL.', feedback: 'ng/mL is a conventional unit for serum digoxin. The sampling time limits interpretation here.' },
        ],
        correct: 0,
      },
      {
        update: 'The patient feels well, and the treating team is reviewing renal function and the medication list. It asks how to obtain an interpretable concentration.',
        question: 'What sampling advice should the laboratory give?',
        choices: [
          { label: 'Rerun the original specimen after it has stood for six hours.', feedback: 'Distribution takes place in the patient. Storing serum cannot turn an early draw into a post-distribution sample.' },
          { label: 'Use the one-hour result alone to diagnose toxicity.', feedback: 'Drug concentration, symptoms, ECG, renal function and electrolytes all inform the assessment. Symptoms concerning for toxicity warrant prompt evaluation regardless of timing.' },
          { label: 'Document the dose time and obtain a fresh sample at least six hours after the last dose.', feedback: 'NHS Specialist Pharmacy Service advises at least 6 hours, ideally 8–12 hours, after a dose. Interpret the new concentration with the indication, clinical findings and renal function.' },
        ],
        correct: 2,
      },
    ],
    sources: [{
      title: 'NHS Specialist Pharmacy Service · Digoxin monitoring',
      url: 'https://sps.nhs.uk/monitorings/digoxin-monitoring/',
    }],
  },
  {
    id: 'delta',
    title: 'A hemoglobin delta alert',
    topic: 'Result verification',
    lesson: '/automation',
    difficulty: 'Advanced',
    presentation: 'A new blood count triggers a delta check against a result from 12 hours earlier. The clinician asks why the report is pending.',
    findings: [
      ['Hemoglobin, prior', '8.1 g/dL', 'Yesterday, 21:00'],
      ['Hemoglobin, current', '14.2 g/dL', 'Today, 09:00'],
      ['Analyzer controls', 'In range', 'No instrument flag on the current tube'],
    ],
    decisions: [
      {
        question: 'What did the delta check establish?',
        choices: [
          { label: 'The current specimen came from a different patient.', feedback: 'An identity problem is one possibility. A clinical change, transfusion, specimen collection problem or analytical issue can also produce a large delta.' },
          { label: 'The change exceeds the local review limit and requires investigation.', feedback: 'A delta check compares serial results attributed to one patient. Verify identity, specimen collection, treatments and analytical flags before releasing an unexplained change.' },
          { label: 'The current result is correct because the controls passed.', feedback: 'Quality control supports analytical performance but cannot establish specimen identity.' },
        ],
        correct: 1,
      },
      {
        update: 'The ward reports no intervening transfusion. The collector cannot verify that the tube was labeled at the bedside. A rerun of that same tube reproduces 14.2 g/dL.',
        question: 'How should the laboratory resolve the remaining uncertainty?',
        choices: [
          { label: 'Release the result because the rerun agrees.', feedback: 'Agreement on a rerun checks repeatability. Both results still come from a tube of uncertain identity.' },
          { label: 'Relabel the tube using the patient whose prior result is closest.', feedback: 'A numerical match cannot identify the source of a specimen.' },
          { label: 'Keep the disputed result on hold and obtain a freshly collected, positively identified specimen.', feedback: 'Explain the delay to the team, follow the specimen-identification procedure and document the investigation. Review any other results linked to the disputed collection.' },
        ],
        correct: 2,
      },
    ],
    sources: [{
      title: 'CLSI EP33 · Use of Delta Checks in the Medical Laboratory',
      url: 'https://clsi.org/shop/standards/ep33/',
    }, {
      title: 'ARUP Laboratories · The Delta Check in Action',
      url: 'https://arup.utah.edu/sites/default/files/Edu_Media/pdfs/deltaChecks_lecture-slides.pdf',
    }],
  },
]
