import { Cog } from 'lucide-react'
import { ModuleTemplate } from '@/components/ModuleTemplate'

const sections = [
  {
    title: 'Trace an order from collection to reporting',
    content: (
      <div className="space-y-3">
        <p>The laboratory information system (LIS) links an order, patient and specimen accession. A track can route the barcoded tube through processing and analysis. A bidirectional interface sends orders to the analyzer and returns results, units and flags. Middleware may apply rules before the LIS releases a result to the patient record.</p>
        <p>To investigate a missing result, trace the accession at each handoff. Check the analyzer output, interface queue, LIS status and final chart display. Confirm that the receiving system preserved the unit, decimal precision, flags and identity.</p>
      </div>
    ),
  },
  {
    title: 'Decide what can be released automatically',
    content: (
      <div className="space-y-3">
        <p>Autoverification uses validated rules to decide whether a result can be released without manual review. The rules can check required data, control status, instrument flags, interference limits, measuring range and change from a previous result. A delta check flags a change for investigation. It can detect genuine clinical deterioration as well as a specimen mix-up.</p>
        <p>Before deployment, challenge the rule with values below, at and above each boundary. Include missing flags, incompatible units, simultaneous failures and patients without a prior result. Trace the expected hold or release into the final record, then repeat relevant checks after changes.</p>
        <p>In an exception queue, display the failed criterion, who owns follow-up and how to escalate. Monitor how long exceptions wait alongside the fraction released automatically. A high release rate alone says little about missed errors or timely care.</p>
      </div>
    ),
  },
  {
    title: 'Separate reflex tests from critical alerts',
    content: (
      <div className="space-y-3">
        <p>A reflex rule orders a defined follow-up test when specified criteria are met. For adults with suspected primary thyroid dysfunction, NICE advises considering TSH first. A high TSH prompts FT4, while a low TSH prompts both FT4 and FT3 in the same sample. Suspected pituitary disease calls for TSH and FT4 together from the start.</p>
        <p>A critical alert has a different endpoint. Use the locally agreed limits, recipient and escalation path. A valid result can appear in the chart before anyone has acknowledged the alert. Track acknowledgment and unresolved alerts regardless of how the result was released.</p>
      </div>
    ),
  },
  {
    title: 'Recover when the interface is down',
    content: (
      <div className="space-y-3">
        <p>Use the laboratory’s downtime procedure to identify specimens, communicate urgent results and document the recipient and time. At restoration, reconcile pending orders and results against the downtime record. Check for missing, duplicate or mismatched reports before closing the incident.</p>
        <p>For an erroneous issued result, promptly notify the authorized recipient and issue a corrected report. Preserve both original and corrected versions. Overwriting the original removes the evidence needed to determine who received which result.</p>
      </div>
    ),
  },
]

const checks = [
  {
    prompt: 'Your local rule holds a result when the hemolysis index is at or above 100 (instrument-specific units). Which validation set best checks the boundary and failure handling?',
    choices: [
      { text: '99, 100, 101 and a missing index, with expected dispositions recorded', feedback: '99 passes this individual rule. Both 100 and 101 must hold. Challenge a missing required index separately and verify the expected hold in the final system.' },
      { text: 'Two routine samples well below 100', feedback: 'These test only a passing path. They cannot detect a comparison implemented as greater than instead of greater than or equal.' },
      { text: 'Only a specimen with an index of 150', feedback: 'A clearly excessive value tests one failure but misses the exact boundary and missing-data behavior.' },
    ],
    answer: 0,
  },
  {
    prompt: 'During an LIS outage, a valid result meets a critical threshold. What workflow preserves both urgent communication and traceability?',
    choices: [
      { text: 'Wait until the electronic chart reconnects', feedback: 'Waiting for electronic availability can delay the team’s response to a critical result.' },
      { text: 'Use downtime notification, record acknowledgment, then reconcile the report', feedback: 'The urgent information reaches the team, and the recorded identity, value, units and time allow reconciliation after restoration.' },
      { text: 'Post the result to the restored chart without a downtime record', feedback: 'This leaves no trace of who was notified during the outage and makes duplicate or missed reports harder to detect.' },
    ],
    answer: 1,
  },
]

const sources = [
  { title: 'CLSI AUTO15, design and validation of autoverification', url: 'https://clsi.org/shop/standards/auto15/' },
  { title: 'Krasowski et al., rule implementation in a core chemistry laboratory', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4023033/' },
  { title: 'NICE NG145, testing for thyroid dysfunction (recommendations 1.2.8–1.2.9)', url: 'https://www.nice.org.uk/guidance/ng145/chapter/Recommendations' },
  { title: 'US CLIA result transmission, urgent notification and corrected reports', url: 'https://www.law.cornell.edu/cfr/text/42/493.1291' },
]

export function Automation() {
  return (
    <ModuleTemplate
      title="Automation & Lab Information Systems"
      description="Follow results through interfaces, challenge a release rule and resolve reporting exceptions."
      icon={<Cog className="h-12 w-12" />}
      sections={sections}
      checks={checks}
      sources={sources}
    />
  )
}
