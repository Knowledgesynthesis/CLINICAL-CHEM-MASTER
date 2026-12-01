import { Beaker } from 'lucide-react'
import { ModuleTemplate } from '@/components/ModuleTemplate'

const sections = [
  {
    title: 'Collect a specimen you can trace',
    content: (
      <div className="space-y-3">
        <p>Ask the patient to state two identifiers, such as full name and date of birth. Match both to the request and identify the tube in the patient’s presence. Resolve any discrepancy before collecting blood.</p>
        <p>Read the test directory for the required specimen, additive, fill volume, timing and transport conditions. Serum comes from clotted blood. Plasma comes from anticoagulated blood and retains fibrinogen. A tube’s printed additive and the assay’s specimen requirements determine suitability.</p>
        <p>For diagnostic plasma glucose, cells continue to consume glucose after collection. Use a tube with a rapidly effective glycolysis inhibitor, such as granulated citrate buffer. If unavailable, the ADA/AACC guideline specifies an immediate ice-water slurry and separation of cells within 15–30 minutes. Fluoride alone permits early glycolysis.</p>
      </div>
    ),
  },
  {
    title: 'Decide whether a result is reportable',
    content: (
      <ol className="list-decimal space-y-2 pl-5">
        <li><strong>Before measurement.</strong> Verify identity, specimen type and stability. A mislabeled specimen can yield an analytically precise result for the wrong person.</li>
        <li><strong>During measurement.</strong> Check control status, instrument flags, interference indices and the validated measuring range. Apply the specific assay’s policy when a limit is exceeded.</li>
        <li><strong>After measurement.</strong> Review units, applicable reference limits, prior results and unexpected changes. Distinguish an abrupt clinical change from a collection or reporting error.</li>
      </ol>
    ),
  },
  {
    title: 'Interpret the flag on the report',
    content: (
      <div className="space-y-3">
        <p>A central 95% reference interval runs from the 2.5th to the 97.5th percentile of a defined reference population. About one in twenty reference individuals will fall outside it for a single test. Using the mean ±2 SD only approximates that interval for a roughly Gaussian distribution.</p>
        <p>A decision limit answers a different question, such as whether glucose meets a diagnostic criterion. Use the limit for the clinical question and confirm that the specimen, method and population match. A value inside a reference interval can still represent a substantial change for one patient.</p>
      </div>
    ),
  },
  {
    title: 'Close the loop on a critical result',
    content: (
      <div className="space-y-3">
        <p>Use the laboratory’s agreed critical limits and escalation procedure. Once a result is valid and meets the critical threshold, alert the responsible team immediately. Investigate flags that call validity into question and communicate urgent concerns while arranging confirmation.</p>
        <p>Record whom you reached, the result and units, the time, and acknowledgment under local policy. If the first recipient cannot be reached, use the next escalation contact. A result appearing in the chart does not establish that someone received the alert.</p>
      </div>
    ),
  },
]

const checks = [
  {
    prompt: 'A specimen for diagnostic fasting plasma glucose sat unseparated at room temperature for three hours in a tube containing fluoride alone. Its glucose is just below a decision limit. What should you do?',
    choices: [
      { text: 'Classify the patient from this value', feedback: 'Cells can consume glucose during the first hours after collection, even in a fluoride tube. A borderline value may be spuriously low.' },
      { text: 'Review specimen acceptability and arrange a properly handled sample', feedback: 'Early glycolysis can move the result below the decision limit. Recollection with the recommended handling can resolve the uncertainty.' },
      { text: 'Add a fixed amount to correct for the delay', feedback: 'The rate of glucose loss depends on cellular and handling factors. A fixed adjustment cannot reconstruct this patient’s result.' },
    ],
    answer: 1,
  },
  {
    prompt: 'Potassium exceeds your laboratory’s critical limit. Identity, QC, measuring range and specimen integrity all pass, and the local procedure permits immediate release. Which action comes first?',
    choices: [
      { text: 'Wait for the next routine blood draw', feedback: 'This delays the team’s assessment of a potentially life-threatening result.' },
      { text: 'Post the result and await a chart review', feedback: 'Routine chart availability does not give the laboratory confirmation of urgent communication.' },
      { text: 'Notify the responsible team immediately and document acknowledgment', feedback: 'The result has passed the required checks. Follow the critical-result pathway and escalate if the first contact is unavailable.' },
    ],
    answer: 2,
  },
]

const sources = [
  { title: 'EFLM–COLABIOCLI recommendation for venous blood sampling', url: 'https://pubmed.ncbi.nlm.nih.gov/30004902/' },
  { title: 'ADA/AACC laboratory guideline for diabetes, glucose specimen handling', url: 'https://diabetesjournals.org/care/article/46/10/e151/153425/Guidelines-and-Recommendations-for-Laboratory' },
  { title: 'IFCC review of reference intervals and clinical decision limits', url: 'https://pubmed.ncbi.nlm.nih.gov/30047297/' },
  { title: 'US CLIA specimen submission, handling and referral requirements', url: 'https://www.law.cornell.edu/cfr/text/42/493.1242' },
  { title: 'Niu et al., repeat testing of critical chemistry results within the measurement range', url: 'https://doi.org/10.1371/journal.pone.0080663' },
  { title: 'US CLIA test reporting and immediate critical alerts, §493.1291(g)', url: 'https://www.law.cornell.edu/cfr/text/42/493.1291' },
]

export function Foundations() {
  return (
    <ModuleTemplate
      title="Foundations of Clinical Chemistry"
      description="Trace a result from the patient to the report and decide which findings need action."
      icon={<Beaker className="h-12 w-12" />}
      sections={sections}
      checks={checks}
      sources={sources}
    />
  )
}
