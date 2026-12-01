import { useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardContent } from '@/components/ui/card'
import { moduleLabels, type Question } from '@/data/questions'
import { missedQuestionIds, questionsById, useAssessmentStore } from '@/store/assessmentStore'

function Explanation({ question, choice }: { question: Question; choice: number }) {
  const correct = choice === question.correctIndex
  return (
    <div className="space-y-2 rounded-lg bg-muted p-4 text-sm leading-relaxed">
      <p className="font-semibold">{correct ? 'Correct.' : 'Best answer: ' + question.options[question.correctIndex].text}</p>
      {!correct && <p>{question.options[choice].feedback}</p>}
      <p>{question.rationale}</p>
      <a className="inline-block text-primary underline underline-offset-2" href={question.source.url}>{question.source.title}</a>
    </div>
  )
}

export function Assessment() {
  const { attempt, submit, next, restart, retryMissed } = useAssessmentStore()
  const [selection, setSelection] = useState<number | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const question = questionsById.get(attempt.ids[attempt.index])
  const choice = attempt.choices[attempt.index]
  const submitted = choice !== undefined
  const total = attempt.ids.length
  const focusOnStepChange = useRef(false)
  useLayoutEffect(() => {
    if (focusOnStepChange.current) {
      heading.current?.focus()
      focusOnStepChange.current = false
    }
  }, [attempt.index, attempt.ids])

  // Each transition moves focus to the heading rendered for the new question or result.
  function changeStep(action: () => void) {
    focusOnStepChange.current = true
    setSelection(null)
    action()
  }

  if (!question) {
    const missed = missedQuestionIds(attempt)
    const correct = total - missed.length
    return (
      <div className="mx-auto max-w-3xl space-y-6 py-4">
        <h1 ref={heading} tabIndex={-1} className="text-3xl font-semibold tracking-tight">
          {attempt.mode === 'full' ? 'Assessment results' : 'Retry results'}
        </h1>
        <Card>
          <CardHeader>
            <p className="text-3xl font-semibold text-primary">{correct} of {total} correct</p>
            <p className="text-muted-foreground">
              {missed.length ? 'Open a question to review your choice, its explanation and the related lesson.' : 'You answered every question in this set correctly.'}
            </p>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            {missed.length > 0 && <Button type="button" onClick={() => changeStep(retryMissed)}>Retry missed questions ({missed.length})</Button>}
            <Button type="button" variant="outline" onClick={() => changeStep(restart)}>Restart full assessment</Button>
          </CardContent>
        </Card>
        <section aria-label="Review your answers" className="space-y-2">
          {attempt.ids.map((id, i) => {
            const item = questionsById.get(id)!
            const selected = attempt.choices[i]
            return (
              <details key={id} className="rounded-lg border bg-card p-4">
                <summary className="cursor-pointer">
                  <strong>Question {i + 1}</strong> · {moduleLabels[item.module]} · {selected === item.correctIndex ? 'Correct' : 'Missed'}
                </summary>
                <div className="mt-4 space-y-3">
                  <h2 className="text-lg font-semibold">{item.question}</h2>
                  <p>Your answer: {item.options[selected].text}</p>
                  <Explanation question={item} choice={selected} />
                  <Link className="inline-block text-primary underline" to={'/' + item.module}>Review {moduleLabels[item.module].toLowerCase()}</Link>
                </div>
              </details>
            )
          })}
        </section>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-3xl space-y-5 py-4">
      <h1 className="text-3xl font-semibold tracking-tight">{attempt.mode === 'full' ? 'Assessment' : 'Retry missed questions'}</h1>
      <div className="flex justify-between gap-3 text-sm text-muted-foreground">
        <span>{moduleLabels[question.module]}</span>
        <span className="shrink-0">Question {attempt.index + 1} of {total}</span>
      </div>
      <progress aria-label="Answered questions" value={attempt.choices.length} max={total} className="block h-2 w-full accent-primary" />
      <Card>
        <CardHeader>
          <h2 id="assessment-question" ref={heading} tabIndex={-1} className="scroll-mt-24 text-xl font-semibold leading-snug">{question.question}</h2>
        </CardHeader>
        <CardContent>
          <form className="space-y-5" onSubmit={event => {
            event.preventDefault()
            if (submitted) changeStep(() => next(question.id))
            else if (selection !== null) submit(question.id, selection)
          }}>
            <fieldset disabled={submitted} aria-labelledby="assessment-question" className="min-w-0 space-y-2">
              {question.options.map((option, i) => (
                <label key={option.text} className={'flex items-start gap-3 rounded-lg border p-4 ' + ((submitted ? choice : selection) === i ? 'border-primary bg-primary/5' : 'border-input')}>
                  <input className="mt-1 shrink-0 accent-primary" type="radio" name="assessment-answer" checked={(submitted ? choice : selection) === i} onChange={() => setSelection(i)} />
                  <span>{option.text}</span>
                </label>
              ))}
            </fieldset>
            <div aria-live="polite" aria-atomic="true">
              {submitted && <Explanation question={question} choice={choice} />}
            </div>
            <Button type="submit" disabled={!submitted && selection === null}>
              {submitted ? (attempt.index + 1 === total ? 'View results' : 'Next question') : 'Check answer'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
