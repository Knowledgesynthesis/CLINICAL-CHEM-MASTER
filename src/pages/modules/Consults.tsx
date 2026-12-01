import { UserCheck } from 'lucide-react'
import { ClinicalLesson } from '@/components/ClinicalLesson'
import { clinicalSources as evidence } from '@/data/clinicalSources'

const sections = [
  {
    title: "Start with the decision",
    points: [
      {
        finding: "Ask the ordering clinician",
        interpretation: "What condition are we evaluating? What will a positive or negative result change? Review prior results, symptoms, treatment changes and specimen timing. Choose the test that answers the decision.",
      },
      {
        finding: "Work out what a positive means",
        interpretation: "In a hypothetical group of 1,000 people, assume 20 have the disease, sensitivity is 90% and specificity is 95%. Expect 18 true positives and 49 false positives (5% of 980). Of 67 positive results, about 27% represent disease. This is why testing a low-risk population can generate many follow-up investigations.",
      },
      {
        finding: "A patient asks for a cancer-marker panel",
        interpretation: "Determine whether the patient needs screening, assessment of symptoms, or monitoring of a known cancer. Most circulating tumor markers perform poorly in broad screening. Use a cancer-specific pathway for the patient’s risk and clinical question.",
      },
    ],
    sources: [evidence.nci],
  },
  {
    title: "Choose an order and its reflex",
    points: [
      {
        finding: "Suspected thyroid disease",
        interpretation: "For an adult without suspected pituitary disease, start with TSH. A high TSH prompts FT4 and a low TSH prompts FT4 and FT3. Order TSH with FT4 from the outset when pituitary disease is suspected.",
      },
      {
        finding: "An unreported calculated LDL",
        interpretation: "Check the triglyceride concentration, fasting status and the laboratory’s validated calculation rules. Nonfasting triglycerides of 460 mg/dL warrant a fasting profile under the 2026 ACC/AHA guideline.",
      },
      {
        finding: "A request for vitamin D screening",
        interpretation: "Ask what makes testing necessary. In a generally healthy adult without an established indication, the Endocrine Society suggests against routine screening. When nutritional vitamin D status needs assessment, use 25-hydroxyvitamin D.",
      },
    ],
    sources: [evidence.thy, evidence.lipid, evidence.vitd, evidence.vitfact],
  },
  {
    title: "Repeat a measurement when it can answer a new question",
    points: [
      {
        finding: "Monitoring stable glycemia",
        interpretation: "An HbA1c repeated days after a therapy adjustment still reflects earlier glycemia. Canadian retesting guidance suggests three months for adults adjusting therapy with unstable glycemia and six months for stable glycemia. Use contemporaneous glucose measurements for immediate changes.",
      },
      {
        finding: "A time-critical trend",
        interpretation: "A repeat troponin in an acute chest-pain pathway serves a different purpose. Collection times and assay-specific changes help distinguish acute injury. Use the interval specified by the validated pathway.",
      },
      {
        finding: "Before repeating a panel",
        interpretation: "Look for an intervening change in symptoms, renal function, therapy or sample integrity. If one analyte will answer the question, request it. Document the reason for an earlier repeat when clinical circumstances change.",
      },
    ],
    sources: [evidence.retest, evidence.acs],
  },
  {
    title: "Communicate a potentially critical potassium",
    points: [
      {
        finding: "The call",
        interpretation: "Serum potassium is 6.8 mmol/L. The specimen is hemolyzed and the clinician reports a normal ECG. Communicate the result and the hemolysis concern immediately under local policy. A reassuring ECG cannot establish that potassium is safe.",
      },
      {
        finding: "Resolve the discrepancy",
        interpretation: "Verify patient identity, collection method, hemolysis index and previous results. Request a properly collected urgent repeat and establish who will follow it up. The clinical team assesses the patient while verification proceeds.",
      },
      {
        finding: "Close the loop",
        interpretation: "Record the recipient, collection and communication times, the result and units, the suspected interference and the agreed follow-up. Escalate through local procedures if the responsible clinician cannot be reached.",
      },
    ],
    sources: [evidence.kplus, evidence.critical],
  },
]

const checks = [
  {
    prompt: "A clinician wants to postpone notification of a critical potassium until a fresh specimen is analyzed because the original was hemolyzed. Which response is appropriate?",
    choices: [
      {
        text: "Wait because hemolysis proves the potassium is an artifact",
        feedback: "Hemolysis can contribute to the value, but a true urgent elevation can coexist.",
      },
      {
        text: "Communicate the concern now and arrange urgent verification",
        feedback: "Communicate both the result and the specimen limitation. Agree on a repeat and who will follow it up while the team assesses the patient.",
      },
      {
        text: "Report a corrected potassium calculated from the hemolysis index",
        feedback: "A hemolysis index flags potential interference. It does not establish the patient’s true potassium concentration.",
      },
    ],
    answer: 1,
  },
  {
    prompt: "In the worked example, 18 people with disease and 49 without disease have a positive test. What is the probability of disease among those who tested positive?",
    choices: [
      {
        text: "90%",
        feedback: "This is sensitivity, the proportion of people with disease who test positive.",
      },
      {
        text: "95%",
        feedback: "This is specificity, the proportion without disease who test negative.",
      },
      {
        text: "About 27%",
        feedback: "18 of the 67 positive results are true positives. Changing the tested population’s underlying risk changes this predictive value.",
      },
    ],
    answer: 2,
  },
]

export function Consults() {
  return (
    <ClinicalLesson
      title="Clinical Consultation & Stewardship"
      description="Turn a request for a test into a decision about what to measure, when to repeat it, and whom to call."
      icon={<UserCheck className="h-12 w-12" />}
      sections={sections}
      checks={checks}
    />
  )
}
