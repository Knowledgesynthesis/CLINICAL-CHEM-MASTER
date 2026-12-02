import { Pill } from 'lucide-react'
import { ClinicalLesson } from '@/components/ClinicalLesson'
import { clinicalSources as evidence } from '@/data/clinicalSources'

const sections = [
  {
    title: "High-sensitivity cardiac troponin",
    points: [
      {
        finding: "First result",
        interpretation: "Compare cardiac troponin I or T with the assay’s sex-specific 99th percentile upper reference limit. A value above this limit indicates myocardial injury. Some patients with kidney disease or heart failure have persistent elevations.",
      },
      {
        finding: "Repeat on the same assay",
        interpretation: "Use the local validated chest-pain pathway, including its sampling interval and change criteria. A significant rise or fall with at least one value above the upper reference limit supports acute injury. The decision limits for one assay cannot be applied to another.",
      },
      {
        finding: "When injury is an infarction",
        interpretation: "For a patient assessed with serial biomarkers, myocardial infarction requires acute injury plus clinical evidence of ischemia, such as ischemic symptoms, new ischemic ECG changes or compatible imaging. Sepsis can cause acute injury without infarction.",
      },
    ],
    sources: [evidence.mi, evidence.acs],
  },
  {
    title: "Natriuretic peptides",
    points: [
      {
        finding: "An adult with unexplained breathlessness",
        interpretation: "BNP and NT-proBNP can help prioritize cardiac assessment and echocardiography. Apply the decision limits for the particular peptide and setting. Acute and chronic heart failure pathways use different thresholds.",
      },
      {
        finding: "An unexpected NT-proBNP",
        interpretation: "Kidney dysfunction can raise concentrations and obesity can lower them. An elevated result has several possible causes. The peptide concentration cannot classify heart failure by ejection fraction.",
      },
    ],
    sources: [evidence.heartfailure],
  },
  {
    title: "Circulating tumor markers",
    points: [
      {
        finding: "Start with the clinical question",
        interpretation: "Most circulating tumor markers have insufficient sensitivity or specificity for broad screening in asymptomatic people. For example, CA-125 may support monitoring in ovarian cancer and CEA in colorectal cancer. Benign disease can also raise these markers.",
      },
      {
        finding: "Interpret a trend",
        interpretation: "CA 19-9 can help monitor pancreatic cancer, AFP can help evaluate selected liver and germ-cell tumors, and PSA can contribute to prostate cancer assessment and monitoring. Interpret each in its disease-specific pathway. A solitary elevation cannot establish malignancy.",
      },
    ],
    sources: [evidence.nci, evidence.markers],
  },
  {
    title: "Monoclonal proteins",
    points: [
      {
        finding: "Find a monoclonal protein",
        interpretation: "For suspected monoclonal gammopathy, start with serum protein electrophoresis (SPEP) and serum free light chains. A narrow band may represent one clone. Normal SPEP alone can miss light-chain disease.",
      },
      {
        finding: "Identify what produced the band",
        interpretation: "Follow a suspicious band or abnormal free light-chain ratio with serum immunofixation or an equivalent method. Immunofixation types the protein. The presence of a monoclonal protein by itself cannot distinguish myeloma from a monoclonal gammopathy of undetermined significance.",
      },
      {
        finding: "When AL amyloidosis is suspected",
        interpretation: "Include serum and urine immunofixation with SPEP and serum free light chains at initial assessment. Even a small clone may produce clinically important light chains.",
      },
    ],
    sources: [evidence.bands],
  },
  {
    title: "Inflammation, perfusion and ammonia",
    points: [
      {
        finding: "Lactate and CRP",
        interpretation: "Measure lactate in suspected sepsis and interpret an elevation with perfusion, illness severity and the trend. CRP rises with inflammation of many causes and cannot identify the pathogen or infection site.",
      },
      {
        finding: "Procalcitonin",
        interpretation: "The 2026 Surviving Sepsis Campaign favors clinical evaluation to decide when to start antimicrobials. With adequate source control and uncertainty about duration, procalcitonin plus clinical assessment can inform discontinuation.",
      },
      {
        finding: "Ammonia in cirrhosis",
        interpretation: "Hepatic encephalopathy is a clinical diagnosis. A raised ammonia alone cannot establish it or grade its severity. A normal value prompts reassessment. Verify specimen handling against the local method because collection and processing can change the result.",
      },
    ],
    sources: [evidence.sepsis, evidence.hcrp, evidence.ammonia],
  },
]

const checks = [
  {
    prompt: "A patient with sepsis has a significant rise in hs-cTn above the sex-specific 99th percentile. There is no ischemic evidence so far. What can the results establish?",
    choices: [
      {
        text: "Acute myocardial injury",
        feedback: "The serial pattern supports acute injury. Investigate its cause and look for ischemic evidence before assigning infarction.",
      },
      {
        text: "Confirmed myocardial infarction",
        feedback: "A change in troponin is insufficient to establish myocardial ischemia.",
      },
      {
        text: "Chronic myocardial injury",
        feedback: "A significant rise or fall points to an acute component. Chronic injury is more consistent with persistently elevated, relatively stable values.",
      },
    ],
    answer: 0,
  },
  {
    prompt: "SPEP shows no discrete band, but AL amyloidosis is suspected. Which tests complete the initial protein evaluation?",
    choices: [
      {
        text: "Repeat total serum protein alone",
        feedback: "Total protein can be unremarkable despite a clinically important small clone.",
      },
      {
        text: "Quantitative IgG alone",
        feedback: "An IgG concentration cannot detect all free light-chain disorders or type a monoclonal protein.",
      },
      {
        text: "Serum free light chains and serum and urine immunofixation",
        feedback: "This combination with SPEP improves detection of small monoclonal proteins in suspected AL amyloidosis.",
      },
    ],
    answer: 2,
  },
]

export function SpecialChem() {
  return (
    <ClinicalLesson
      title="Special Chemistry Topics"
      description="Distinguish tissue injury from disease, choose follow-up tests, and interpret serial biomarkers."
      icon={<Pill className="h-12 w-12" />}
      sections={sections}
      checks={checks}
    />
  )
}
