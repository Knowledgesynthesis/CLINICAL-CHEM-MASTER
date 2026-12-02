import { useEffect, useRef, useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Button } from './ui/button'
import { useModuleProgress } from '@/store/moduleProgress'

export interface LessonCheck {
  prompt: string
  choices: { text: string, feedback: string }[]
  answer: number
}

export function LessonCheckpoint({ slug, checks }: { slug: string, checks: LessonCheck[] }) {
  const passed = useModuleProgress(state => Boolean(state.passed[slug]))
  const markPassed = useModuleProgress(state => state.markPassed)
  const [step, setStep] = useState(() => passed ? checks.length : 0)
  const [choice, setChoice] = useState<number | null>(null)
  const [graded, setGraded] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const moveFocus = useRef(false)
  useEffect(() => {
    if (moveFocus.current) {
      heading.current?.focus()
      moveFocus.current = false
    }
  }, [step])

  function showStep(index: number) {
    moveFocus.current = true
    setChoice(null)
    setGraded(false)
    setStep(index)
  }

  const question = checks[step]
  const correct = graded && choice === question?.answer

  return (
    <section id="checkpoint" aria-labelledby="checkpoint-title" className="scroll-mt-24 rounded-xl border border-primary/40 bg-card p-5 sm:p-7">
      <h2 id="checkpoint-title" className="text-2xl font-semibold tracking-tight">Lesson checkpoint</h2>
      {question ? (
        <form className="mt-5 space-y-4" onSubmit={(event) => {
          event.preventDefault()
          if (choice === null) return
          if (correct) {
            showStep(step + 1)
            return
          }
          setGraded(true)
          if (choice !== question.answer) {
            event.currentTarget.querySelector<HTMLInputElement>('input:checked')?.focus()
          } else if (step === checks.length - 1) {
            markPassed(slug)
          }
        }}>
          <p className="text-sm text-muted-foreground">Question {step + 1} of {checks.length}</p>
          <h3 ref={heading} id="checkpoint-prompt" tabIndex={-1} className="text-lg font-semibold scroll-mt-24">
            {question.prompt}
          </h3>
          <fieldset disabled={correct} aria-labelledby="checkpoint-prompt" className="min-w-0 space-y-2">
            {question.choices.map((option, index) => (
              <label key={option.text} className={`flex items-start gap-3 rounded-lg border p-3 text-sm leading-relaxed ${choice === index ? 'border-primary bg-primary/5' : 'border-input'} ${correct ? '' : 'cursor-pointer hover:bg-muted/50'}`}>
                <input
                  type="radio" name="checkpoint-answer" checked={choice === index}
                  onChange={() => { setChoice(index); setGraded(false) }}
                  className="mt-1 shrink-0 accent-primary"
                />
                <span>{option.text}</span>
              </label>
            ))}
          </fieldset>
          <div aria-live="polite" aria-atomic="true">
            {graded && choice !== null && (
              <p className="rounded-lg bg-muted p-4 text-sm leading-relaxed">
                <strong>{correct ? 'Correct. ' : 'Try again. '}</strong>{question.choices[choice].feedback}
              </p>
            )}
          </div>
          <Button type="submit" disabled={choice === null || (graded && !correct)}>
            {correct ? (step + 1 === checks.length ? 'Finish checkpoint' : 'Next question') : 'Check answer'}
          </Button>
        </form>
      ) : (
        <div className="mt-4 space-y-4">
          <h3 ref={heading} tabIndex={-1} className="flex items-start gap-2 font-semibold scroll-mt-24">
            <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0 text-primary" />
            {checks.length === 1 ? 'You answered the checkpoint correctly.' : `You answered all ${checks.length} checkpoint questions correctly.`}
          </h3>
          <Button variant="outline" type="button" onClick={() => showStep(0)}>Practice again</Button>
        </div>
      )}
    </section>
  )
}
