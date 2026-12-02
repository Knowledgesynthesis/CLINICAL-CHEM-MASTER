import { ShieldCheck } from 'lucide-react'
import { QualityControlChart } from '@/components/QualityControlChart'
import { ModuleTemplate } from '@/components/ModuleTemplate'

const sections = [
  {
    title: 'Read a Levey–Jennings chart',
    content: (
      <div className="space-y-3">
        <p>Plot each control material separately over successive runs against its established mean and standard deviation (SD). Convert a measurement to SD units with (result − mean) / SD. A control with a mean of 100 mg/dL and SD of 2 mg/dL gives a score of +2.5 at 105 mg/dL.</p>
        <p>A shift moves results to a new level. A trend moves them progressively in one direction. Increasing scatter suggests worsening precision. Check the timing against reagent lots, calibration and maintenance. Use the pattern to guide the investigation and test the suspected cause.</p>
        <QualityControlChart />
      </div>
    ),
  },
  {
    title: 'Apply the laboratory’s selected control rules',
    content: (
      <div className="space-y-3">
        <p>The original Westgard multirule procedure uses one value beyond ±2 SD as a warning to examine the other rules. Each control level has its own mean and SD. Laboratories select rules and control frequency for each assay.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>1₃s.</strong> Reject when a single control exceeds +3 or −3 SD.</li>
          <li><strong>2₂s.</strong> Reject when two consecutive controls exceed the same +2 or −2 SD limit. Both levels in one run, or the same level in consecutive runs, can reveal systematic error.</li>
          <li><strong>R₄s.</strong> One control above +2 SD and another below −2 SD in the same run suggests random error. Interpret this rule within a run.</li>
          <li><strong>4₁s and 10x.</strong> Four consecutive values beyond 1 SD on the same side, or ten on one side of the mean, can signal a shift. Apply them as specified in the QC plan.</li>
        </ul>
      </div>
    ),
  },
  {
    title: 'Respond to a rejected run',
    content: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>Hold affected patient results. Review the control lot and preparation, reagent changes, calibration, instrument flags and maintenance.</li>
        <li>Correct the identified problem and document how acceptable performance was restored. A single passing repeat after unexplained failure leaves the cause unresolved.</li>
        <li>Review patient results from the unacceptable run and since the last acceptable run. Determine which results need repeat measurement, correction or urgent communication.</li>
      </ol>
    ),
  },
  {
    title: 'Distinguish method performance from ongoing QC',
    content: (
      <div className="space-y-3">
        <p><strong>Before patient testing.</strong> Under US CLIA, laboratories introducing an unmodified FDA-cleared or approved nonwaived system verify accuracy, precision and reportable range and verify the suitability of the manufacturer’s reference intervals. For modified or laboratory-developed methods, establish applicable performance specifications, including analytical sensitivity and specificity.</p>
        <p><strong>At a decision limit.</strong> Compare replicate spread and bias against a suitable comparator at clinically relevant concentrations. A small coefficient of variation (100 × SD / mean) describes precision but can coexist with a substantial bias.</p>
        <p><strong>At the bottom of the range.</strong> The limit of detection is the lowest concentration reliably distinguished from a blank. The limit of quantitation is the lowest meeting the specified precision and bias goals. Follow the reporting policy for a signal between them.</p>
        <p><strong>During routine testing.</strong> Calibration relates signal to concentration. Internal controls monitor whether the measurement process remains stable. External proficiency testing compares performance on independently supplied specimens handled through the usual patient-testing process.</p>
      </div>
    ),
  },
]

const checks = [
  {
    prompt: 'In one run, the low control is +2.4 SD and the high control is +2.2 SD relative to their own means. The plan uses the classic multirules. What does the pair signal?',
    choices: [
      { text: 'An isolated 1₂s warning only', feedback: 'A second control exceeds +2 SD on the same side in this run, satisfying a rejection rule.' },
      { text: 'A 2₂s rejection', feedback: 'Both levels shifted in the same direction. Hold affected results and investigate a possible systematic change such as a calibration or reagent problem.' },
      { text: 'An R₄s rejection', feedback: 'R₄s requires controls on opposite sides, one above +2 SD and another below −2 SD, within one run.' },
    ],
    answer: 1,
  },
  {
    prompt: 'A new assay detects an analyte at 2 ng/L. Its validated quantitation limit is 5 ng/L. A sample gives an estimated signal of 3 ng/L. How should this be handled?',
    choices: [
      { text: 'Report according to the validated below-quantitation reporting policy', feedback: 'The signal may be detectable, but numerical performance at 3 ng/L has not met the assay’s quantitative goals.' },
      { text: 'Report exactly 3.00 ng/L', feedback: 'Extra decimals imply quantitative performance below the established limit.' },
      { text: 'Report zero', feedback: 'The signal exceeds the detection limit. Zero would imply absence of the analyte.' },
    ],
    answer: 0,
  },
]

const sources = [
  { title: 'Westgard, original multirules and within-run versus across-run interpretation', url: 'https://www.westgard.com/westgard-rules.html' },
  { title: 'US CLIA performance verification and establishment, §493.1253', url: 'https://www.law.cornell.edu/cfr/text/42/493.1253' },
  { title: 'US CLIA control procedures, §493.1256', url: 'https://www.law.cornell.edu/cfr/text/42/493.1256' },
  { title: 'US CLIA corrective actions and review of affected results, §493.1282', url: 'https://www.law.cornell.edu/cfr/text/42/493.1282' },
  { title: 'US CLIA proficiency testing, §493.801', url: 'https://www.law.cornell.edu/cfr/text/42/493.801' },
  { title: 'Armbruster and Pry, limits of blank, detection and quantitation', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2556583/' },
]

export function Quality() {
  return (
    <ModuleTemplate
      title="Quality Management & Method Evaluation"
      description="Interpret control patterns, investigate rejected runs and decide what a method can report."
      icon={<ShieldCheck className="h-12 w-12" />}
      sections={sections}
      checks={checks}
      sources={sources}
    />
  )
}
