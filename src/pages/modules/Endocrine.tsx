import { Dna } from 'lucide-react'
import { ClinicalLesson } from '@/components/ClinicalLesson'
import { clinicalSources as evidence } from '@/data/clinicalSources'

const sections = [
  {
    title: "Follow thyroid feedback",
    points: [
      {
        finding: "Suspected primary thyroid disease",
        interpretation: "In a stable adult with an intact pituitary, start with TSH. If TSH is high, measure free T4 (FT4). If TSH is low, measure FT4 and free T3. High TSH with low FT4 supports overt primary hypothyroidism.",
      },
      {
        finding: "Suspected pituitary disease",
        interpretation: "Request TSH and FT4 together. Low FT4 with a normal or low TSH may signal central hypothyroidism. Acute illness, drugs and assay interference can also distort this pattern.",
      },
      {
        finding: "Unexpected results",
        interpretation: "Ask about biotin supplements and acute illness. Biotin can produce falsely low or high results on susceptible platforms. Ask the laboratory which assays are affected and whether retesting on another platform is appropriate.",
      },
    ],
    sources: [evidence.thy],
  },
  {
    title: "Assess adrenal reserve",
    points: [
      {
        finding: "Possible primary adrenal insufficiency",
        interpretation: "In a stable adult with suspected adrenal insufficiency, NICE recommends serum cortisol at 8–9 am. Paired ACTH can help distinguish primary adrenal failure from a central cause. Low cortisol with markedly elevated ACTH suggests a primary adrenal disorder. Random cortisol cannot reliably exclude adrenal insufficiency.",
      },
      {
        finding: "Dynamic testing",
        interpretation: "A corticotropin stimulation test assesses adrenal reserve. Use the stimulated cortisol limit validated for the local assay and sampling time. Record glucocorticoid use and follow the laboratory’s ACTH collection and transport instructions.",
      },
      {
        finding: "Suspected adrenal crisis",
        interpretation: "Alert the treating team immediately. Obtain cortisol and ACTH before treatment if this can be done without delay. Emergency care takes priority over completing the test.",
      },
    ],
    sources: [evidence.adrenalNice, evidence.adrenal],
  },
  {
    title: "Interpret calcium with PTH",
    points: [
      {
        finding: "Hypercalcemia changes the expected PTH",
        interpretation: "With confirmed high calcium, normal physiology suppresses parathyroid hormone (PTH). A PTH within the population interval may therefore be inappropriately high. Repeat paired measurements and consider competing causes before diagnosing primary hyperparathyroidism.",
      },
      {
        finding: "When total calcium is difficult to interpret",
        interpretation: "Albumin affects the measured total calcium. Consider a direct ionized calcium measurement when altered protein binding makes the total misleading. Follow the laboratory’s collection instructions because changes in specimen pH affect the ionized fraction.",
      },
      {
        finding: "High PTH with normal calcium",
        interpretation: "Exclude secondary causes such as vitamin D deficiency and impaired kidney function before diagnosing normocalcemic primary hyperparathyroidism. Review serial total and ionized calcium measurements.",
      },
    ],
    sources: [evidence.pth],
  },
  {
    title: "Match reproductive tests to the question",
    points: [
      {
        finding: "Suspected testosterone deficiency in men",
        interpretation: "Interpret symptoms alongside a reliable morning fasting total testosterone. Confirm a low value on another morning. Assess free testosterone with a validated method when altered sex hormone–binding globulin or a borderline total result complicates interpretation.",
      },
      {
        finding: "Androgen excess in women",
        interpretation: "Use a validated liquid chromatography–tandem mass spectrometry (LC–MS/MS) assay for total testosterone where possible. At low concentrations, immunoassay bias can change the interpretation. Document hormone therapy, menopausal status and cycle timing when interpreting sex steroids.",
      },
      {
        finding: "Pregnancy of unknown location",
        interpretation: "A single quantitative hCG result cannot establish pregnancy location or viability. In a clinically stable patient, pair serial hCG approximately 48 hours apart with symptoms and transvaginal ultrasound. New or worsening symptoms require reassessment regardless of the hCG trend.",
      },
    ],
    sources: [evidence.testo, evidence.testoStatement, evidence.sex, evidence.hcg],
  },
  {
    title: "Choose the vitamin D metabolite",
    points: [
      {
        finding: "An indicated nutritional assessment",
        interpretation: "Serum 25-hydroxyvitamin D [25(OH)D] reflects vitamin D status. The active metabolite, 1,25-dihydroxyvitamin D, is tightly regulated and may remain normal in deficiency.",
      },
      {
        finding: "Screening a generally healthy adult",
        interpretation: "The Endocrine Society suggests against routine 25(OH)D screening in generally healthy adults without an established indication. Trials have not established an outcome-specific target for this population. A universal target above 30 ng/mL would misstate this guidance.",
      },
    ],
    sources: [evidence.vitd, evidence.vitfact],
  },
]

const checks = [
  {
    prompt: "A patient with a pituitary mass has fatigue. Which thyroid order answers the clinical question?",
    choices: [
      {
        text: "TSH alone with FT4 only if TSH is high",
        feedback: "Central hypothyroidism can produce a low FT4 with TSH inside the population interval. This reflex would miss it.",
      },
      {
        text: "TSH and free T4 together",
        feedback: "Pituitary disease can disrupt the expected TSH response. Paired results reveal whether TSH is appropriate for the FT4 concentration.",
      },
      {
        text: "Total T3 alone",
        feedback: "T3 alone cannot assess pituitary feedback or establish adequate thyroid hormone production.",
      },
    ],
    answer: 1,
  },
  {
    prompt: "Calcium is repeatedly above the laboratory interval. Intact PTH is mid-interval on the same draws. What does this pairing suggest?",
    choices: [
      {
        text: "PTH secretion may be inappropriate for the calcium",
        feedback: "Hypercalcemia should suppress PTH. Evaluate PTH-dependent hypercalcemia and its differential.",
      },
      {
        text: "The PTH interval excludes a parathyroid contribution",
        feedback: "The normal response depends on calcium. A population reference interval cannot establish appropriate suppression.",
      },
      {
        text: "The pairing alone proves a parathyroid adenoma",
        feedback: "Biochemical findings guide evaluation. They cannot identify an adenoma or exclude competing causes.",
      },
    ],
    answer: 0,
  },
]

export function Endocrine() {
  return (
    <ClinicalLesson
      title="Endocrine Testing"
      description="Choose a hormone test by the suspected level of disease, collection time and assay."
      icon={<Dna className="h-12 w-12" />}
      sections={sections}
      checks={checks}
    />
  )
}
