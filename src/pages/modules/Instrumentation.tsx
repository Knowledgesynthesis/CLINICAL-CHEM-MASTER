import { Microscope } from 'lucide-react'
import { ModuleTemplate } from '@/components/ModuleTemplate'

const sections = [
  {
    title: 'Connect the optical signal to concentration',
    content: (
      <div className="space-y-3">
        <p>In a photometric assay, a reaction produces or consumes an absorbing species. At a fixed wavelength and path length, the Beer–Lambert relation is A = εcl, where A is absorbance, ε is molar absorptivity, c is concentration and l is path length. A twofold increase in concentration doubles absorbance within the linear range under these conditions.</p>
        <p>Check the blank, calibration and reportable range. In a turbid specimen, particles scatter light. An unexpected signal can therefore arise from the sample itself. Follow the method’s interference and dilution procedures before reporting a concentration.</p>
      </div>
    ),
  },
  {
    title: 'Compare direct and indirect sodium measurements',
    content: (
      <div className="space-y-3">
        <p>An ion-selective electrode responds to ion activity. A direct ISE measures an undiluted sample, as on many blood gas analyzers. An indirect ISE dilutes a measured sample volume and assumes a usual water fraction. Markedly elevated lipids or proteins reduce that fraction and can yield a spuriously low indirect sodium.</p>
        <p>For an unexpectedly low indirect sodium in a lipemic sample, compare a contemporaneous direct ISE result and measured serum osmolality. Normal osmolality supports isolated pseudohyponatremia. Hyperglycemia, by contrast, can cause hypertonic hyponatremia through a shift of water into the extracellular space. Both processes can coexist.</p>
      </div>
    ),
  },
  {
    title: 'Recognize interference in an immunoassay',
    content: (
      <div className="space-y-3">
        <p>In a typical competitive assay, patient analyte competes with a labeled reagent and increasing analyte reduces bound tracer signal. In a sandwich assay, capture and detection antibodies bind the same target. Signal normally rises with analyte within the measuring range.</p>
        <p>At extremely high concentrations, a one-step sandwich assay can yield a falsely low result when excess antigen prevents sandwich formation. If a large pituitary mass and a modest prolactin result disagree, ask the laboratory about its validated dilution protocol to assess a high-dose hook effect.</p>
      </div>
    ),
  },
  {
    title: 'Choose the method that resolves the uncertainty',
    content: (
      <ul className="list-disc space-y-3 pl-5">
        <li><strong>LC–MS/MS.</strong> Liquid chromatography separates compounds before tandem mass spectrometry measures selected precursor and product ions. Coeluting matrix components can suppress or enhance ionization. Review retention time, ion ratios and internal-standard response when a result appears discordant.</li>
        <li><strong>Protein electrophoresis.</strong> For suspected monoclonal gammopathy, serum protein electrophoresis and serum free light chains complement each other. Confirm a suspicious electrophoretic abnormality with serum immunofixation or an equivalently sensitive method. A narrow band alone cannot establish myeloma.</li>
        <li><strong>Point-of-care glucose.</strong> Check specimen type and the device’s approved operating conditions. Severe dehydration, hematocrit extremes or certain drugs may affect readings. When symptoms and a meter disagree, seek prompt clinical assessment and confirm with an appropriate laboratory method.</li>
      </ul>
    ),
  },
]

const checks = [
  {
    prompt: 'A visibly lipemic specimen has sodium 123 mmol/L by indirect ISE. Measured osmolality is 289 mOsm/kg and glucose is unremarkable. Which test most directly evaluates the discrepancy?',
    choices: [
      { text: 'Repeat the sample on the same indirect ISE', feedback: 'Repeating the same predilution method preserves the water-fraction assumption responsible for this bias.' },
      { text: 'Estimate sodium from the triglyceride result alone', feedback: 'The lipid measurement does not establish the sodium activity or exclude a simultaneous disturbance.' },
      { text: 'Measure a contemporaneous sample by direct ISE', feedback: 'Direct ISE avoids predilution. A normal direct sodium supports pseudohyponatremia from the reduced plasma-water fraction.' },
    ],
    answer: 2,
  },
  {
    prompt: 'A patient with a large pituitary mass has a much lower prolactin than expected on a one-step sandwich assay. What should the laboratory do?',
    choices: [
      { text: 'Perform validated serial dilution and account for the dilution factors', feedback: 'With antigen excess, dilution can restore sandwich formation. A much higher dilution-corrected result supports a hook effect.' },
      { text: 'Rule out a prolactin-secreting tumor from the undiluted value', feedback: 'Extreme antigen concentrations can produce a misleadingly low sandwich assay signal.' },
      { text: 'Rerun the undiluted tube twice to exclude interference', feedback: 'Repeating the same assay under identical conditions can reproduce the interference.' },
    ],
    answer: 0,
  },
]

const sources = [
  { title: 'IUPAC Gold Book, Beer–Lambert law', url: 'https://goldbook.iupac.org/terms/view/B00626' },
  { title: 'Aziz et al., sodium measurement and diagnosis of pseudohyponatremia', url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10299669/' },
  { title: 'ADLM, detecting and resolving immunoassay interference', url: 'https://myadlm.org/cln/articles/2015/october/how-to-detect-and-solve-immunoassay-interference' },
  { title: 'Pituitary Society consensus on prolactin measurement in large pituitary tumors', url: 'https://www.nature.com/articles/s41574-023-00886-5' },
  { title: 'ADLM, interference testing in LC–MS/MS', url: 'https://myadlm.org/cln/articles/2017/august/interference-testing-and-mitigation-in-liquid-chromatography-tandem-mass-spectrometry-assays' },
  { title: 'CAP guideline on initial laboratory detection of monoclonal gammopathies', url: 'https://www.cap.org/wp-content/uploads/documents/monoclonal-gammopathies-summary-recommendations.pdf?download=true' },
  { title: 'FDA, factors affecting glucose meter results', url: 'https://www.fda.gov/medical-devices/in-vitro-diagnostics/blood-glucose-monitoring-devices' },
]

export function Instrumentation() {
  return (
    <ModuleTemplate
      title="Analytic Principles & Instrumentation"
      description="Use the measurement principle to investigate a result that conflicts with the clinical picture."
      icon={<Microscope className="h-12 w-12" />}
      sections={sections}
      checks={checks}
      sources={sources}
    />
  )
}
