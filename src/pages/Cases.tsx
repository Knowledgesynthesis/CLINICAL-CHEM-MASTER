import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, BookOpen, Check, FolderOpen } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cases, type ClinicalCase } from '@/data/cases'
import { moduleCatalog } from '@/data/modules'

const backLink = 'inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline'

export function Cases() {
  const [params] = useSearchParams()
  const selected = cases.find(item => item.id === params.get('case'))
  if (selected) return <CaseWalkthrough key={selected.id} item={selected} />

  return (
    <section className="mx-auto max-w-5xl space-y-6">
      <Link to="/" className={backLink}><ArrowLeft size={16} /> Curriculum</Link>
      <header>
        <h1 className="text-4xl font-semibold tracking-tight">Integrated cases</h1>
        <p className="mt-2 text-muted-foreground">Interpret the first result, then use new information to decide what the laboratory should do next.</p>
      </header>
      <div className="grid gap-3 sm:grid-cols-2">
        {cases.map(item => (
          <Link key={item.id} to={'/cases?case=' + item.id} className="module-card group">
            <div className="module-meta">
              <span className="module-symbol"><FolderOpen size={20} aria-hidden="true" /></span>
              <span className="text-sm text-muted-foreground">{item.difficulty}</span>
            </div>
            <h2 className="mt-4 text-xl font-semibold leading-tight">{item.title}</h2>
            <p className="mt-2">{item.topic}</p>
            <span className="module-open"><ArrowRight size={17} aria-hidden="true" /></span>
          </Link>
        ))}
      </div>
    </section>
  )
}

function CaseWalkthrough({ item }: { item: ClinicalCase }) {
  const [step, setStep] = useState(0)
  const [choice, setChoice] = useState<number | null>(null)
  const [answers, setAnswers] = useState<number[]>([])
  const [attempt, setAttempt] = useState(0)
  const prompt = useRef<HTMLHeadingElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const feedback = useRef<HTMLHeadingElement>(null)
  const checked = answers.length > step
  const decision = item.decisions[step]
  const last = step === item.decisions.length - 1
  const complete = last && checked
  const score = answers.filter((answer, index) => answer === item.decisions[index].correct).length
  const lessonTitle = moduleCatalog.find(module => '/' + module.id === item.lesson)?.title

  useEffect(() => {
    if (step > 0) prompt.current?.focus()
    else {
      window.scrollTo(0, 0)
      title.current?.focus({ preventScroll: true })
    }
  }, [step, attempt])

  useEffect(() => {
    if (checked) feedback.current?.focus()
  }, [checked])

  function restart() {
    setAnswers([])
    setChoice(null)
    setStep(0)
    setAttempt(previous => previous + 1)
  }

  return (
    <article className="mx-auto max-w-4xl space-y-6">
      <Link to="/cases" className={backLink}><ArrowLeft size={16} /> All cases</Link>
      <header>
        <p className="mb-2 text-sm text-muted-foreground">{item.topic} · {item.difficulty}</p>
        <h1 ref={title} tabIndex={-1} className="text-3xl font-semibold tracking-tight">{item.title}</h1>
        <p className="mt-3 max-w-prose leading-relaxed">{item.presentation}</p>
      </header>
      <div className="overflow-x-auto rounded-xl border bg-card">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Initial laboratory findings</caption>
          <thead className="bg-muted">
            <tr>{['Finding', 'Result', 'Context'].map(label => <th key={label} scope="col" className="p-3 font-semibold">{label}</th>)}</tr>
          </thead>
          <tbody>{item.findings.map(([test, result, context]) => (
            <tr key={test} className="border-t">
              <th scope="row" className="p-3 font-medium">{test}</th>
              <td className="p-3">{result}</td>
              <td className="p-3 text-muted-foreground">{context}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>

      <section className="space-y-4 rounded-xl border bg-card p-4 sm:p-6" aria-labelledby="case-prompt">
        <p className="text-sm font-semibold text-primary">Decision {step + 1} of {item.decisions.length}</p>
        {decision.update && <div className="rounded-md bg-muted p-4"><p className="mb-1 text-sm font-semibold">Case update</p><p id="case-update">{decision.update}</p></div>}
        <h2 id="case-prompt" aria-describedby={decision.update ? 'case-update' : undefined} ref={prompt} tabIndex={-1} className="text-xl font-semibold">{decision.question}</h2>
        <form onSubmit={event => {
          event.preventDefault()
          if (choice !== null && !checked) setAnswers([...answers, choice])
        }}>
          <fieldset disabled={checked} className="space-y-2" aria-labelledby="case-prompt">
            {decision.choices.map((answer, index) => (
              <label key={answer.label} className={'flex items-start gap-3 rounded-lg border p-3 text-sm leading-relaxed ' + (choice === index ? 'border-primary bg-secondary' : 'border-border') + (checked ? '' : ' cursor-pointer hover:border-primary')}>
                <input className="mt-1 shrink-0 accent-primary" type="radio" name="case-choice" checked={choice === index} onChange={() => setChoice(index)} />
                <span>{answer.label}</span>
              </label>
            ))}
          </fieldset>
          {!checked && <Button type="submit" className="mt-4" disabled={choice === null}>Check decision</Button>}
        </form>

        {checked && (
          <div className="space-y-3 border-t pt-4">
            <div role="status">
              <h3 ref={feedback} tabIndex={-1} className="font-semibold">{answers[step] === decision.correct ? 'Correct decision' : 'Review your decision'}</h3>
              <p className="mt-1 text-sm leading-relaxed">{decision.choices[answers[step]].feedback}</p>
              {answers[step] !== decision.correct && (
                <div className="mt-3 rounded-md bg-muted p-3 text-sm leading-relaxed">
                  <strong>Best answer</strong>
                  <p className="mt-1">{decision.choices[decision.correct].label}</p>
                  <p className="mt-1">{decision.choices[decision.correct].feedback}</p>
                </div>
              )}
            </div>
            {!last && <Button type="button" className="gap-2" onClick={() => { setChoice(null); setStep(step + 1) }}>Continue case <ArrowRight size={16} /></Button>}
          </div>
        )}
      </section>

      {complete && (
        <section aria-label="Case results" className="space-y-3 rounded-xl border bg-secondary p-4 sm:p-6">
          <h2 className="flex items-center gap-2 text-xl font-semibold"><Check size={20} /> Case complete</h2>
          <p>{score} of {item.decisions.length} decisions correct on this attempt.</p>
          <div className="flex flex-wrap gap-2">
            <Link to="/cases" className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90">Choose another case</Link>
            <Button type="button" variant="outline" onClick={restart}>Try this case again</Button>
          </div>
          <Link className={backLink} to={item.lesson}><BookOpen size={16} /> Review {lessonTitle}</Link>
        </section>
      )}

      <details className="rounded-lg border p-4 text-sm">
        <summary className="cursor-pointer font-semibold">Case references</summary>
        <ul className="mt-3 list-disc space-y-2 pl-5">{item.sources.map(source => (
          <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-2">{source.title}</a></li>
        ))}</ul>
      </details>
    </article>
  )
}
