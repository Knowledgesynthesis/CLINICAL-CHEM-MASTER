import {
  Activity, ChartNoAxesCombined, ClipboardList, FlaskConical, MessageSquareText,
  Microscope, Network, Pipette, ScanLine, TestTubes,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export const moduleGroups = ['Bench practice', 'Clinical interpretation', 'Laboratory systems'] as const

interface LearningModule {
  id: string
  title: string
  description: string
  keywords: string
  group: typeof moduleGroups[number]
  icon: LucideIcon
}

export const moduleCatalog: LearningModule[] = [
  { id: 'foundations', title: 'Foundations of clinical chemistry', description: 'Follow a specimen from collection through reporting. Decide when a result can be released.', keywords: 'preanalytical plasma serum reference intervals critical values specimen handling', group: 'Bench practice', icon: FlaskConical },
  { id: 'instrumentation', title: 'Measurement & instrumentation', description: 'Choose a measurement method and recognize where its assumptions can fail.', keywords: 'spectrophotometry immunoassay mass spectrometry ISE calibration', group: 'Bench practice', icon: Microscope },
  { id: 'quality', title: 'Quality management', description: 'Interpret a control chart, investigate a failed run and evaluate a method change.', keywords: 'QC Westgard bias imprecision precision verification', group: 'Bench practice', icon: ChartNoAxesCombined },
  { id: 'errors', title: 'Errors & interferences', description: 'Investigate discordant results using specimen quality, assay design and patient history.', keywords: 'hemolysis lipemia icterus biotin heterophile antibodies potassium', group: 'Bench practice', icon: ScanLine },
  { id: 'chem-panels', title: 'Core chemistry panels', description: 'Read electrolyte, kidney, liver, lipid and glucose results in context.', keywords: 'anion gap sodium potassium bicarbonate diabetes A1c creatinine eGFR CKD albuminuria bilirubin ALT LDL', group: 'Clinical interpretation', icon: TestTubes },
  { id: 'endocrine', title: 'Endocrine testing', description: 'Use feedback loops, collection timing and paired results to interpret hormone tests.', keywords: 'thyroid TSH T4 cortisol adrenal PTH calcium gonadal hormones', group: 'Clinical interpretation', icon: Activity },
  { id: 'special-chem', title: 'Special chemistry', description: 'Interpret serial cardiac markers, protein studies and tumor markers.', keywords: 'troponin monoclonal electrophoresis immunofixation BNP cancer', group: 'Clinical interpretation', icon: Pipette },
  { id: 'toxicology', title: 'Toxicology & drug monitoring', description: 'Interpret a drug result using collection time, assay coverage and confirmatory testing.', keywords: 'TDM screen immunoassay acetaminophen lithium digoxin', group: 'Clinical interpretation', icon: ClipboardList },
  { id: 'automation', title: 'Automation & information systems', description: 'Trace an analyzer result through the laboratory system and decide when to hold it.', keywords: 'LIS autoverification middleware barcode delta check downtime', group: 'Laboratory systems', icon: Network },
  { id: 'consults', title: 'Clinical consultation', description: 'Turn a clinical question into a test strategy and communicate the next step.', keywords: 'test utilization stewardship consult reporting', group: 'Laboratory systems', icon: MessageSquareText },
]
