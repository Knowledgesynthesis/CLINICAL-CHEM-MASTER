import { Activity } from 'lucide-react'
import { ClinicalLesson } from '@/components/ClinicalLesson'
import { clinicalSources as evidence } from '@/data/clinicalSources'

const sections = [
  {
    title: "Electrolytes and acid–base balance",
    points: [
      {
        finding: "Low sodium",
        interpretation: "Check measured serum osmolality and glucose. Hyperglycemia draws water into the extracellular space and can lower sodium despite increased tonicity. Marked lipemia or excess protein can cause a falsely low sodium with an indirect ion-selective electrode. Compare a direct-electrode result when you suspect this artifact.",
      },
      {
        finding: "High potassium",
        interpretation: "Check for hemolysis, delayed separation and a difficult draw. A very high platelet count can raise serum potassium during clotting. For a critical value, alert the clinical team promptly and arrange an appropriate fresh specimen in parallel. A normal ECG cannot exclude dangerous hyperkalemia.",
      },
      {
        finding: "Calculate the anion gap",
        interpretation: "Using mmol/L throughout, subtract chloride and bicarbonate (approximated by chemistry total CO₂) from sodium. With sodium 140, chloride 104 and total CO₂ 15, the gap is 21 mmol/L. Compare it with the laboratory’s interval. Low albumin lowers the gap and can conceal an increase in unmeasured anions.",
      },
    ],
    sources: [evidence.hypona, evidence.kplus, evidence.anion],
  },
  {
    title: "Kidney function and urine albumin",
    points: [
      {
        finding: "A new low eGFR",
        interpretation: "Compare creatinine with its baseline and check the sampling dates. An abrupt rise can reflect acute kidney injury. Creatinine-based estimates are less reliable while creatinine is changing. Muscle mass also affects creatinine independently of filtration.",
      },
      {
        finding: "Establish chronicity and risk",
        interpretation: "Chronic kidney disease (CKD) requires evidence of kidney damage or reduced function for at least three months. Classify established CKD by cause, GFR category and urine albumin-to-creatinine ratio (ACR). An eGFR of 72 mL/min/1.73 m² alone does not establish CKD.",
      },
      {
        finding: "Choose the filtration estimate",
        interpretation: "Use a validated race-free equation. KDIGO recommends combining creatinine and cystatin C when available to assign the adult GFR category. When a treatment decision depends on GFR and the estimate may be inaccurate, discuss further assessment.",
      },
    ],
    sources: [evidence.kdigo],
  },
  {
    title: "Liver injury and cholestasis",
    points: [
      {
        finding: "Read enzymes relative to their upper limits",
        interpretation: "A disproportionate rise in ALT and AST suggests hepatocellular injury. A disproportionate alkaline phosphatase (ALP) rise suggests cholestasis if the source is hepatic. With isolated ALP elevation, an elevated GGT supports a hepatic source. Bone can also contribute ALP.",
      },
      {
        finding: "Separate injury, excretion and synthesis",
        interpretation: "Fractionate an elevated total bilirubin. Predominantly conjugated bilirubin points toward hepatocellular disease or impaired bile flow. Albumin and prothrombin time/INR help assess synthesis, but nutrition, protein losses, vitamin K status and anticoagulation can affect interpretation.",
      },
      {
        finding: "Work a pattern",
        interpretation: "ALT 320 U/L (upper limit 40) is eight times its upper limit. ALP 150 U/L (upper limit 120) is 1.25 times its upper limit. The R value is 8 ÷ 1.25 = 6.4, a hepatocellular pattern. Review medications and the clinical history to investigate the cause.",
      },
    ],
    sources: [evidence.hep, evidence.hepnew],
  },
  {
    title: "Lipids and calculated LDL cholesterol",
    points: [
      {
        finding: "Collection",
        interpretation: "A fasting or nonfasting lipid profile is suitable for baseline assessment. The 2026 ACC/AHA guideline recommends a fasting profile when nonfasting triglycerides are ≥400 mg/dL (≥4.5 mmol/L) or a triglyceride disorder is suspected.",
      },
      {
        finding: "Calculation",
        interpretation: "Non-HDL cholesterol equals total cholesterol minus HDL cholesterol and includes cholesterol carried in atherogenic particles. For total cholesterol 230 mg/dL and HDL 45 mg/dL, non-HDL cholesterol is 185 mg/dL.",
      },
      {
        finding: "Method and goal",
        interpretation: "Check which LDL equation the laboratory uses and its validated triglyceride range. The 2026 guideline favors Martin/Hopkins or Sampson/NIH equations over Friedewald for routine LDL estimation. LDL and non-HDL goals depend on cardiovascular risk.",
      },
    ],
    sources: [evidence.lipid],
  },
  {
    title: "Glucose and HbA1c in nonpregnant adults",
    points: [
      {
        finding: "Diagnostic cutoffs",
        interpretation: "ADA criteria include fasting plasma glucose ≥126 mg/dL (7.0 mmol/L) after at least eight hours without calories, 2-hour plasma glucose ≥200 mg/dL (11.1 mmol/L) during a 75-g oral glucose tolerance test, or standardized HbA1c ≥6.5% (48 mmol/mol). Random plasma glucose ≥200 mg/dL is diagnostic with classic hyperglycemic symptoms or a hyperglycemic crisis.",
      },
      {
        finding: "Confirmation",
        interpretation: "Without unequivocal hyperglycemia, obtain two abnormal results. They may be two different qualifying tests from one draw or abnormal results on separate occasions. If two tests disagree, repeat the one above its diagnostic threshold and investigate interference.",
      },
      {
        finding: "Two ways to miss diabetes",
        interpretation: "Blood cells consume glucose after collection. Separate plasma promptly or use a validated rapid glycolysis inhibitor. Fluoride alone acts too slowly for early protection. Recent blood loss or transfusion can make HbA1c discordant with glucose. Use plasma glucose criteria when red-cell turnover alters the relationship.",
      },
    ],
    sources: [evidence.diab, evidence.gly],
  },
]

const checks = [
  {
    prompt: "An adult has an eGFR of 54 mL/min/1.73 m² on a first visit. Which information best distinguishes CKD from a recent change?",
    choices: [
      {
        text: "The fasting status on this draw",
        feedback: "Fasting status does not establish the required duration of a kidney abnormality.",
      },
      {
        text: "Earlier results or other evidence of at least three months of abnormality, plus a urine ACR",
        feedback: "Chronicity separates CKD from an acute change. ACR also detects kidney damage and helps classify risk.",
      },
      {
        text: "The patient’s race",
        feedback: "Validated race-free equations estimate GFR. Race does not establish chronicity.",
      },
    ],
    answer: 1,
  },
  {
    prompt: "An asymptomatic adult’s fasting plasma glucose is 128 mg/dL and HbA1c is 6.1%. What should happen next?",
    choices: [
      {
        text: "Repeat the fasting plasma glucose promptly",
        feedback: "The fasting value exceeds 126 mg/dL. With discordant tests and no unequivocal hyperglycemia, confirm the test that crossed its threshold.",
      },
      {
        text: "Average the two results",
        feedback: "These tests use different units, time windows and diagnostic cutoffs.",
      },
      {
        text: "Call diabetes excluded because HbA1c is below 6.5%",
        feedback: "The HbA1c result does not cancel the abnormal glucose result.",
      },
    ],
    answer: 0,
  },
]

export function ChemPanels() {
  return (
    <ClinicalLesson
      title="Core Chemistry Panels"
      description="Interpret a chemistry panel using the specimen, the assay, and the patient’s prior results."
      icon={<Activity className="h-12 w-12" />}
      sections={sections}
      checks={checks}
    />
  )
}
