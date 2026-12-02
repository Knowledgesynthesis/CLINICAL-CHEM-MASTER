import { useRef, useState } from 'react'
import { Calculator } from 'lucide-react'
import { Button } from './ui/button'

type Reading = [label: string, value: string]

interface Exercise {
  title: string
  instructions: string
  unit: string
  formula: string
  source: { title: string; url: string }
  examples: { readings: Reading[]; answer: number; working: string; interpretation: string }[]
}

const exercises: Record<string, Exercise> = {
  'chem-panels': {
    title: 'Calculate the anion gap',
    instructions: 'Use the electrolyte panel to calculate the gap without potassium. The interval for this exercise is 8–12 mmol/L. Assume albumin is within its reference interval.',
    unit: 'mmol/L',
    formula: 'Subtract the sum of chloride and bicarbonate from sodium.',
    source: { title: 'Merck Manual · Calculation of the anion gap', url: 'https://www.merckmanuals.com/professional/nephrology/acid-base-regulation-and-disorders/acid-base-disorders#v37917236' },
    examples: [
      { readings: [['Sodium', '140 mmol/L'], ['Chloride', '104 mmol/L'], ['Bicarbonate', '16 mmol/L']], answer: 20, working: '140 − (104 + 16) = 20 mmol/L.', interpretation: 'The gap exceeds the local interval. With low bicarbonate, investigate unmeasured anions such as lactate or ketones in the clinical context.' },
      { readings: [['Sodium', '138 mmol/L'], ['Chloride', '112 mmol/L'], ['Bicarbonate', '16 mmol/L']], answer: 10, working: '138 − (112 + 16) = 10 mmol/L.', interpretation: 'The gap is within the local interval despite low bicarbonate. Review the blood gas and consider a hyperchloremic metabolic acidosis if the acid–base findings agree.' },
      { readings: [['Sodium', '141 mmol/L'], ['Chloride', '102 mmol/L'], ['Bicarbonate', '13 mmol/L']], answer: 26, working: '141 − (102 + 13) = 26 mmol/L.', interpretation: 'The raised gap and low bicarbonate support a high-gap metabolic acidosis. The gap alone cannot identify the accumulating acid.' },
    ],
  },
  quality: {
    title: 'Calculate imprecision',
    instructions: 'A laboratory summarizes repeated measurements of one control level. Calculate the coefficient of variation as a percentage and compare it with this exercise’s local goal of ≤3.0%.',
    unit: '%',
    formula: 'Divide the standard deviation by the mean, then multiply by 100.',
    source: { title: 'NIST · Coefficient of variation', url: 'https://www.itl.nist.gov/div898/software/dataplot/refman2/auxillar/coefvari.htm' },
    examples: [
      { readings: [['Mean', '100 mg/dL'], ['Standard deviation', '2.5 mg/dL']], answer: 2.5, working: '(2.5 ÷ 100) × 100 = 2.5%.', interpretation: 'Imprecision at this level meets the goal. To assess bias, compare the measured mean with an appropriate target value.' },
      { readings: [['Mean', '50 mg/dL'], ['Standard deviation', '2 mg/dL']], answer: 4, working: '(2 ÷ 50) × 100 = 4%.', interpretation: 'Imprecision exceeds the goal at this concentration. Review the control series and investigate sources of variation.' },
      { readings: [['Mean', '200 mg/dL'], ['Standard deviation', '6 mg/dL']], answer: 3, working: '(6 ÷ 200) × 100 = 3%.', interpretation: 'This result is exactly at the inclusive limit. Precision at other concentrations needs its own evaluation.' },
    ],
  },
}

export function BenchCalculation({ slug }: { slug: string }) {
  const exercise = exercises[slug]
  const [index, setIndex] = useState(0)
  const [input, setInput] = useState('')
  const [result, setResult] = useState<'correct' | 'retry' | null>(null)
  const field = useRef<HTMLInputElement>(null)
  if (!exercise) return null
  const example = exercise.examples[index]

  return (
    <section aria-labelledby="calculation-title" className="space-y-4 rounded-xl border bg-card p-5 sm:p-7">
      <h2 id="calculation-title" className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
        <Calculator size={21} aria-hidden="true" className="shrink-0 text-primary" /> {exercise.title}
      </h2>
      <p>{exercise.instructions}</p>
      <dl className="flex flex-wrap gap-x-8 gap-y-3 rounded-lg bg-muted p-4">
        {example.readings.map(([label, value]) => <div key={label}><dt className="text-sm text-muted-foreground">{label}</dt><dd className="font-semibold tabular-nums">{value}</dd></div>)}
      </dl>
      <form className="space-y-3" onSubmit={event => {
        event.preventDefault()
        if (input.trim()) setResult(Number(input) === example.answer ? 'correct' : 'retry')
      }}>
        <label htmlFor="calculation" className="block text-sm font-semibold">Your answer ({exercise.unit})</label>
        <div className="flex flex-wrap items-center gap-3">
          <input ref={field} id="calculation" className="h-10 w-32 rounded-md border bg-background px-3" value={input} type="number" required step="any" inputMode="decimal"
            onChange={event => { setInput(event.currentTarget.value); setResult(null) }} />
          <Button type="submit" disabled={!input.trim()}>Check calculation</Button>
        </div>
        <div aria-live="polite" aria-atomic="true">
          {result && <p className="rounded-lg bg-secondary p-3 text-sm leading-relaxed">{result === 'correct' ? <><strong>Correct. </strong>{example.working} {example.interpretation}</> : <><strong>Try again. </strong>{exercise.formula}</>}</p>}
        </div>
      </form>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <details key={index} className="text-sm"><summary className="cursor-pointer font-medium">Show the worked answer</summary><p className="mt-2">{example.working} {example.interpretation}</p></details>
        <button type="button" className="text-sm font-semibold text-primary hover:underline" onClick={() => {
          setIndex((index + 1) % exercise.examples.length)
          setInput('')
          setResult(null)
          field.current?.focus()
        }}>Change values</button>
      </div>
      <a className="inline-block text-sm text-primary underline underline-offset-2" href={exercise.source.url}>{exercise.source.title}</a>
    </section>
  )
}
