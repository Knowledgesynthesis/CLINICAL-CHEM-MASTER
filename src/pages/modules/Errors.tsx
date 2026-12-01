import { AlertTriangle } from 'lucide-react'
import { ModuleTemplate } from '@/components/ModuleTemplate'

const sections = [
  {
    title: 'Interpret a hemolysis index one assay at a time',
    content: (
      <div className="space-y-3">
        <p>Red cell rupture releases intracellular material, including potassium and lactate dehydrogenase (LDH). Free hemoglobin can also interfere with optical measurements. The direction and size of the bias depend on the analyte, concentration and method.</p>
        <p>Compare the measured hemolysis index with the local assay-specific limit. Report unaffected tests if criteria are met. When potassium exceeds its interference limit, use the local withholding and communication pathway and arrange prompt recollection. A potentially dangerous potassium still needs timely clinical assessment while the true concentration is uncertain.</p>
        <p>Repeated hemolysis despite careful collection warrants discussion of in vivo hemolysis. An index identifies free hemoglobin but cannot establish where cell rupture occurred. A fixed numerical correction for potassium can conceal true hyperkalemia.</p>
      </div>
    ),
  },
  {
    title: 'Find out what turbidity or bilirubin can change',
    content: (
      <div className="space-y-3">
        <p>Lipemia scatters light. A lipemia index estimates turbidity, which depends on particle size and composition as well as lipid concentration. It cannot substitute for a triglyceride measurement. Markedly increased lipids or protein can also cause a spuriously low indirect ISE sodium through reduction of the plasma water fraction.</p>
        <p>Icteric samples contain increased bilirubin, which can interfere by absorbance or chemical reaction. Use the specific reagent and method limits for the result under review. Recollecting from the same jaundiced patient is unlikely to remove the interference. Discuss a validated alternative measurement when needed.</p>
        <p>A paraprotein can precipitate in assay reagent, producing turbidity and an implausible result. If the pattern conflicts with the clinical picture, inspect reaction curves with the laboratory and compare a method with a different reaction principle.</p>
      </div>
    ),
  },
  {
    title: 'Investigate discordant immunoassay results',
    content: (
      <div className="space-y-3">
        <p>Biotin can interfere with assays that use streptavidin–biotin binding. On susceptible platforms, excess biotin typically gives falsely low sandwich results and falsely high competitive results. A falsely low TSH with falsely high free T4 can mimic hyperthyroidism.</p>
        <p>Ask about product, dose, timing and renal function. Check the exact assay for susceptibility. For an urgent decision, discuss an unaffected method with the laboratory. The interval before recollection depends on the dose, renal clearance and assay threshold. Coordinate changes to prescribed biotin with the treating team.</p>
        <p>Heterophile antibodies can bind reagent antibodies and produce a misleading signal, including a falsely high sandwich assay result. Investigate persistent discordance with an alternative platform and laboratory-validated interference studies. Agreement on a repeat of the same assay does not resolve the discrepancy.</p>
      </div>
    ),
  },
  {
    title: 'Investigate a possible specimen mix-up',
    content: (
      <ol className="list-decimal space-y-2 pl-5">
        <li>When a delta flag or an implausible pattern appears, compare accession, collection time, identifiers and specimen type with the prior sample.</li>
        <li>Ask about real changes, including treatment or fluid administration. Consider contamination from an infusion or incorrect collection if multiple results changed together.</li>
        <li>If identity remains uncertain, hold the disputed results and obtain a newly identified specimen under the laboratory’s policy. Rerunning the tube only tests whether the result is reproducible.</li>
      </ol>
    ),
  },
]

const checks = [
  {
    prompt: 'A patient with no symptoms of thyroid excess has low TSH and high FT4 and took a high-dose biotin supplement this morning. What would best resolve the discrepancy?',
    choices: [
      { text: 'Treat the pattern as definitive hyperthyroidism', feedback: 'The pattern can occur on susceptible immunoassays. Clarify the clinical and analytical evidence before attributing it to disease.' },
      { text: 'Ask the laboratory about the exact assays and an unaffected method', feedback: 'Biotin interferes with selected assay designs. Confirm dose and timing, then use an unaffected method or an assay-specific recollection interval.' },
      { text: 'Apply a fixed correction to the TSH and FT4 numbers', feedback: 'Biotin susceptibility and bias differ between assays and concentrations. A fixed correction is unreliable.' },
    ],
    answer: 1,
  },
  {
    prompt: 'Hemolysis exceeds the laboratory’s potassium interference limit. The patient has severe kidney dysfunction and the analyzer shows 6.8 mmol/L. What action best handles both uncertainties?',
    choices: [
      { text: 'Dismiss the finding as a collection artifact', feedback: 'Hemolysis may increase measured potassium, but true dangerous hyperkalemia can coexist.' },
      { text: 'Subtract a fixed amount for hemolysis and report the remainder', feedback: 'The index cannot reconstruct the true potassium for an individual sample.' },
      { text: 'Urgently communicate the concern and obtain a reliable repeat specimen', feedback: 'Apply the assay-specific withholding policy, alert the team to the uncertainty and expedite a fresh measurement so true hyperkalemia can be assessed.' },
    ],
    answer: 2,
  },
]

const sources = [
  { title: 'EFLM Working Group for Preanalytical Phase, management of hemolyzed specimens', url: 'https://www.eflm.eu/upload/docs/2.%20CCLM%202018%20WG-PRE.pdf' },
  { title: 'Nikolac, lipemia mechanisms, detection and management', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3936974/' },
  { title: 'Aziz et al., indirect ISE and the plasma water fraction', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10299669/' },
  { title: 'Kobara et al., investigation of paraprotein interference in creatinine assays', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11057284/' },
  { title: 'AACC guidance on biotin interference, dose, timing and alternative methods', url: 'https://pubmed.ncbi.nlm.nih.gov/32445355/' },
  { title: 'ADLM, investigation of suspected antibody interference in immunoassays', url: 'https://myadlm.org/cln/articles/2015/october/how-to-detect-and-solve-immunoassay-interference' },
  { title: 'EFLM–COLABIOCLI recommendation for venous sampling and identification', url: 'https://pubmed.ncbi.nlm.nih.gov/30004902/' },
]

export function Errors() {
  return (
    <ModuleTemplate
      title="Lab Errors & Interferences"
      description="Trace unexpected results to specimen collection, assay interference or true clinical change."
      icon={<AlertTriangle className="h-12 w-12" />}
      sections={sections}
      checks={checks}
      sources={sources}
    />
  )
}
