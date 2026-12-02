import { create } from 'zustand'
import { questions } from '@/data/questions'

interface Attempt {
  ids: string[]
  choices: number[]
  index: number
  mode: 'full' | 'retry'
}

interface AssessmentState {
  attempt: Attempt
  submit: (questionId: string, choice: number) => void
  next: (questionId: string) => void
  restart: () => void
  retryMissed: () => void
}

// Version the bank with its saved selections. Earlier releases kept answers in memory.
const storageKey = 'clinical-chem-assessment-v1'
const allIds = questions.map(question => question.id)
export const questionsById = new Map(questions.map(question => [question.id, question]))
const freshAttempt = (): Attempt => ({ ids: [...allIds], choices: [], index: 0, mode: 'full' })

function validChoice(questionId: string, choice: number) {
  const question = questionsById.get(questionId)
  return question !== undefined && Number.isInteger(choice) && choice >= 0 && choice < question.options.length
}

function loadAttempt(): Attempt {
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(storageKey) ?? 'null')
    if (!saved || typeof saved !== 'object') return freshAttempt()
    const { ids, choices, index, mode } = saved as Partial<Attempt>
    if ((mode !== 'full' && mode !== 'retry') ||
      !Array.isArray(ids) || !ids.length || ids.length > allIds.length ||
      new Set(ids).size !== ids.length || !ids.every(id => questionsById.has(id)) ||
      (mode === 'full' && (ids.length !== allIds.length || ids.some((id, i) => id !== allIds[i]))) ||
      !Array.isArray(choices) || choices.length > ids.length ||
      !choices.every((choice, i) => validChoice(ids[i], choice)) ||
      typeof index !== 'number' || !Number.isInteger(index) || index < 0 ||
      index > choices.length || choices.length > index + 1) return freshAttempt()
    return { ids, choices, index, mode }
  } catch {
    return freshAttempt()
  }
}

export function missedQuestionIds(attempt: Attempt) {
  return attempt.ids.filter((id, i) => attempt.choices[i] !== questionsById.get(id)?.correctIndex)
}

export const useAssessmentStore = create<AssessmentState>((set, get) => {
  function save(attempt: Attempt) {
    set({ attempt })
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(attempt))
    } catch {
      // In private or quota-limited storage, the current visit still works in memory.
    }
  }

  return {
    attempt: loadAttempt(),
    submit(questionId, choice) {
      const attempt = get().attempt
      if (questionId !== attempt.ids[attempt.index] || attempt.choices.length !== attempt.index || !validChoice(questionId, choice)) return
      save({ ...attempt, choices: [...attempt.choices, choice] })
    },
    next(questionId) {
      const attempt = get().attempt
      if (attempt.ids[attempt.index] !== questionId || attempt.choices.length !== attempt.index + 1) return
      save({ ...attempt, index: attempt.index + 1 })
    },
    restart: () => save(freshAttempt()),
    retryMissed() {
      const attempt = get().attempt
      if (attempt.index !== attempt.ids.length) return
      const ids = missedQuestionIds(attempt)
      if (ids.length) save({ ids, index: 0, choices: [], mode: 'retry' })
    },
  }
})
