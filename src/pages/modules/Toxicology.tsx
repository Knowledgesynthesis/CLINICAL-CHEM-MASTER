import { Syringe } from 'lucide-react'
import { ClinicalLesson } from '@/components/ClinicalLesson'
import { clinicalSources as evidence } from '@/data/clinicalSources'

const sections = [
  {
    title: "Make a drug concentration interpretable",
    points: [
      {
        finding: "Before interpreting a number",
        interpretation: "Document the drug, formulation, dose history, collection time, indication and kidney function. Confirm the matrix and units. A trough sample is drawn just before the next dose. A peak or random sample needs a timing-specific protocol.",
      },
      {
        finding: "Steady state and urgent samples",
        interpretation: "Many reference ranges assume a trough at steady state. Earlier samples can still answer a question about possible toxicity or guide a validated pharmacokinetic model. Label them with their true collection times.",
      },
      {
        finding: "Check protein binding",
        interpretation: "For highly protein-bound drugs such as phenytoin or valproate, low albumin can make a total concentration misleading. A measured free concentration can clarify exposure when the total and the clinical response disagree.",
      },
    ],
    sources: [evidence.tdm],
  },
  {
    title: "Read the drug-specific protocol",
    points: [
      {
        finding: "Vancomycin",
        interpretation: "For serious MRSA infections, consensus guidance targets a 24-hour area under the concentration–time curve (AUC) of 400–600 mg·h/L when the broth microdilution MIC is assumed to be 1 mg/L. Interpret levels through a validated local AUC protocol. A single trough target is an unreliable substitute.",
      },
      {
        finding: "Aminoglycosides and digoxin",
        interpretation: "The monitoring schedule for gentamicin or tobramycin depends on the dosing regimen. Peak, trough and timed random concentrations use different interpretation criteria. A digoxin specimen taken during distribution soon after a dose can overstate later concentrations. Check the laboratory’s post-dose interval.",
      },
      {
        finding: "Transplant drugs",
        interpretation: "For tacrolimus, check the whole-blood specimen, collection time and transplant team’s target. The target depends on organ, time since transplant and regimen. Record method changes when comparing serial results.",
      },
    ],
    sources: [evidence.tdm, evidence.vanco],
  },
  {
    title: "Urine drug testing",
    points: [
      {
        finding: "Interpret the assay actually ordered",
        interpretation: "Immunoassays give presumptive class results. Cross-reacting medicines can produce positive screens. Many routine opiate assays target morphine-like compounds and do not detect fentanyl reliably. Check the laboratory panel and order a specific test when indicated.",
      },
      {
        finding: "Match follow-up to its effect on care",
        interpretation: "When the result is unexpected and the decision has important consequences, discuss a targeted test by LC–MS/MS or GC–MS with the laboratory. Even a definitive urine result demonstrates exposure to a measured compound. It cannot by itself determine current impairment, dose or the cause of symptoms.",
      },
      {
        finding: "A symptomatic patient",
        interpretation: "Acute clinical assessment takes priority over waiting for urine testing. Record relevant prescribed and administered medicines and the limitations of a negative screen.",
      },
    ],
    sources: [evidence.drug],
  },
  {
    title: "Suspected poisoning",
    points: [
      {
        finding: "Acetaminophen",
        interpretation: "Obtain the exposure history, time, formulation and specimen time. The acute-ingestion nomogram uses timed concentrations from 4 to 24 hours after ingestion. An unknown time or repeated supratherapeutic ingestion spanning more than 24 hours needs a separate pathway. Consult poison control promptly.",
      },
      {
        finding: "Salicylate",
        interpretation: "Interpret serial concentrations with pH, electrolytes, symptoms and time since exposure. A mixed respiratory alkalosis and metabolic acidosis is a clue. A falling concentration can coexist with clinical deterioration. Check the reported units.",
      },
      {
        finding: "Suspected toxic alcohol exposure",
        interpretation: "A measured osmolality above its calculated estimate can prompt specific testing. Interpret the gap together with ethanol, acid–base findings and the timing of exposure. A gap inside the laboratory interval cannot exclude poisoning. Contact poison control while arranging definitive testing.",
      },
    ],
    sources: [evidence.acet, evidence.sali, evidence.osmogap],
  },
  {
    title: "Exposure to metals",
    points: [
      {
        finding: "Lead in children",
        interpretation: "CDC’s pediatric blood lead reference value is 3.5 µg/dL. It identifies children with comparatively higher exposure and does not define a safe concentration. Confirm a capillary result at or above this value with venous whole blood. The recommended timeframe depends on the initial concentration.",
      },
      {
        finding: "Mercury",
        interpretation: "Ask about the source and timing. Urine mercury is more useful for elemental or inorganic exposure. Blood mercury can help assess recent methylmercury exposure. Use the laboratory’s trace-element collection supplies and interpret results with the exposure history.",
      },
    ],
    sources: [evidence.lead, evidence.mercury],
  },
]

const checks = [
  {
    prompt: "A patient taking phenytoin has very low albumin, a low total concentration and signs compatible with toxicity. What result would clarify the discrepancy?",
    choices: [
      {
        text: "A measured free phenytoin concentration",
        feedback: "Low albumin can increase the unbound fraction, so the total level can underestimate active drug exposure.",
      },
      {
        text: "A second total concentration on the same specimen only",
        feedback: "This checks reproducibility but does not resolve altered binding.",
      },
      {
        text: "A urine drug class screen",
        feedback: "A class screen cannot measure unbound phenytoin exposure.",
      },
    ],
    answer: 0,
  },
  {
    prompt: "A routine opiate immunoassay is negative in a patient with respiratory depression and suspected fentanyl exposure. What should the laboratory communicate?",
    choices: [
      {
        text: "The negative result rules out opioid exposure",
        feedback: "Routine opiate immunoassays may have little sensitivity to fentanyl.",
      },
      {
        text: "Wait for a repeat urine screen before clinical assessment",
        feedback: "Clinical assessment and emergency care should proceed immediately.",
      },
      {
        text: "Check panel coverage and consider fentanyl-specific testing while clinical care proceeds",
        feedback: "The screen may not target fentanyl. A targeted test addresses that gap if the result will affect care.",
      },
    ],
    answer: 2,
  },
]

export function Toxicology() {
  return (
    <ClinicalLesson
      title="Toxicology & Therapeutic Drug Monitoring"
      description="Check exposure history, specimen and collection time before interpreting a concentration."
      icon={<Syringe className="h-12 w-12" />}
      sections={sections}
      checks={checks}
    />
  )
}
